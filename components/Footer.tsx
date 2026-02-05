import Link from "next/link";

export default function Footer() {
    return (
        <footer className="py-12 px-6 border-t border-[#262626]">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold">Dai</span>
                        <span className="text-[#666] text-sm">— Menu Bar Calendar for Mac</span>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-[#888]">
                        <Link href="/privacy" className="hover:text-white transition-colors">
                            Privacy
                        </Link>
                        <Link href="/terms" className="hover:text-white transition-colors">
                            Terms
                        </Link>
                        <a
                            href="mailto:hello@trydai.app"
                            className="hover:text-white transition-colors"
                        >
                            Contact
                        </a>
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white transition-colors"
                        >
                            Twitter
                        </a>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-[#1a1a1a] text-center text-[#666] text-sm">
                    <p>Made with care. © {new Date().getFullYear()} Dai.</p>
                </div>
            </div>
        </footer>
    );
}
