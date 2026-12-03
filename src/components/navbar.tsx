"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#flavours" },
  { label: "About", href: "#since" },
  { label: "Gallery", href: "#flavours" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/80 to-transparent">
      <nav className="mx-auto flex max-w-[110rem] items-center justify-between px-5 py-4 sm:px-8 lg:px-14 lg:py-5" aria-label="Main">
        <a href="#home" className="display-italic text-2xl text-nitro lg:text-[1.7rem]">
          NITRO
        </a>

        <ul className="hidden items-center gap-10 lg:flex xl:gap-16">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="text-[0.8rem] font-semibold text-white/90 transition-colors hover:text-nitro">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#flavours"
            className="hidden bg-nitro px-6 py-2.5 text-[0.75rem] font-extrabold tracking-wide text-black uppercase transition-transform hover:scale-105 sm:block lg:px-8"
          >
            Buy Now
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="text-white lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <ul className="space-y-1 border-t border-white/10 bg-black/95 px-6 py-4 lg:hidden">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} onClick={() => setIsOpen(false)} className="block py-2 text-sm font-semibold text-white/90 hover:text-nitro">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
