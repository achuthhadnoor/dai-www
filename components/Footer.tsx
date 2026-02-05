"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    const footerLinks = {
        Company: [
            { name: "Get in touch", href: "/contact" },
            { name: "Follow on X", href: "https://x.com" },
            { name: "Terms of Use", href: "/terms" },
            { name: "Privacy Policy", href: "/privacy" },
            { name: "Refund Policy", href: "/refund" },
        ],
        Product: [
            { name: "Download for Mac", href: "/download" },
            { name: "Pricing", href: "/#pricing" },
            { name: "Changelog", href: "/changelog" },
            { name: "Dai on App Store", href: "#" },
            { name: "Dai on Setapp", href: "#" },
            { name: "Dai Mirror (iOS)", href: "#" },
        ],
        "Compare with": [
            { name: "Fantastical", href: "/compare/fantastical" },
            { name: "Cron", href: "/compare/cron" },
            { name: "Apple Calendar", href: "/compare/apple-calendar" },
            { name: "Itsycal", href: "/compare/itsycal" },
        ],
        Resources: [
            { name: "Manage your license", href: "/license" },
            { name: "Blog", href: "/blog" },
            { name: "Feedback & Roadmap", href: "/roadmap" },
            { name: "Documentation", href: "/docs" },
        ],
    };

    return (
        <footer className="bg-black pt-32 pb-6 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-32">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-3 lg:col-span-1">
                        <Link href="/" className="relative w-10 h-10 block rounded-xl overflow-hidden mb-6 border border-white/10 hover:opacity-80 transition-opacity">
                            <Image
                                src="/dia.png"
                                alt="Dai Logo"
                                fill
                                className="object-cover"
                            />
                        </Link>
                        <p className="text-white/40 text-[13px] leading-relaxed max-w-[200px]">
                            © 2026 Dai, LLC. All rights reserved.
                        </p>
                    </div>

                    {/* Nav Columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-white font-bold text-[13px] uppercase tracking-widest mb-6">
                                {category}
                            </h4>
                            <ul className="flex flex-col gap-3">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-white/40 hover:text-white transition-colors text-[14px] font-medium"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Massive Background Text */}
                <div className="mt-20 select-none">
                    <h2 className="text-[25vw] font-black text-center leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/[0.05] to-transparent">
                        DAI
                    </h2>
                </div>
            </div>
        </footer>
    );
}
