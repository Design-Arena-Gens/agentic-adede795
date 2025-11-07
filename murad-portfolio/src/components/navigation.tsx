"use client";

import Link from "next/link";
import { useMemo } from "react";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#projects", label: "Projects" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" }
];

export function Navigation() {
  const items = useMemo(() => navItems, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center">
      <div className="mt-6 rounded-full glass-panel border border-slate-700/50 bg-surface/60 px-8 py-3 shadow-lg shadow-slate-900/40 backdrop-blur">
        <nav className="flex items-center gap-8 text-sm uppercase tracking-[0.2em] text-slate-200">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative transition-colors duration-200 hover:text-white"
            >
              {item.label}
              <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-gradient-to-r from-[#39f3ff] to-[#3b82f6] opacity-70 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
