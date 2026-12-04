"use client";

import * as React from "react";

/**
 * A two-line window over a long description. The text drifts down to its last
 * line and back up, the edge fades only appear on the side that is actually
 * cutting text, the drift pauses while the pointer is over it, and it stays
 * still for users who asked for reduced motion.
 */
export function AutoScrollText({ text }: { text: string }) {
    const boxRef = React.useRef<HTMLDivElement | null>(null);
    const topFadeRef = React.useRef<HTMLDivElement | null>(null);
    const bottomFadeRef = React.useRef<HTMLDivElement | null>(null);
    const paused = React.useRef(false);

    React.useEffect(() => {
        const element = boxRef.current;
        if (!element) return;

        const setFades = (position: number, limit: number) => {
            if (topFadeRef.current) topFadeRef.current.style.opacity = position > 2 ? "1" : "0";
            if (bottomFadeRef.current) bottomFadeRef.current.style.opacity = position < limit - 2 ? "1" : "0";
        };

        const limit = element.scrollHeight - element.clientHeight;
        setFades(0, Math.max(limit, 0));
        if (limit <= 2) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let frame = 0;
        let position = 0;
        let direction = 1;
        let last = performance.now();

        const tick = (now: number) => {
            frame = requestAnimationFrame(tick);
            const delta = Math.min((now - last) / 1000, 0.05);
            last = now;
            if (paused.current || document.hidden) return;

            const max = element.scrollHeight - element.clientHeight;
            if (max <= 2) return;
            position += direction * 18 * delta;
            if (position >= max) {
                position = max;
                direction = -1;
            } else if (position <= 0) {
                position = 0;
                direction = 1;
            }
            element.scrollTop = position;
            setFades(position, max);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [text]);

    return (
        <div
            onMouseEnter={() => {
                paused.current = true;
            }}
            onMouseLeave={() => {
                paused.current = false;
            }}
            className="relative h-[3.25em] overflow-hidden"
        >
            <div ref={boxRef} className="h-full overflow-hidden">
                {text}
            </div>
            <div
                ref={topFadeRef}
                aria-hidden="true"
                style={{ opacity: 0 }}
                className="pointer-events-none absolute inset-x-0 top-0 h-2.5 bg-gradient-to-b from-white to-transparent transition-opacity duration-300 dark:from-slate-950"
            />
            <div
                ref={bottomFadeRef}
                aria-hidden="true"
                style={{ opacity: 0 }}
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5 bg-gradient-to-t from-white to-transparent transition-opacity duration-300 dark:from-slate-950"
            />
        </div>
    );
}
