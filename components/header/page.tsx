"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="sticky top-3 z-50 px-4">
            <div className="max-w-7xl mx-auto rounded-2xl border border-white/15 bg-[#26413c]/70 backdrop-blur-xl shadow-lg shadow-black/10">
                <div className="px-6 h-[56px] flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="text-[18px] font-bold text-white tracking-tight shrink-0 no-underline"
                    >
                        HydroCivic
                    </Link>

                    {/* Desktop Nav Links */}


                    {/* Desktop Auth */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link
                            href="/auth/login"
                            className="text-[13px] font-medium text-[#c8ddd9] tracking-wide no-underline hover:text-white transition-colors"
                        >
                            LOGIN
                        </Link>
                        <Link
                            href="/auth/signup"
                            className="bg-[#7ecfb0] text-[#26413c] text-[13px] font-bold tracking-wide px-[18px] py-2 rounded-full no-underline hover:bg-[#6bbf9e] transition-colors"
                        >
                            SIGN UP
                        </Link>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        className="md:hidden text-[#c8ddd9] p-1 bg-transparent border-none cursor-pointer"
                    >
                        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                            {menuOpen ? (
                                <>
                                    <line x1="4" y1="4" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <line x1="18" y1="4" x2="4" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </>
                            ) : (
                                <>
                                    <line x1="3" y1="6" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </>
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="md:hidden border-t border-white/10 bg-[#1f3a35]/70 backdrop-blur-xl px-6 pt-3 pb-5 flex flex-col gap-4 rounded-b-2xl">
                        <div className="flex items-center gap-4">
                            <Link
                                href="/auth/login"
                                className="text-[14px] text-[#c8ddd9] no-underline"
                            >
                                LOGIN
                            </Link>
                            <Link
                                href="/auth/signup"
                                className="bg-[#7ecfb0] text-[#26413c] text-[13px] font-bold px-[18px] py-2 rounded-full no-underline"
                            >
                                SIGN UP
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}