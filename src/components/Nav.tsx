"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] border-b border-white/5 bg-black/40 backdrop-blur-xl">
      <div className="main-container h-24 flex items-center justify-center md:justify-between">
        {/* Logo */}
        <Link href="/" className="hidden md:block font-playfair text-xl tracking-tighter text-ink hover:text-accent transition-colors">
          Orosaletheia
        </Link>

        {/* Links */}
        <div className="flex items-center gap-1 md:gap-8">
          {[
            { href: "/", label: "Início" },
            { href: "/blog", label: "Ensaios" },
            { href: "/#contact", label: "Contato" },
          ].map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`font-inter text-[12px] md:text-[13px] tracking-wide uppercase px-4 md:px-8 py-2 md:py-3 rounded-full transition-all duration-300 ${
                  isActive 
                    ? "text-accent font-medium bg-accent/5" 
                    : "text-muted hover:text-ink"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
