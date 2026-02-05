export default function Download() {
    return (
        <section id="download" className="py-24 px-6">
            <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Ready to try Dai?
                </h2>
                <p className="text-[#888] text-lg mb-8">
                    Download now and start your free 7-day trial.
                </p>

                <div className="inline-flex flex-col items-center gap-4 p-8 rounded-2xl bg-[#141414] border border-[#262626] w-full max-w-sm">
                    <div className="text-5xl">📟</div>
                    <div>
                        <h3 className="text-xl font-bold">Dai for Mac</h3>
                        <p className="text-[#888] text-sm">macOS 13+ · Apple Silicon & Intel</p>
                    </div>
                    <a
                        href="#"
                        className="btn-primary w-full text-lg py-3 px-8 mt-2 justify-center"
                    >
                        Download Free Trial
                    </a>
                    <p className="text-xs text-[#666]">
                        No credit card required · 7-day free trial
                    </p>

                    <div className="w-full h-px bg-[#262626] my-4" />

                    <h3 className="text-lg font-bold">Get Dai Pro</h3>
                    <p className="text-[#888] text-sm mb-2">Unlock unlimited calendars & clocks</p>
                    <a
                        href="#"
                        className="btn-secondary w-full text-lg py-3 px-8 justify-center border-accent text-accent hover:bg-accent hover:text-white"
                    >
                        Buy License · $9.99
                    </a>
                    <p className="text-[10px] text-[#666]">
                        Save $5 with code <span className="text-accent font-bold">LAUNCH</span>
                    </p>
                </div>

                <div className="mt-12 pt-8 border-t border-[#262626]">
                    <p className="text-[#666] text-sm mb-4">Already have a license?</p>
                    <a href="#" className="btn-secondary text-sm py-2 px-6">
                        Activate License
                    </a>
                </div>
            </div>
        </section>
    );
}
