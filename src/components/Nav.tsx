"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#understand", label: "Your money" },
  { href: "/#tools", label: "Calculators" },
  { href: "/#grow", label: "Forecast" },
  { href: "/#trust", label: "Why it’s free" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5 sm:px-8">
        <Link href="/" className="font-serif text-[26px] font-semibold tracking-tight">
          Fermor
        </Link>
        <ul className="hidden gap-7 text-sm text-muted md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#health-check"
          className="ml-auto hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-accent md:inline-block"
        >
          Try the score
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="ml-auto -mr-2 px-2 py-2 text-sm font-medium md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 pb-5 pt-2 md:hidden">
          {[...links, { href: "/#health-check", label: "Try the score" }].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line/70 py-3.5 font-serif text-xl"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
