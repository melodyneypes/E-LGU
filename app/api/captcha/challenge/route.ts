import { NextResponse } from "next/server";
import { createChallenge } from "@/lib/slider-captcha";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
    try {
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
