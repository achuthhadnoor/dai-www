"use client";

import Image from "next/image";
import { Play } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 px-6 flex flex-col  max-w-7xl mx-auto overflow-hidden">
            {/* Logo */}
            <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                    <Image
                        src="/dia.png"
                        alt="Dai Logo"
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                </div>
            </div>

            {/* Primary Text */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
                Calendar for doers
            </h1>

            {/* Secondary Text */}
            <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                The most beautiful, native menu bar calendar for macOS.
                Focus on what matters, join meetings instantly, and master your time.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-20 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
                <button className="btn-primary px-8 py-4 text-lg w-full sm:w-auto">
                    Download for Mac
                </button>
                <button className="flex items-center gap-3 bg-foreground/5 dark:bg-white/5 hover:bg-foreground/10 dark:hover:bg-white/10 text-foreground dark:text-white px-8 py-4 rounded-full border border-foreground/10 dark:border-white/10 transition-all group w-full sm:w-auto">
                    <span className="font-semibold">Buy now</span>
                    <div className="flex items-center gap-2">
                        <span className="text-foreground/40 dark:text-white/40 line-through text-sm">$19</span>
                        <span className="text-accent font-bold">$9</span>
                    </div>
                </button>
            </div>

            {/* Demo Video */}
            <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-foreground/10 dark:border-white/10 bg-foreground/5 dark:bg-white/5 shadow-2xl group animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-700">
                <video
                    className="absolute inset-0 w-full h-full object-contain"
                    autoPlay
                    loop
                    muted
                    playsInline
                >
                    <source src="/app_walkthrough.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

                {/* Subtle glass effect at the bottom */}
                <div className="absolute bottom-6 left-6 right-6 p-6 backdrop-blur-md bg-background/40 border border-foreground/10 dark:border-white/10 rounded-2xl z-20 flex items-center justify-between text-left opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div>
                        <p className="text-foreground font-semibold">Native macOS Design</p>
                        <p className="text-foreground/60 text-sm">See how Dai integrates perfectly with your workflow.</p>
                    </div>
                </div>
            </div>

            {/* Decorative background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-[600px] bg-accent/20 blur-[120px] rounded-full -z-10 opacity-20 dark:opacity-30" />
        </section>
    );
}
