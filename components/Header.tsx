"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Buy a license", href: "/buy" },
        { name: "Blog", href: "/blog" },
        { name: "Documentation", href: "/docs" },
        { name: "Download", href: "/download" },
    ];

    return (
        <div className="flex max-w-7xl mx-auto">
            <header className="fixed top-6 z-50 w-[calc(100%-2rem)] max-w-fit">
                <nav className="bg-black/95 backdrop-blur-md rounded-full p-1.5 flex items-center justify-between border border-white/10 shadow-2xl transition-all duration-300">
                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden p-2 text-white/60 hover:text-white transition-colors mr-2"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    {/* Brand Section */}
                    <div className="bg-white rounded-full px-4 py-2 flex items-center gap-2.5">
                        <div className="relative w-6 h-6 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                                src="/dia.png"
                                alt="Dai Logo"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="text-black font-bold text-lg tracking-tight">Dai</span>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden lg:flex items-center gap-8 px-6 py-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-white/60 hover:text-white transition-colors text-[15px] font-medium whitespace-nowrap"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                </nav>

                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="absolute top-full mt-4 left-0 right-0 lg:hidden transition-all duration-300 ease-out">
                        <div className="bg-black/95 backdrop-blur-xl rounded-3xl p-2 border border-white/10 shadow-2xl flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-white/60 hover:text-white text-lg font-medium py-2 px-2 rounded-xl hover:bg-white/5 transition-all"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </header>
        </div>
    );
}
