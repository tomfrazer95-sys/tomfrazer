"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/experience", label: "Case studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

function CtaPill() {
  return (
    <Link
      href="/contact"
      className="inline-flex min-h-[2.75rem] items-center justify-center rounded-xl bg-brand-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition duration-200 ease-out hover:-translate-y-px hover:bg-brand-700 hover:shadow-md active:translate-y-0 sm:px-5"
    >
      Book a call <span className="ml-0.5" aria-hidden>→</span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow] duration-300 ease-out ${
        scrolled
          ? "border-gray-100/90 bg-canvas/95 shadow-nav backdrop-blur-md"
          : "border-transparent bg-canvas/60 backdrop-blur-sm"
      }`}
    >
      <nav className="section-inner flex flex-col gap-2.5 py-3.5 sm:flex-row sm:items-center sm:gap-3">
        <div className="flex items-center justify-between sm:hidden">
          <Link
            href="/"
            className="shrink-0 text-base font-bold tracking-tight text-fg transition-opacity hover:opacity-70"
          >
            {site.personName}
          </Link>
          <CtaPill />
        </div>

        <Link
          href="/"
          className="hidden shrink-0 text-base font-bold tracking-tight text-fg transition-opacity hover:opacity-70 sm:block"
        >
          {site.personName}
        </Link>

        <ul className="flex flex-1 flex-wrap items-center justify-center gap-x-0.5 sm:min-w-0 md:gap-0.5">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative block rounded-lg px-2 py-1.5 text-xs transition-colors sm:px-2.5 sm:text-sm ${
                    active ? "text-fg" : "text-fg-subtle hover:text-fg/80"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-1.5 bottom-0.5 h-px bg-brand-600 sm:inset-x-2"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden sm:block sm:shrink-0">
          <CtaPill />
        </div>
      </nav>
    </header>
  );
}
