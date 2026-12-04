import React from "react";
import LoadingClientBody from "@/app/LoadingClientBody";
import lguConfig from "@/config/lgu.config.json";

export default function Loading() {
    return (
        <LoadingClientBody
            logoUrl={lguConfig.assets.logo || ""}
            brand1={lguConfig.identity.brandWord1 || "E-"}
            brand2={lguConfig.identity.brandWord2 || "LGU"}
            themeColor={lguConfig.theme.primary || "#0038a8"}
        />
    );
}
