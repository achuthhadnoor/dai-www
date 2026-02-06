"use client";

import Footer from "@/components/Footer";
import { ReactNode } from "react";

export default function InfoLayout({ children }: { children: ReactNode }) {
    return (
        <main className="min-h-screen bg-background pt-24">
            {children}
            <Footer />
        </main>
    );
}
