import Link from "next/link";
import { links } from "../types/types";

export default function Footer() {
  return (
    <footer className="bg-[#0f0e0d] text-[#f5f0e8] mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-xl font-bold mb-3" style={{fontFamily:"Georgia,serif"}}>LUXE<span className="text-[#c8440f]">SHOP</span></h3>
            <p className="text-sm text-[#7a7065] leading-relaxed">Curated products for the discerning buyer. Quality, style, and value in every item.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4 text-[#d4a017]">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#7a7065]">
              {links.map(({href,label})=>(
                <li key={href}><Link href={href} className="hover:text-[#c8440f] transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4 text-[#d4a017]">Get in Touch</h4>
            <ul className="space-y-2 text-sm text-[#7a7065]">
              <li>📧 hello@luxeshop.com</li>
              <li>📞 +20 10 6544 9846</li>
              <li>📍 123 Mansoura, Dakahlia</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#2a2826] mt-10 pt-6 text-center text-xs text-[#7a7065]">
          © {new Date().getFullYear()} LuxeShop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
