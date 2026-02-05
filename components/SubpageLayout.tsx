"use client";

import Navbar from "./Navbar";
import Footer from "./Footer";
import { ReactNode } from "react";

interface SubpageLayoutProps {
    children: ReactNode;
    title: string;
    subtitle?: string;
}

export default function SubpageLayout({ children, title, subtitle }: SubpageLayoutProps) {
    return (
        <main className="min-h-screen bg-black">

            {/* Header Section */}
            <section className="pt-48 pb-20 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-white/40 text-xl md:text-2xl font-medium max-w-3xl">
                        {subtitle}
                    </p>
                )}
            </section>

            {/* Content Section */}
            <section className="pb-32 px-6 max-w-7xl mx-auto">
                <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-16 backdrop-blur-3xl shadow-2xl">
                    <div className="prose prose-invert prose-lg max-w-none prose-p:text-white/60 prose-headings:text-white prose-strong:text-white prose-a:text-accent">
                        {children}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
