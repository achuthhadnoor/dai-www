"use client";

import { useState } from "react";
import { Check, Plus, Minus, Loader2 } from "lucide-react";

export default function Pricing() {
    const [deviceCount, setDeviceCount] = useState(2);
    const [loadingType, setLoadingType] = useState<"single" | "multi" | null>(null);
    const pricePerDevice = 8;
    const totalPrice = deviceCount * pricePerDevice;

    const features = [
        "Native macOS app",
        "Sync across devices",
        "Lifetime updates",
        "Priority support",
        "Early access to AI features",
    ];

    const handleCheckout = async (type: "single" | "multi") => {
        try {
            setLoadingType(type);

            const quantity = type === "single" ? 1 : deviceCount;
            // Map to Polar Product Price IDs
            const priceId = type === "single"
                ? process.env.NEXT_PUBLIC_POLAR_SINGLE_PRICE_ID
                : process.env.NEXT_PUBLIC_POLAR_MULTI_PRICE_ID;

            const response = await fetch("/api/checkout", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    quantity,
                    priceId,
                }),
            });

            const data = await response.json();

            if (data.error) {
                console.error("Checkout error:", data.error);
                alert("Something went wrong. Please try again.");
                setLoadingType(null);
                return;
            }

            if (data.url) {
                window.location.href = data.url;
            }
        } catch (err) {
            console.error("Polar checkout failed:", err);
            setLoadingType(null);
        }
    };

    return (
        <section className="py-24 px-6 max-w-6xl mx-auto text-center" id="pricing">
            <div className="mb-16">
                <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Pricing</h2>
                <h3 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight">
                    Simple, one-time payment.
                </h3>
                <p className="text-foreground/40 mt-6 text-lg max-w-2xl mx-auto">
                    No subscriptions. No hidden fees. Just a beautiful calendar for life.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {/* Card 1: Single Device */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-accent/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />

                    <div className="bg-card border border-border rounded-[3rem] p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:bg-foreground/[0.03] h-full flex flex-col">
                        <div className="mb-8">
                            <h4 className="text-2xl font-bold text-foreground mb-2">Lifetime License</h4>
                            <p className="text-foreground/40 font-medium">Single Device</p>
                        </div>

                        <div className="flex items-center justify-center gap-4 mb-10">
                            <span className="text-3xl text-foreground/20 line-through font-bold">$19</span>
                            <span className="text-6xl text-foreground font-bold tracking-tighter">$9</span>
                            <span className="text-accent font-bold self-end mb-2">USD</span>
                        </div>

                        <div className="space-y-4 mb-12 text-left flex-grow">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                                        <Check size={14} className="text-accent" />
                                    </div>
                                    <span className="text-foreground/60 font-medium">{feature}</span>
                                </div>
                            ))}
                        </div>

                        <button
                            disabled={loadingType !== null}
                            onClick={() => handleCheckout("single")}
                            className="w-full bg-foreground text-background font-bold py-5 rounded-2xl hover:bg-accent hover:text-white transition-all duration-300 transform active:scale-95 text-lg flex items-center justify-center gap-2 group"
                        >
                            {loadingType === "single" ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                "Get Dai for Mac"
                            )}
                        </button>
                    </div>
                </div>

                {/* Card 2: Multi-Device */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-accent/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />

                    <div className="bg-card border border-border rounded-[3rem] p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:bg-foreground/[0.03] h-full flex flex-col border-accent/20">
                        <div className="mb-8">
                            <h4 className="text-2xl font-bold text-foreground mb-2">Family & Team</h4>
                            <p className="text-foreground/40 font-medium">Multiple Devices</p>
                        </div>

                        {/* Quantity Selector */}
                        <div className="bg-foreground/[0.03] rounded-2xl p-4 mb-8 flex items-center justify-between border border-border">
                            <button
                                disabled={loadingType !== null}
                                onClick={() => setDeviceCount(Math.max(2, deviceCount - 1))}
                                className="w-12 h-12 rounded-xl bg-foreground/5 hover:bg-foreground/10 flex items-center justify-center text-foreground transition-colors disabled:opacity-50"
                                aria-label="Decrease device count"
                            >
                                <Minus size={20} />
                            </button>

                            <div className="text-center">
                                <span className="text-3xl font-bold text-foreground block">{deviceCount}</span>
                                <span className="text-foreground/40 text-xs uppercase font-bold tracking-widest">Devices</span>
                            </div>

                            <button
                                disabled={loadingType !== null}
                                onClick={() => setDeviceCount(deviceCount + 1)}
                                className="w-12 h-12 rounded-xl bg-foreground/5 hover:bg-foreground/10 flex items-center justify-center text-foreground transition-colors disabled:opacity-50"
                                aria-label="Increase device count"
                            >
                                <Plus size={20} />
                            </button>
                        </div>

                        <div className="flex items-center justify-center gap-4 mb-10">
                            <span className="text-6xl text-foreground font-bold tracking-tighter">${totalPrice}</span>
                            <div className="text-left">
                                <span className="text-accent font-bold block leading-none">USD</span>
                                <span className="text-foreground/20 text-sm font-medium">one-time</span>
                            </div>
                        </div>

                        <div className="space-y-4 mb-12 text-left flex-grow">
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                                    <Check size={14} className="text-accent" />
                                </div>
                                <span className="text-foreground/60 font-medium">Everything in Lifetime</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                                    <Check size={14} className="text-accent" />
                                </div>
                                <span className="text-foreground/60 font-medium">Centralized license management</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                                    <Check size={14} className="text-accent" />
                                </div>
                                <span className="text-foreground/60 font-medium">Best value for teams</span>
                            </div>
                        </div>

                        <button
                            disabled={loadingType !== null}
                            onClick={() => handleCheckout("multi")}
                            className="w-full bg-accent text-white font-bold py-5 rounded-2xl hover:opacity-90 transition-all duration-300 transform active:scale-95 text-lg flex items-center justify-center gap-2"
                        >
                            {loadingType === "multi" ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                `Buy for ${deviceCount} Devices`
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <p className="text-foreground/20 text-xs mt-12">
                14-day money back guarantee. No questions asked.
            </p>
        </section>
    );
}
