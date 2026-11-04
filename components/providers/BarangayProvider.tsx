"use client";

import React, { createContext, useContext, useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { configuredBarangays } from "@/lib/utils/lgu";

interface BarangayContextType {
    selectedBarangay: string;
    setSelectedBarangay: (barangay: string) => void;
    isLoading: boolean;
}

const BarangayContext = createContext<BarangayContextType | undefined>(undefined);

function BarangayUrlSync({
    setSelectedBarangay,
    setIsLoading,
}: {
    setSelectedBarangay: (val: string) => void;
    setIsLoading: (val: boolean) => void;
}) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    useEffect(() => {
        if (!searchParams) {
            setIsLoading(false);
            return;
        }

        if (pathname.startsWith("/auth")) {
            setIsLoading(false);
            return;
        }

        const urlBarangay = searchParams.get("barangay");
        const saved = localStorage.getItem("selectedBarangay");

        const isConfiguredSelection = (value: string) =>
            value === "All" || configuredBarangays.includes(value);

        if (urlBarangay && isConfiguredSelection(urlBarangay)) {
            setSelectedBarangay(urlBarangay);
        } else if (urlBarangay) {
            localStorage.removeItem("selectedBarangay");
            const params = new URLSearchParams(searchParams.toString());
            params.delete("barangay");
            router.replace(`${pathname}${params.size ? `?${params.toString()}` : ""}`);
            setSelectedBarangay("All");
        } else if (saved && isConfiguredSelection(saved)) {
            if (saved !== "All") {
                const params = new URLSearchParams(searchParams.toString());
                params.set("barangay", saved);
                router.replace(`${pathname}?${params.toString()}`);
                setSelectedBarangay(saved);
            } else {
                setSelectedBarangay("All");
            }
        } else if (saved) {
            localStorage.removeItem("selectedBarangay");
            setSelectedBarangay("All");
        }

        setIsLoading(false);
    }, [searchParams, pathname, router, setSelectedBarangay, setIsLoading]);

    return null;
}

export function BarangayProvider({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [selectedBarangay, setSelectedBarangay] = useState<string>("All");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const handleGlobalLoadingTrigger = (e: Event) => {
            const customEvent = e as CustomEvent;
            const state = !!customEvent.detail;
            setIsLoading(state);
            if (state) {
                setTimeout(() => {
                    setIsLoading(false);
                }, 1500);
            }
        };

        window.addEventListener("trigger-global-loading", handleGlobalLoadingTrigger);
        return () => {
            window.removeEventListener("trigger-global-loading", handleGlobalLoadingTrigger);
        };
    }, []);

    const updateBarangay = (value: string) => {
        setIsLoading(true);
        setSelectedBarangay(value);
        localStorage.setItem("selectedBarangay", value);

        const currentSearch = typeof window !== "undefined" ? window.location.search : "";
        const params = new URLSearchParams(currentSearch);
        if (value === "All") {
            params.delete("barangay");
        } else {
            params.set("barangay", value);
        }

        const queryString = params.toString();
        router.push(queryString ? `${pathname}?${queryString}` : pathname);
    };

    return (
        <BarangayContext.Provider value={{ selectedBarangay, setSelectedBarangay: updateBarangay, isLoading }}>
            <Suspense fallback={null}>
                <BarangayUrlSync setSelectedBarangay={setSelectedBarangay} setIsLoading={setIsLoading} />
            </Suspense>
            {children}
        </BarangayContext.Provider>
    );
}

export function useBarangay() {
    const context = useContext(BarangayContext);
    if (context === undefined) {
        return {
            selectedBarangay: "All",
            setSelectedBarangay: () => { },
            isLoading: false
        } as BarangayContextType;
    }
    return context;
}
