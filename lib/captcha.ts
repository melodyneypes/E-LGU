/**
 * Server-side CAPTCHA check used by NextAuth authorize() and the password-reset action.
 *
 * The CAPTCHA is the self-hosted slider puzzle (lib/slider-captcha.ts).
 * - NEXT_PUBLIC_CAPTCHA_PROVIDER=none turns it off (client and server).
 * - Any other value (or unset) keeps it ON.
 * - The pass token is bound to the e-mail and can be used exactly once.
 * - If the secret is missing in production it FAILS CLOSED.
 */
import { consumePass } from "@/lib/slider-captcha";

export type CaptchaResult = { success: boolean; error?: string };

export function isCaptchaEnabled(): boolean {
    return process.env.NEXT_PUBLIC_CAPTCHA_PROVIDER !== "none";
}

export async function verifyCaptcha(
    token: string | null | undefined,
    subject: string,
    ip?: string
): Promise<CaptchaResult> {
    if (!isCaptchaEnabled()) return { success: true };

    if (!token || typeof token !== "string") {
        return { success: false, error: "Please complete the security verification." };
    }

    const status = await consumePass(token, subject);
    if (status === "ok") return { success: true };
    if (status === "config") {
        console.error("[Captcha] No CAPTCHA_SECRET / NEXTAUTH_SECRET set in production.");
        return { success: false, error: "CAPTCHA is not configured. Please contact the administrator." };
    }
    console.warn("[Captcha] Invalid or reused pass token from", ip ?? "unknown ip");
    return { success: false, error: "Security verification expired. Please try again." };
}
