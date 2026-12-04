"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { ShieldCheck, RefreshCw, X, ArrowRight, Check, AlertTriangle, Loader2 } from "lucide-react";

// NOTE: process.env.NEXT_PUBLIC_* must be written out literally so Next.js inlines it.
// Set NEXT_PUBLIC_CAPTCHA_PROVIDER=none in .env to turn the CAPTCHA off.
export const CAPTCHA_ENABLED = process.env.NEXT_PUBLIC_CAPTCHA_PROVIDER !== "none";

interface Challenge {
    token: string;
    background: string;
    piece: string;
    width: number;
    height: number;
    pieceSize: number;
    y: number;
}

interface SliderCaptchaModalProps {
    open: boolean;
    /** The e-mail the pass will be bound to. Shown as "Signing in as ...". */
    subject: string;
    /** e.g. "Signing in as" / "Resetting password for" */
    actionLabel?: string;
    themeColor?: string;
    onClose: () => void;
    /** Called with the one-time pass token after the puzzle is solved. */
    onSolved: (passToken: string) => void;
}

const HANDLE_W = 48;

export function SliderCaptchaModal({
    open,
    subject,
    actionLabel = "Signing in as",
    themeColor = "#2563eb",
    onClose,
    onSolved,
}: SliderCaptchaModalProps) {
    const [mounted, setMounted] = React.useState(false);
    const [challenge, setChallenge] = React.useState<Challenge | null>(null);
    const [loading, setLoading] = React.useState(false);
    const [loadError, setLoadError] = React.useState<string | null>(null);
    const [px, setPx] = React.useState(0); // piece offset in image pixels
    const [dragging, setDragging] = React.useState(false);
    const [verifying, setVerifying] = React.useState(false);
    const [solved, setSolved] = React.useState(false);
    const [message, setMessage] = React.useState<string | null>(null);
    const [attemptsLeft, setAttemptsLeft] = React.useState(3);

    const trackRef = React.useRef<HTMLDivElement>(null);
    const dragStartRef = React.useRef<{ clientX: number; px: number } | null>(null);
    const pxRef = React.useRef(0);
    const busyRef = React.useRef(false);

    React.useEffect(() => setMounted(true), []);

    const maxPx = challenge ? challenge.width - challenge.pieceSize : 1;

    const setOffset = React.useCallback((value: number) => {
        pxRef.current = value;
        setPx(value);
    }, []);

    const loadChallenge = React.useCallback(async (keepMessage = false) => {
        setLoading(true);
        setLoadError(null);
        setSolved(false);
        setOffset(0);
        if (!keepMessage) setMessage(null);
        try {
            const res = await fetch("/api/captcha/challenge", { method: "POST", cache: "no-store" });
            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.token) {
                throw new Error(data?.error || "Could not load the puzzle.");
            }
            setChallenge(data as Challenge);
            setAttemptsLeft(3);
        } catch (e) {
            setChallenge(null);
            setLoadError(e instanceof Error ? e.message : "Could not load the puzzle.");
        } finally {
            setLoading(false);
        }
    }, [setOffset]);

    // Load a fresh puzzle every time the modal opens.
    React.useEffect(() => {
        if (open) {
            busyRef.current = false;
            setVerifying(false);
            void loadChallenge();
        } else {
            setChallenge(null);
            setMessage(null);
        }
    }, [open, loadChallenge]);

    // Close on Escape, lock page scroll while open.
    React.useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [open, onClose]);

    const submit = React.useCallback(async () => {
        if (!challenge || busyRef.current) return;
        busyRef.current = true;
        setVerifying(true);
        setMessage(null);
        try {
            const res = await fetch("/api/captcha/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                cache: "no-store",
                body: JSON.stringify({ token: challenge.token, x: Math.round(pxRef.current), subject }),
            });
            const data = await res.json().catch(() => null);

            if (data?.ok && data.pass) {
                setSolved(true);
                setTimeout(() => onSolved(data.pass as string), 450);
                return; // stay busy: the modal is about to close
            }

            const left = typeof data?.attemptsLeft === "number" ? data.attemptsLeft : 0;
            const reason = data?.reason as string | undefined;
            setOffset(0);
            if (reason === "wrong" || reason === "too_fast") {
                setAttemptsLeft(left);
                setMessage(
                    left > 0
                        ? `${data?.message ?? "Incorrect alignment."} ${left} attempt${left === 1 ? "" : "s"} left.`
                        : `${data?.message ?? "Incorrect alignment."} Loading a new puzzle...`
                );
                if (left <= 0) setTimeout(() => void loadChallenge(true), 900);
            } else {
                setMessage(data?.message ?? "Verification failed. Loading a new puzzle...");
                setTimeout(() => void loadChallenge(true), 900);
            }
        } catch {
            setMessage("Network error. Please try again.");
            setOffset(0);
        } finally {
            busyRef.current = false;
            setVerifying(false);
        }
    }, [challenge, subject, onSolved, setOffset, loadChallenge]);

    /* ---------- dragging (mouse / touch / pen) ---------- */
    const canInteract = !!challenge && !loading && !verifying && !solved;

    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!canInteract) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        dragStartRef.current = { clientX: e.clientX, px: pxRef.current };
        setDragging(true);
        setMessage(null);
    };

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!dragStartRef.current || !trackRef.current) return;
        const travel = trackRef.current.getBoundingClientRect().width - HANDLE_W;
        if (travel <= 0) return;
        const dx = e.clientX - dragStartRef.current.clientX;
        const next = dragStartRef.current.px + (dx / travel) * maxPx;
        setOffset(Math.max(0, Math.min(maxPx, next)));
    };

    const onPointerUp = () => {
        if (!dragStartRef.current) return;
        dragStartRef.current = null;
        setDragging(false);
        if (pxRef.current > 4) void submit();
        else setOffset(0);
    };

    /* ---------- keyboard: arrows (Shift = 10px), Enter to confirm ---------- */
    const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (!canInteract) return;
        const step = e.shiftKey ? 10 : 1;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
            e.preventDefault();
            setOffset(Math.min(maxPx, pxRef.current + step));
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
            e.preventDefault();
            setOffset(Math.max(0, pxRef.current - step));
        } else if (e.key === "Enter") {
            e.preventDefault();
            if (pxRef.current > 0) void submit();
        }
    };

    if (!open || !mounted) return null;

    const ratio = maxPx > 0 ? px / maxPx : 0;
    const hasError = !!message && !solved;

    return createPortal(
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Security verification"
                className="w-full max-w-[420px] rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0b1220] text-slate-900 dark:text-white shadow-2xl p-5 select-none"
            >
                <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
                    <div
                        className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${themeColor}22`, color: themeColor }}
                    >
                        <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                        <h2 className="text-base font-black italic uppercase tracking-tighter leading-tight">
                            Security Verification
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {actionLabel} {subject}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => void loadChallenge()}
                        disabled={loading || verifying || solved}
                        aria-label="Get a new puzzle"
                        className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-40"
                    >
                        <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* Puzzle image */}
                <div
                    className="relative mt-4 w-full overflow-hidden rounded-2xl bg-slate-200 dark:bg-black/40"
                    style={{ aspectRatio: "2 / 1" }}
                >
                    {challenge && (
                        <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={challenge.background}
                                alt="Puzzle background"
                                draggable={false}
                                className="absolute inset-0 h-full w-full object-cover pointer-events-none"
                            />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={challenge.piece}
                                alt="Puzzle piece"
                                draggable={false}
                                className="absolute pointer-events-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
                                style={{
                                    left: `${(px / challenge.width) * 100}%`,
                                    top: `${(challenge.y / challenge.height) * 100}%`,
                                    width: `${(challenge.pieceSize / challenge.width) * 100}%`,
                                    height: `${(challenge.pieceSize / challenge.height) * 100}%`,
                                    transition: dragging ? "none" : "left 0.25s ease",
                                }}
                            />
                        </>
                    )}

                    {(loading || (!challenge && !loadError)) && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
                        </div>
                    )}

                    {loadError && !loading && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
                            <AlertTriangle className="h-5 w-5 text-red-500" />
                            <p className="text-xs font-semibold text-red-500">{loadError}</p>
                            <button
                                type="button"
                                onClick={() => void loadChallenge()}
                                className="text-xs font-black uppercase tracking-widest underline"
                                style={{ color: themeColor }}
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    {hasError && (
                        <div className="absolute bottom-0 inset-x-0 flex items-center justify-center gap-2 bg-red-600/95 py-2 px-3 text-xs font-bold text-white">
                            <AlertTriangle className="h-4 w-4 shrink-0" />
                            <span>{message}</span>
                        </div>
                    )}

                    {solved && (
                        <div className="absolute bottom-0 inset-x-0 flex items-center justify-center gap-2 bg-emerald-600/95 py-2 px-3 text-xs font-bold text-white">
                            <Check className="h-4 w-4" />
                            <span>Verified</span>
                        </div>
                    )}
                </div>

                {/* Slider */}
                <div
                    ref={trackRef}
                    className="relative mt-4 h-[52px] rounded-full border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-black/30 overflow-hidden"
                >
                    <div
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{
                            width: `calc(${ratio} * (100% - ${HANDLE_W}px) + ${HANDLE_W}px)`,
                            backgroundColor: `${solved ? "#059669" : themeColor}33`,
                            transition: dragging ? "none" : "width 0.25s ease",
                        }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 pointer-events-none">
                        {solved ? "Verified" : verifying ? "Checking..." : hasError ? "Try again" : "Slide right to align piece"}
                    </span>
                    <div
                        role="slider"
                        tabIndex={canInteract ? 0 : -1}
                        aria-label="Puzzle slider"
                        aria-valuemin={0}
                        aria-valuemax={Math.round(maxPx)}
                        aria-valuenow={Math.round(px)}
                        onPointerDown={onPointerDown}
                        onPointerMove={onPointerMove}
                        onPointerUp={onPointerUp}
                        onPointerCancel={onPointerUp}
                        onKeyDown={onKeyDown}
                        className="absolute top-1 bottom-1 flex items-center justify-center rounded-full text-white shadow-lg touch-none outline-none focus-visible:ring-2 focus-visible:ring-offset-2 cursor-grab active:cursor-grabbing"
                        style={{
                            width: HANDLE_W,
                            left: `calc(${ratio} * (100% - ${HANDLE_W}px) + 0px)`,
                            backgroundColor: solved ? "#059669" : themeColor,
                            transition: dragging ? "none" : "left 0.25s ease",
                            opacity: canInteract || solved ? 1 : 0.6,
                        }}
                    >
                        {solved ? <Check className="h-5 w-5" /> : verifying ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowRight className="h-5 w-5" />}
                    </div>
                </div>

                <p className="mt-3 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                    Keyboard: focus the handle, use arrow keys (Shift for 10px), then press Enter.
                </p>
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>
                        Attempts remaining: <b className="text-slate-900 dark:text-white">{attemptsLeft}/3</b>
                    </span>
                    <span className="italic">Protected by E-LGU Shield</span>
                </div>
            </div>
        </div>,
        document.body
    );
}
