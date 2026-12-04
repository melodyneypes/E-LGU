"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";
import { BarangayProvider } from "../providers/BarangayProvider";
import { LanguageProvider } from "../providers/LanguageProvider";
import { GlobalLoading } from "./GlobalLoading";
import { NetworkInterceptor } from "./NetworkInterceptor";
import { RealtimeSettingsListener } from "./RealtimeSettingsListener";
import { AuthOTPGuard } from "../auth/AuthOTPGuard";
import { RealtimeUserListener } from "./RealtimeUserListener";

export function Providers({ 
    children,
    isMaintenanceActive = false
}: { 
    children: React.ReactNode;
    isMaintenanceActive?: boolean;
}) {
    return (
        <SessionProvider basePath="/api/auth" refetchOnWindowFocus={false}>
            <LanguageProvider>
            <BarangayProvider>
                <AuthOTPGuard />
                <RealtimeUserListener />
                <NetworkInterceptor />
                <GlobalLoading />
                <RealtimeSettingsListener isMaintenanceActive={isMaintenanceActive} />
                {children}
                <Toaster position="top-center" richColors />
            </BarangayProvider>
            </LanguageProvider>
        </SessionProvider>
    );
}
