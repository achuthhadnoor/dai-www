"use client";

import Footer from "./Footer";
import { ReactNode } from "react";

interface SubpageLayoutProps {
    children: ReactNode;
    title: string;
    subtitle?: string;
}

export default function SubpageLayout({ children, title, subtitle }: SubpageLayoutProps) {
    return (
        <main className="min-h-screen bg-background pt-24">

            {/* Header Section */}
            <section className="pt-48 pb-20 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight mb-6">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-foreground/40 text-xl md:text-2xl font-medium max-w-3xl">
                        {subtitle}
                    </p>
                )}
            </section>

            {/* Content Section */}
            <section className="pb-32 px-6 max-w-7xl mx-auto border-t border-border/10">
                <div className="bg-card border border-border rounded-[2.5rem] p-8 md:p-16 backdrop-blur-3xl shadow-2xl">
                    <div className="prose dark:prose-invert prose-lg max-w-none prose-p:text-foreground/60 prose-headings:text-foreground prose-strong:text-foreground prose-a:text-accent">
                        {children}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
