"use client";

export default function Settings() {
    return (
        <section className="py-32 px-6 max-w-7xl mx-auto overflow-hidden">
            <div className="text-center mb-16 md:mb-24">
                <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Customization</h2>
                <h3 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-8">
                    Personalized to <br />
                    <span className="text-foreground/40">perfection.</span>
                </h3>
                <p className="text-foreground/40 text-lg max-w-2xl mx-auto font-medium">
                    Tailor every detail of your calendar experience—from accent colors and window density to
                    powerful timezone management and progress tracking.
                </p>
            </div>

            <div className="relative group max-w-5xl mx-auto">
                {/* Decorative background glow */}
                <div className="absolute -inset-4 bg-accent/5 blur-[100px] rounded-[4rem] group-hover:bg-accent/10 transition-all duration-1000 -z-10 opacity-50 dark:opacity-100" />

                {/* Video Frame */}
                <div className="bg-card/50 dark:bg-white/5 border border-border dark:border-white/10 p-2 rounded-xl backdrop-blur-3xl shadow-2xl relative overflow-hidden transition-all duration-500 group-hover:border-accent/20">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-black/40">
                        <video
                            src="/settings.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        />

                        {/* Top Bar Decoration (Browser/App look) */}
                        <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-black/40 to-transparent flex items-center px-6 gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                            <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                            <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                        </div>
                    </div>

                    {/* Subtle reflection overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                </div>

                {/* Feature Highlights beneath video */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mt-16 px-4">
                    <div className="flex flex-col gap-2">
                        <span className="text-foreground font-bold text-lg tracking-tight">Accent Colors</span>
                        <span className="text-foreground/40 text-sm font-medium">Match your personality with custom hex support.</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="text-foreground font-bold text-lg tracking-tight">Layout Density</span>
                        <span className="text-foreground/40 text-sm font-medium">Toggle between Compact, Cozy, and Airy views.</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="text-foreground font-bold text-lg tracking-tight">Timezone Bar</span>
                        <span className="text-foreground/40 text-sm font-medium">Track multiple world clocks in a scrollable bar.</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="text-foreground font-bold text-lg tracking-tight">Progress Toggles</span>
                        <span className="text-foreground/40 text-sm font-medium">Show or hide Year, Month, and Today progress.</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
