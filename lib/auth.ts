import { NextAuthOptions } from "next-auth";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import prisma from "@/lib/db/prisma";
import { isRateLimited, getClientIp } from "@/lib/rate-limit";
import { verifyCaptcha } from "@/lib/captcha";

export const authOptions: NextAuthOptions = {
    adapter: PrismaAdapter(prisma),
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
                captchaToken: { label: "CAPTCHA", type: "text" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Please enter an email and password");
                }

                const ip = await getClientIp();

                // CAPTCHA first: reject bots before touching the database or bcrypt.
                const captcha = await verifyCaptcha(credentials.captchaToken, credentials.email.trim().toLowerCase(), ip);
                if (!captcha.success) {
                    throw new Error("CAPTCHA_FAILED");
                }

                const emailClean = credentials.email.trim().toLowerCase();
                const limitKey = `login:fail:${emailClean}:${ip}`;
                const now = new Date();

                // 1. Fetch rate limit & user in parallel to avoid sequential DB roundtrips
                const [existingLimit, user] = await Promise.all([
                    prisma.rateLimit.findUnique({
                        where: { key: limitKey }
                    }),
                    (async () => {
                        try {
                            const rawUsers: any[] = await prisma.$queryRaw`
                                SELECT "id", "name", "email", "password", "role"::text as "role", "isEmailVerified", "isPasswordChanged", "rejectionCount", "managedBarangay", "department", "accessiblePages", "assignedDoctorId"
                                FROM "User" WHERE LOWER("email") = ${emailClean}
                            `;
                            return rawUsers[0] || null;
                        } catch {
                            try {
                                return await prisma.user.findUnique({
                                    where: { email: emailClean },
                                    include: { residentProfile: true }
                                });
                            } catch {
                                return null;
                            }
                        }
                    })(),
                ]);

                if (existingLimit && existingLimit.attempts >= 5 && existingLimit.expiresAt > now) {
                    const minutesLeft = Math.ceil((existingLimit.expiresAt.getTime() - now.getTime()) / 60000);
                    throw new Error(`Too many failed login attempts. Try again in ${minutesLeft} minute(s).`);
                }

                if (!user || !user.password) {
                    throw new Error("Invalid email or password");
                }

                if (user.residentProfile?.isDead) {
                    throw new Error("This user is deceased, you can't open this account.");
                }

                const isPasswordCorrect = await bcrypt.compare(
                    credentials.password,
                    user.password
                );

                if (!isPasswordCorrect) {
                    // Increment failed login attempt
                    await isRateLimited(limitKey, 5, 900000); // 15 mins window
                    throw new Error("Invalid email or password");
                }

                // Clean/Reset failed attempts only if a rate-limit record actually existed
                if (existingLimit) {
                    await prisma.rateLimit.deleteMany({ where: { key: limitKey } });
                }

                // Block login if user is a VENDOR record
                if (user.role === "VENDOR") {
                    throw new Error("ROLE_RESTRICTED_VENDOR");
                }

                // Block login if user is deactivated or not verified (but allow ADMIN)
                if (user.role === "USER") {
                    if ((user as any).rejectionCount >= 3) {
                        throw new Error("Your account has been deactivated due to multiple rejected requests. Please visit the Municipal Treasury Office for identity verification and account restoration.");
                    }
                    if (!user.isEmailVerified) {
                        throw new Error("Your account has not been approved yet. Please wait for an administrator to process your registration.");
                    }
                }

                return {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    role: user.role,
                    isPasswordChanged: user.isPasswordChanged,
                    isEmailVerified: user.isEmailVerified,
                    managedBarangay: user.managedBarangay,
                    department: user.department,
                    accessiblePages: user.accessiblePages || [],
                    assignedDoctorId: user.assignedDoctorId || null,
                };
            },
        }),
    ],
    callbacks: {
        async redirect({ url, baseUrl }) {
            // Allows relative callback URLs, disallowing protocol-relative URLs (//evil.com)
            if (url.startsWith("/") && !url.startsWith("//")) {
                return `${baseUrl}${url}`;
            }
            // Enforce strict same-origin validation for absolute URLs
            try {
                const parsedUrl = new URL(url);
                const parsedBase = new URL(baseUrl);
                if (parsedUrl.origin === parsedBase.origin) {
                    return url;
                }
            } catch {
                // Invalid URL format fallback
            }
            // Safe fallback to baseUrl
            return baseUrl;
        },
        async jwt({ token, user }) {
            if (user) {
                token.role = (user as any).role;
                token.id = user.id;

                token.isPasswordChanged = (user as any).isPasswordChanged;
                token.isEmailVerified = (user as any).isEmailVerified;

                token.managedBarangay = (user as any).managedBarangay;
                token.department = (user as any).department;
                token.accessiblePages = (user as any).accessiblePages || [];
                token.assignedDoctorId = (user as any).assignedDoctorId || null;
            }

            // Sync Database dynamically with Session to Auto-Logout rejected/pending/deceased users!
            if (token.id && token.role === "USER") {
                let dbUser: any = null;
                try {
                    dbUser = await prisma.user.findUnique({
                        where: { id: token.id as string },
                        select: {
                            email: true,
                            isEmailVerified: true,
                            rejectionCount: true,
                            isPasswordChanged: true,
                            residentProfile: {
                                select: { isDead: true }
                            }
                        }
                    });
                } catch {
                    const rawUsers: any[] = await prisma.$queryRaw`
                        SELECT "email", "isEmailVerified", "rejectionCount", "isPasswordChanged"
                        FROM "User" WHERE "id" = ${token.id as string}
                    `;
                    dbUser = rawUsers[0] || null;
                }

                const isEmailMismatch = 
                    !dbUser ||
                    !dbUser.email || 
                    !token.email || 
                    dbUser.email.trim().toLowerCase() !== (token.email as string).trim().toLowerCase();

                if (
                    !dbUser || 
                    !dbUser.isEmailVerified || 
                    (dbUser as any).rejectionCount >= 3 || 
                    dbUser.residentProfile?.isDead ||
                    isEmailMismatch
                ) {
                    // Force the session to expire immediately (triggering auto-logout)
                    token.exp = 1; // Set to very small number to trigger expiration
                    token.deactivated = true;
                } else {
                    token.isPasswordChanged = dbUser.isPasswordChanged;
                    token.isEmailVerified = dbUser.isEmailVerified;
                }
            }

            // Sync Database dynamically with Session for admins/staff too!
            if (token.id && token.role !== "USER") {
                let dbUser: any = null;
                try {
                    const rawUsers: any[] = await prisma.$queryRaw`
                        SELECT "role"::text as "role", "department", "accessiblePages", "isPasswordChanged", "isEmailVerified", "managedBarangay", "assignedDoctorId"
                        FROM "User" WHERE "id" = ${token.id as string}
                    `;
                    dbUser = rawUsers[0] || null;
                } catch {
                    try {
                        dbUser = await prisma.user.findUnique({
                            where: { id: token.id as string },
                            select: {
                                role: true,
                                department: true,
                                accessiblePages: true,
                                isPasswordChanged: true,
                                isEmailVerified: true,
                                managedBarangay: true,
                                assignedDoctorId: true
                            }
                        });
                    } catch {
                        dbUser = null;
                    }
                }

                if (dbUser) {
                    token.role = dbUser.role;
                    token.department = dbUser.department;
                    token.accessiblePages = dbUser.accessiblePages || [];
                    token.isPasswordChanged = dbUser.isPasswordChanged;
                    token.isEmailVerified = dbUser.isEmailVerified;
                    token.managedBarangay = dbUser.managedBarangay || token.managedBarangay;
                    token.assignedDoctorId = dbUser.assignedDoctorId || null;
                } else {
                    token.exp = 1;
                    token.deactivated = true;
                }
            }

            return token;
        },
        async session({ session, token }) {
            if (token.deactivated || token.exp === 1) {
                return {
                    expires: new Date(0).toISOString(),
                } as any;
            }
            if (session.user) {

                (session.user as any).role = token.role;

                (session.user as any).id = token.id;

                (session.user as any).isPasswordChanged = token.isPasswordChanged;
                (session.user as any).isEmailVerified = token.isEmailVerified;

                (session.user as any).managedBarangay = token.managedBarangay;
                (session.user as any).department = token.department || null;
                (session.user as any).accessiblePages = (token as any).accessiblePages || [];
                (session.user as any).assignedDoctorId = (token as any).assignedDoctorId || null;
            }
            return session;
        },
    },
    pages: {
        signIn: "/auth/login",
    },
    session: {
        strategy: "jwt",
        maxAge: 12 * 60 * 60, // 12 hours
    },
    cookies: {
        sessionToken: {
            name: process.env.NODE_ENV === "production" ? "__Secure-next-auth.session-token" : "next-auth.session-token",
            options: {
                httpOnly: true,
                sameSite: "lax",
                path: "/",
                secure: process.env.NODE_ENV === "production",
            },
        },
        callbackUrl: {
            name: process.env.NODE_ENV === "production" ? "__Secure-next-auth.callback-url" : "next-auth.callback-url",
            options: {
                httpOnly: true,
                sameSite: "lax",
                path: "/",
                secure: process.env.NODE_ENV === "production",
            },
        },
        csrfToken: {
            name: process.env.NODE_ENV === "production" ? "__Secure-next-auth.csrf-token" : "next-auth.csrf-token",
            options: {
                httpOnly: true,
                sameSite: "lax",
                path: "/",
                secure: process.env.NODE_ENV === "production",
            },
        },
    },
    secret: process.env.NEXTAUTH_SECRET || "elgu_fallback_secret_key_2026",
};
