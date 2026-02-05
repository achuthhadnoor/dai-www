"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import testimonialsData from "@/data/testimonials.json";

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);

    return (
        <section className="py-32 px-6 max-w-7xl mx-auto overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-between gap-16">
                <div className="max-w-xl">
                    <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Testimonials</h2>
                    <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-8">
                        Loved by <br />
                        <span className="text-white/40">doers everywhere.</span>
                    </h3>
                    <p className="text-white/40 text-lg mb-12">
                        Join thousands of users who have mastered their time with Dai's native macOS experience.
                    </p>

                    <div className="flex gap-4">
                        <button
                            onClick={prev}
                            className="p-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all transform active:scale-90"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={next}
                            className="p-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all transform active:scale-90"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>

                <div className="relative w-full max-w-[450px] h-[400px] perspective-1000">
                    {testimonialsData.map((t, i) => {
                        // Logic for card positions
                        const offset = (i - currentIndex + testimonialsData.length) % testimonialsData.length;
                        const isTop = offset === 0;
                        const isActive = offset < 3; // Show only top 3 cards for depth

                        if (!isActive) return null;

                        return (
                            <div
                                key={i}
                                className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
                                style={{
                                    transform: `translateY(${offset * 12}px) scale(${1 - offset * 0.05})`,
                                    zIndex: testimonialsData.length - offset,
                                    opacity: 1 - offset * 0.3,
                                    visibility: offset >= 3 ? "hidden" : "visible",
                                }}
                            >
                                <div className={`bg-black/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-10 h-full flex flex-col justify-between shadow-2xl ${isTop ? "border-accent/30 shadow-accent/5" : ""}`}>
                                    <div>
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 bg-white/5">
                                                <Image src="/dia.png" alt={t.name} fill className="object-cover p-2" />
                                            </div>
                                            <div>
                                                <h4 className="text-white font-bold text-lg">{t.name}</h4>
                                                <span className="text-accent text-xs font-bold uppercase tracking-widest">{t.tag}</span>
                                            </div>
                                        </div>
                                        <p className="text-white/80 text-xl leading-relaxed italic font-medium">
                                            "{t.message}"
                                        </p>
                                    </div>

                                    <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6">
                                        <a
                                            href={t.source}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white/40 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium"
                                        >
                                            <ExternalLink size={16} />
                                            View Source
                                        </a>
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4, 5].map((s) => (
                                                <div key={s} className="w-1.5 h-1.5 rounded-full bg-accent/40" />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
