/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { SessionProvider } from "next-auth/react";

export default function Providers({ children }: any) {
    return <SessionProvider>{children}</SessionProvider>;
}