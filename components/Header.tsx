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
                <nav className="bg-background/80 backdrop-blur-md rounded-full p-1.5 flex items-center justify-between border border-border shadow-2xl transition-all duration-300">
                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden p-2 text-foreground/60 hover:text-foreground transition-colors mr-2"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    {/* Brand Section */}
                    <Link href="/" className="bg-foreground rounded-full px-4 py-2 flex items-center gap-2.5 hover:opacity-90 transition-opacity">
                        <div className="relative w-6 h-6 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                                src="/dia.png"
                                alt="Dai Logo"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="text-background font-bold text-lg tracking-tight">Dai</span>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <div className="hidden lg:flex items-center gap-8 px-6 py-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-foreground/60 hover:text-foreground transition-colors text-[15px] font-medium whitespace-nowrap"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                </nav>

                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="absolute top-full mt-4 left-0 right-0 lg:hidden transition-all duration-300 ease-out">
                        <div className="bg-background/95 backdrop-blur-xl rounded-3xl p-2 border border-border shadow-2xl flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-foreground/60 hover:text-foreground text-lg font-medium py-2 px-2 rounded-xl hover:bg-foreground/5 transition-all"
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
