import { NextResponse } from "next/server";
import { createChallenge } from "@/lib/slider-captcha";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
    try {
        const ip = await getClientIp().catch(() => "unknown");
        const limit = await isRateLimited(`cap:new:${ip}`, 40, 10 * 60 * 1000).catch(() => ({ success: true }));
        if (!limit.success) {
            return NextResponse.json({ error: "Too many requests. Please wait a few minutes." }, { status: 429 });
        }

        const challenge = await createChallenge();
        if ("error" in challenge) {
            return NextResponse.json({ error: challenge.error }, { status: 503 });
        }
        return NextResponse.json(challenge, { headers: { "Cache-Control": "no-store" } });
    } catch (error) {
        console.error("[Captcha] challenge error:", error);
        return NextResponse.json({ error: "Could not load the puzzle. Please try again." }, { status: 500 });
    }
}
