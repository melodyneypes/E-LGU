import { NextResponse } from "next/server";
import { verifyAttempt } from "@/lib/slider-captcha";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MESSAGES: Record<string, string> = {
    wrong: "Incorrect alignment.",
    too_fast: "That was too fast. Please slide the piece slowly.",
    locked: "Too many attempts. A new puzzle was loaded.",
    expired: "Puzzle expired. A new puzzle was loaded.",
    invalid: "Puzzle expired. A new puzzle was loaded.",
    config: "CAPTCHA is not configured. Please contact the administrator.",
};

export async function POST(req: Request) {
    try {
        const ip = await getClientIp();
        const limit = await isRateLimited(`cap:ver:${ip}`, 60, 10 * 60 * 1000);
        if (!limit.success) {
            return NextResponse.json({ ok: false, reason: "locked", message: MESSAGES.locked, attemptsLeft: 0 }, { status: 429 });
        }

        const body = await req.json().catch(() => null);
        if (!body || typeof body !== "object") {
            return NextResponse.json({ ok: false, reason: "invalid", message: MESSAGES.invalid, attemptsLeft: 0 }, { status: 400 });
        }

        const result = await verifyAttempt({ token: body.token, x: body.x, subject: body.subject });
        if (result.ok) {
            return NextResponse.json({ ok: true, pass: result.pass }, { headers: { "Cache-Control": "no-store" } });
        }
        return NextResponse.json({
            ok: false,
            reason: result.reason,
            message: MESSAGES[result.reason] ?? MESSAGES.invalid,
            attemptsLeft: result.attemptsLeft,
        });
    } catch (error) {
        console.error("[Captcha] verify error:", error);
        return NextResponse.json({ ok: false, reason: "invalid", message: "Verification failed. Please try again.", attemptsLeft: 0 }, { status: 500 });
    }
}
