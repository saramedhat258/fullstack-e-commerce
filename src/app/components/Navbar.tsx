"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { links } from "../types/types";


export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 bg-[#0f0e0d] text-[#f5f0e8] shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight" style={{ fontFamily:"Georgia,serif" }}>
          LUXE<span className="text-[#c8440f]">SHOP</span>
        </Link>
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link href={href} className={`relative text-sm font-medium tracking-wide transition-colors hover:text-[#c8440f] ${active ? "text-[#c8440f]" : "text-[#f5f0e8]"}`}>
                  {label}
                  {active && <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#c8440f] rounded-full" />}
                </Link>
              </li>
            );
          })}
        </ul>
        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)}>
          <span className={`block w-6 h-0.5 bg-[#f5f0e8] transition-all ${open?"rotate-45 translate-y-2":""}`} />
          <span className={`block w-6 h-0.5 bg-[#f5f0e8] transition-all ${open?"opacity-0":""}`} />
          <span className={`block w-6 h-0.5 bg-[#f5f0e8] transition-all ${open?"-rotate-45 -translate-y-2":""}`} />
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#1a1917] px-6 py-4 border-t border-[#333]">
          <ul className="flex flex-col gap-4">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(false)} className={`block text-sm font-medium py-1 hover:text-[#c8440f] transition-colors ${pathname===href?"text-[#c8440f]":"text-[#f5f0e8]"}`}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
