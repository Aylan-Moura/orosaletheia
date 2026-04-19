"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] border-b border-white/5 bg-black/40 backdrop-blur-xl">
      <div className="main-container h-24 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-playfair text-xl tracking-tighter text-ink hover:text-accent transition-colors">
          Orosaletheia
        </Link>

        {/* Links */}
        <div className="flex items-center gap-4 md:gap-8">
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
                className={`font-inter text-[13px] tracking-wide uppercase px-8 py-3 rounded-full transition-all duration-300 ${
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
