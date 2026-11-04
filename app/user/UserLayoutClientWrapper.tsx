"use client";

import * as React from "react";
import UserLayoutClient from "./UserLayoutClient";

export default function UserLayoutClientWrapper({ children, ...props }: { children: React.ReactNode; [key: string]: any }) {
    return <UserLayoutClient {...props}>{children}</UserLayoutClient>;
}
