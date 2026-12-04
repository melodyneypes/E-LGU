import crypto from "node:crypto";
import prisma from "@/lib/db/prisma";
import { isRateLimited } from "@/lib/rate-limit";

/**
 * Self-hosted "slide to align the puzzle piece" CAPTCHA (no third-party service).
 *
 * How it works
 *  1. /api/captcha/challenge picks a background, chooses a secret hole position,
 *     renders (with sharp) a background that has the hole cut out + a separate
 *     puzzle-piece PNG, and returns them with a sealed (AES-256-GCM) challenge
 *     token. The hole position is only inside the encrypted token and the pixels.
 *  2. /api/captcha/verify checks the slider position against the token
 *     (max 3 attempts per challenge) and, on success, returns a short-lived
 *     "pass" token that is bound to the e-mail being signed in.
 *  3. The pass token is checked (and consumed, single use) on the server by
 *     lib/captcha.ts -> verifyCaptcha() inside NextAuth authorize() and the
 *     password-reset action.
 */

export const CAPTCHA_WIDTH = 320;
export const CAPTCHA_HEIGHT = 160;
export const PIECE_SIZE = 56;
export const MAX_ATTEMPTS = 3;
const TOLERANCE_PX = 6; // how close (in image pixels) the piece must be to the hole
const CHALLENGE_TTL_MS = 3 * 60 * 1000;
const PASS_TTL_MS = 2 * 60 * 1000;
const MIN_SOLVE_MS = 700; // a human cannot read + drag faster than this

// Jigsaw outline inside a 56x56 box (flat left/bottom, knobs on top and right).
const PIECE_PATH =
    "M8,12 H20 A6,6 0 1 1 32,12 H44 V24 A6,6 0 1 1 44,36 V48 H8 Z";

const PALETTES = [
    ["#0f172a", "#1d4ed8", "#38bdf8", "#0ea5e9", "#f59e0b"],
    ["#064e3b", "#059669", "#34d399", "#0284c7", "#fbbf24"],
    ["#312e81", "#4f46e5", "#818cf8", "#06b6d4", "#f43f5e"],
    ["#1e293b", "#0f766e", "#2dd4bf", "#3b82f6", "#fb923c"],
];

/* ----------------------------- sealed tokens ----------------------------- */

function getSecret(): string | null {
    const s = process.env.CAPTCHA_SECRET || process.env.NEXTAUTH_SECRET;
    if (s) return s;
    if (process.env.NODE_ENV !== "production") return "dev-only-captcha-secret-change-me";
    return null;
}

function getKey(): Buffer | null {
    const secret = getSecret();
    if (!secret) return null;
    return crypto.createHash("sha256").update(`elgu-slider-captcha:${secret}`).digest();
}

type ChallengePayload = { t: "ch"; n: string; x: number; y: number; iat: number; exp: number };
type PassPayload = { t: "pass"; n: string; s: string; exp: number };

function seal(payload: ChallengePayload | PassPayload): string | null {
    const key = getKey();
    if (!key) return null;
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
    const enc = Buffer.concat([cipher.update(JSON.stringify(payload), "utf8"), cipher.final()]);
    return Buffer.concat([iv, cipher.getAuthTag(), enc]).toString("base64url");
}

function unseal<T extends ChallengePayload | PassPayload>(token: unknown, type: T["t"]): T | null {
    const key = getKey();
    if (!key || typeof token !== "string" || token.length < 40 || token.length > 2000) return null;
    try {
        const raw = Buffer.from(token, "base64url");
        const iv = raw.subarray(0, 12);
        const tag = raw.subarray(12, 28);
        const enc = raw.subarray(28);
        const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
        decipher.setAuthTag(tag);
        const json = Buffer.concat([decipher.update(enc), decipher.final()]).toString("utf8");
        const payload = JSON.parse(json) as T;
        if (payload.t !== type || typeof payload.exp !== "number" || payload.exp < Date.now()) return null;
        return payload;
    } catch {
        return null;
    }
}

/** Marks a key as used. Returns false if it was already used (replay). */
async function consumeOnce(key: string, ttlMs: number): Promise<boolean> {
    try {
        await prisma.rateLimit.create({
            data: { key, attempts: 1, expiresAt: new Date(Date.now() + ttlMs) },
        });
        return true;
    } catch {
        return false; // unique violation = already used
    }
}

export function normalizeSubject(subject: unknown): string {
    return typeof subject === "string" ? subject.trim().toLowerCase().slice(0, 254) : "";
}

/* ------------------------------ image render ------------------------------ */

const rand = (min: number, max: number) => crypto.randomInt(min, max + 1);

export type Challenge = {
    token: string;
    background: string; // data URL (jpeg) with the hole
    piece: string; // data URL (png)
    width: number;
    height: number;
    pieceSize: number;
    y: number; // top of the piece (same as the hole) in image pixels
};

export async function createChallenge(): Promise<Challenge | { error: string }> {
    const nonce = crypto.randomBytes(12).toString("hex");
    const x = rand(110, CAPTCHA_WIDTH - PIECE_SIZE - 14);
    const y = rand(18, CAPTCHA_HEIGHT - PIECE_SIZE - 18);
    const now = Date.now();

    const token = seal({ t: "ch", n: nonce, x, y, iat: now, exp: now + CHALLENGE_TTL_MS });
    if (!token) return { error: "CAPTCHA is not configured. Please contact the administrator." };

    const [c0, c1, c2, c3, accent] = PALETTES[rand(0, PALETTES.length - 1)];
    const sunX = rand(30, CAPTCHA_WIDTH - 30);
    const sunY = rand(22, 62);
    const hill1Y = rand(82, 108);
    const hill2Y = rand(104, 130);
    const c1X = rand(55, 115);
    const c2X = rand(190, 265);
    const dot1X = rand(24, 90);
    const dot2X = rand(140, 220);
    const dot3X = rand(240, 300);

    const sceneContent = `
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c0}"/>
          <stop offset="55%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
        <linearGradient id="hillA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c3}" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="${c0}" stop-opacity="0.95"/>
        </linearGradient>
      </defs>
      <rect width="${CAPTCHA_WIDTH}" height="${CAPTCHA_HEIGHT}" fill="url(#sky)"/>
      <circle cx="${sunX}" cy="${sunY}" r="22" fill="${accent}" opacity="0.88"/>
      <circle cx="${sunX}" cy="${sunY}" r="34" fill="${accent}" opacity="0.18"/>
      <path d="M0,${hill1Y} Q${c1X},${hill1Y - 34} ${Math.round(CAPTCHA_WIDTH * 0.55)},${hill1Y - 6} T${CAPTCHA_WIDTH},${hill1Y - 12} L${CAPTCHA_WIDTH},${CAPTCHA_HEIGHT} L0,${CAPTCHA_HEIGHT} Z" fill="url(#hillA)"/>
      <path d="M0,${hill2Y} Q${c2X},${hill2Y - 28} ${CAPTCHA_WIDTH},${hill2Y - 4} L${CAPTCHA_WIDTH},${CAPTCHA_HEIGHT} L0,${CAPTCHA_HEIGHT} Z" fill="${c0}" opacity="0.72"/>
      <circle cx="${dot1X}" cy="${rand(24, 136)}" r="${rand(7, 14)}" fill="#ffffff" opacity="0.14"/>
      <circle cx="${dot2X}" cy="${rand(24, 136)}" r="${rand(9, 16)}" fill="${accent}" opacity="0.22"/>
      <circle cx="${dot3X}" cy="${rand(24, 136)}" r="${rand(6, 13)}" fill="#ffffff" opacity="0.18"/>
      <path d="M0,${rand(40, 120)} Q160,${rand(10, 150)} ${CAPTCHA_WIDTH},${rand(30, 130)}" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="2"/>
    `;

    const bgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${CAPTCHA_WIDTH}" height="${CAPTCHA_HEIGHT}" viewBox="0 0 ${CAPTCHA_WIDTH} ${CAPTCHA_HEIGHT}">
      ${sceneContent}
      <g transform="translate(${x},${y})">
        <path d="${PIECE_PATH}" fill="rgba(0,0,0,0.58)" stroke="rgba(255,255,255,0.9)" stroke-width="1.6"/>
      </g>
    </svg>`;

    const pieceSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${PIECE_SIZE}" height="${PIECE_SIZE}" viewBox="0 0 ${PIECE_SIZE} ${PIECE_SIZE}">
      <defs>
        <clipPath id="pieceClip">
          <path d="${PIECE_PATH}"/>
        </clipPath>
      </defs>
      <g clip-path="url(#pieceClip)">
        <g transform="translate(${-x},${-y})">
          ${sceneContent}
        </g>
      </g>
      <path d="${PIECE_PATH}" fill="none" stroke="rgba(255,255,255,0.95)" stroke-width="1.6"/>
    </svg>`;

    return {
        token,
        background: `data:image/svg+xml;base64,${Buffer.from(bgSvg, "utf8").toString("base64")}`,
        piece: `data:image/svg+xml;base64,${Buffer.from(pieceSvg, "utf8").toString("base64")}`,
        width: CAPTCHA_WIDTH,
        height: CAPTCHA_HEIGHT,
        pieceSize: PIECE_SIZE,
        y,
    };
}

/* -------------------------------- verifying -------------------------------- */

export type VerifyResult =
    | { ok: true; pass: string }
    | { ok: false; reason: "invalid" | "expired" | "locked" | "wrong" | "too_fast" | "config"; attemptsLeft: number };

export async function verifyAttempt(input: {
    token: unknown;
    x: unknown;
    subject: unknown;
}): Promise<VerifyResult> {
    if (!getKey()) return { ok: false, reason: "config", attemptsLeft: 0 };

    const challenge = unseal<ChallengePayload>(input.token, "ch");
    const subject = normalizeSubject(input.subject);
    const x = typeof input.x === "number" && Number.isFinite(input.x) ? input.x : NaN;
    if (!challenge || !subject || Number.isNaN(x)) return { ok: false, reason: "invalid", attemptsLeft: 0 };

    const tooFast = Date.now() - challenge.iat < MIN_SOLVE_MS;
    const correct = Math.abs(x - challenge.x) <= TOLERANCE_PX;

    if (tooFast || !correct) {
        const limit = await isRateLimited(`cap:att:${challenge.n}`, MAX_ATTEMPTS, CHALLENGE_TTL_MS);
        if (!limit.success) return { ok: false, reason: "locked", attemptsLeft: 0 };
        return { ok: false, reason: tooFast ? "too_fast" : "wrong", attemptsLeft: limit.remaining };
    }

    // Run attempt check and single-use consumption in parallel (1 DB roundtrip instead of 2+ sequential).
    const [limit, consumed] = await Promise.all([
        isRateLimited(`cap:att:${challenge.n}`, MAX_ATTEMPTS, CHALLENGE_TTL_MS),
        consumeOnce(`cap:solved:${challenge.n}`, CHALLENGE_TTL_MS),
    ]);
    if (!limit.success) return { ok: false, reason: "locked", attemptsLeft: 0 };
    if (!consumed) return { ok: false, reason: "invalid", attemptsLeft: 0 };

    const pass = seal({ t: "pass", n: challenge.n, s: subject, exp: Date.now() + PASS_TTL_MS });
    if (!pass) return { ok: false, reason: "config", attemptsLeft: 0 };
    return { ok: true, pass };
}

/** Validates and consumes a pass token for the given subject (e-mail). Single use. */
export async function consumePass(pass: unknown, subject: unknown): Promise<"ok" | "invalid" | "config"> {
    if (!getKey()) return "config";
    const payload = unseal<PassPayload>(pass, "pass");
    if (!payload || payload.s !== normalizeSubject(subject)) return "invalid";
    return (await consumeOnce(`cap:pass:${payload.n}`, PASS_TTL_MS + 60_000)) ? "ok" : "invalid";
}
