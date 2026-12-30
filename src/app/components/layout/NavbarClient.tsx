/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { links } from "../../types/types";
import { signOut } from "next-auth/react"
import { Session } from "next-auth";

type NavbarClientProps = {
    session: Session | null;
};

export default function NavbarClient({session}:NavbarClientProps) {

    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    return (
        <nav className="sticky top-0 z-50 bg-ink text-cream shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link href="/" className="sm:text-2xl text-xl font-bold tracking-tight" style={{ fontFamily: "Georgia,serif" }}>
                    LUXE<span className="text-brand">SHOP</span>
                </Link>
                <ul className="hidden md:flex items-center gap-8">
                    {links.map(({ href, label }) => {
                        const active = pathname === href;
                        return (
                            <li key={href}>
                                <Link href={href} className={`relative text-sm font-medium tracking-wide transition-colors hover:text-brand ${active ? "text-brand" : "text-cream"}`}>
                                    {label}
                                    {active && <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand rounded-full" />}
                                </Link>
                            </li>
                        );
                    })}
                    {
                        session?.user ?
                            <li >
                                <button onClick={()=>signOut()} className={`block text-sm font-medium bg-brand px-5 py-2 rounded-full transition-colors text-cream cursor-pointer`}>Logout</button>
                            </li>
                            : <li >
                                <Link href='/login' className={`block text-sm font-medium bg-brand px-5 py-2 rounded-full transition-colors text-cream cursor-pointer`}>Login</Link>
                            </li>
                    }
                </ul>
                <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)}>
                    <span className={`block w-6 h-0.5 bg-cream transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
                    <span className={`block w-6 h-0.5 bg-cream transition-all ${open ? "opacity-0" : ""}`} />
                    <span className={`block w-6 h-0.5 bg-cream transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
                </button>
            </div>
            {open && (
                <div className="md:hidden bg-[#1a1917] px-6 py-4 border-t border-[#333]">
                    <ul className="flex flex-col gap-4">
                        {links.map(({ href, label }) => (
                            <li key={href}>
                                <Link href={href} onClick={() => setOpen(false)} className={`block text-sm font-medium py-1 hover:text-brand transition-colors ${pathname === href ? "text-brand" : "text-cream"}`}>{label}</Link>
                            </li>
                        ))}
                        {
                            session?.user ?
                                <li >
                                <Link href='/profile' onClick={() => setOpen(false)} className={`block text-sm font-medium py-1 hover:text-brand transition-colors ${pathname === "/profile" ? "text-brand" : "text-cream"}`}>Profile</Link>
                            </li>
                                : <li >
                                    <Link href='/login' className={`block text-sm font-medium bg-brand px-5 py-2 rounded-full transition-colors text-cream text-center`}>Login</Link>
                                </li>
                        }
                        
                    </ul>
                </div>
            )}
        </nav>
    );
}