"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { href: "/",       label: "Home" },
    { href: "/search", label: "Movies" },
    { href: "/search", label: "Categories" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="fixed w-full z-[100] top-0 bg-slate-900/95 backdrop-blur-md border-b border-slate-700/50 shadow-lg">
            <div className="max-w-screen-xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
                <Link href="/" className="flex items-center gap-2 group">
                    <span className="text-2xl">🎬</span>
                    <span className="text-xl sm:text-2xl font-black text-yellow-400 tracking-tight group-hover:text-yellow-300 transition-colors">
                        TamilFlix
                    </span>
                </Link>
                <div className="hidden lg:flex items-center bg-slate-800 rounded-full px-4 py-1.5 shadow-md">
                    <ul className="flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <Link href={link.href}
                                    className={"block px-4 py-1.5 rounded-full text-sm font-medium transition-colors " +
                                        (pathname === link.href ? "text-yellow-400 bg-slate-700" : "text-slate-300 hover:text-sky-400 hover:bg-slate-700/60")}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="hidden lg:flex items-center gap-3">
                    <Link href="/search" className="flex items-center gap-2 text-slate-300 hover:text-yellow-400 transition-colors text-sm font-medium">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        Search
                    </Link>
                </div>
                <div className="flex lg:hidden items-center gap-2">
                    <Link href="/search" className="p-2 text-slate-300 hover:text-yellow-400 transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </Link>
                    <button onClick={() => setMenuOpen(o => !o)} className="p-2 text-slate-300 hover:text-yellow-400 transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 17 14" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 1h15M1 7h15M1 13h15" />
                        </svg>
                    </button>
                </div>
            </div>
            {menuOpen && (
                <div className="lg:hidden bg-slate-800 border-t border-slate-700/50">
                    <ul className="flex flex-col p-4 gap-1">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <Link href={link.href} onClick={() => setMenuOpen(false)}
                                    className="block px-4 py-2.5 rounded-lg text-slate-300 hover:text-sky-400 hover:bg-slate-700 transition-colors font-medium">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
}
