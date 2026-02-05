import Link from "next/link";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0a0a0a]/80 border-b border-[#262626]">
            <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold">Dai</span>
                </Link>

                <div className="flex items-center gap-6">
                    <Link href="#features" className="text-sm text-[#888] hover:text-white transition-colors">
                        Features
                    </Link>
                    <Link href="#faq" className="text-sm text-[#888] hover:text-white transition-colors">
                        FAQ
                    </Link>
                    <Link
                        href="#download"
                        className="btn-primary text-sm py-2 px-4"
                    >
                        Download
                    </Link>
                </div>
            </nav>
        </header>
    );
}
