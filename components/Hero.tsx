export default function Hero() {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
            <div className="max-w-3xl mx-auto">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-[#262626] text-sm text-[#888] mb-8">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Built with SwiftUI for macOS
                </div>

                {/* Headline */}
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
                    Calendars for
                    <br />
                    <span className="text-accent">doers.</span>
                </h1>

                {/* Subheadline */}
                <p className="text-xl text-[#888] max-w-xl mx-auto mb-10">
                    A full calendar in your Mac&apos;s menu bar. See what&apos;s next, join meetings instantly, and never forget an event again.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href="#download" className="btn-primary text-lg py-3 px-8">
                        Download
                    </a>
                    <a href="#download" className="btn-secondary text-lg py-3 px-8">
                        Buy now <span className="line-through text-[#888]">$19</span> $9
                    </a>
                </div>

                {/* Trial info */}
                <p className="text-sm text-[#666] mt-6">
                    Free 7-day trial · No credit card required
                </p>
            </div>
        </section>
    );
}
