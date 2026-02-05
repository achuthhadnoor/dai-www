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
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={next}
                            className="p-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all transform active:scale-90"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>

                {/* Deck Container with Perspective */}
                <div className="relative w-full max-w-[450px] h-[450px]" style={{ perspective: "1500px" }}>
                    {testimonialsData.map((t, i) => {
                        // Calculate distance from current index
                        const offset = (i - currentIndex + testimonialsData.length) % testimonialsData.length;
                        const isTop = offset === 0;
                        const isBack = offset >= 2;
                        const isActive = offset < 3;

                        // Animation values
                        // If it's the top card, no X offset. If it's shuffling to the back, slide it out.
                        const xOffset = 0;
                        const yOffset = offset * 20;
                        const zOffset = -offset * 50;
                        const scale = 1 - offset * 0.05;
                        const rotate = (i % 2 === 0 ? 1 : -1) * (offset * 2);

                        // Opacity: Top card is fully opaque, others fade out quickly
                        const opacity = isTop ? 1 : offset === 1 ? 0.6 : offset === 2 ? 0.3 : 0;

                        return (
                            <div
                                key={i}
                                className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform"
                                style={{
                                    transform: `translate3d(${xOffset}px, ${yOffset}px, ${zOffset}px) rotateZ(${rotate}deg) scale(${scale})`,
                                    zIndex: testimonialsData.length - offset,
                                    opacity: isActive ? opacity : 0,
                                    visibility: isActive ? "visible" : "hidden",
                                    pointerEvents: isTop ? "auto" : "none",
                                }}
                            >
                                <div
                                    className={`bg-black/95 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 h-full flex flex-col justify-between shadow-2xl transition-all duration-500
                    ${isTop ? "border-accent/40 shadow-accent/10 ring-1 ring-accent/10" : "border-white/5"}
                  `}
                                >
                                    <div className={isTop ? "opacity-100" : "opacity-0 transition-opacity duration-300"}>
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 bg-white/5 p-1">
                                                <Image
                                                    src="/dia.png"
                                                    alt={t.name}
                                                    fill
                                                    className="object-contain p-2"
                                                />
                                            </div>
                                            <div>
                                                <h4 className="text-white font-bold text-lg">{t.name}</h4>
                                                <span className="text-accent text-[10px] font-bold uppercase tracking-widest">{t.tag}</span>
                                            </div>
                                        </div>
                                        <p className="text-white/90 text-xl md:text-2xl leading-relaxed italic font-medium tracking-tight">
                                            "{t.message}"
                                        </p>
                                    </div>

                                    <div className={`mt-8 flex items-center justify-between border-t border-white/5 pt-8 ${isTop ? "opacity-100" : "opacity-0 transition-opacity duration-300"}`}>
                                        <a
                                            href={t.source}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white/40 hover:text-white transition-colors flex items-center gap-2 text-sm font-bold group"
                                        >
                                            <ExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                            View Post
                                        </a>
                                        <div className="flex gap-1.5">
                                            {[1, 2, 3, 4, 5].map((s) => (
                                                <div key={s} className={`w-1.5 h-1.5 rounded-full ${isTop ? "bg-accent/60" : "bg-white/10"}`} />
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
