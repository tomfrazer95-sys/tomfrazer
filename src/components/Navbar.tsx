"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { brand } from "@/lib/images";
import { MobileMenu } from "@/components/MobileMenu";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/experience", label: "Case studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

function BrandLockup() {
  return (
    <Link
      href="/"
      aria-label={`${site.personName} — Home`}
      className="group flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-80"
    >
      <Image
        src={brand.logo}
        alt=""
        width={64}
        height={64}
        priority
        className="h-8 w-8 rounded-md ring-1 ring-gray-200/70 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
      <span className="text-base font-bold tracking-tight text-fg">
        {site.personName}
      </span>
    </Link>
  );
}

function CtaPill() {
  return (
    <Link
      href="/contact"
      className="inline-flex min-h-[2.75rem] items-center justify-center rounded-xl bg-brand-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition duration-200 ease-out hover:-translate-y-px hover:bg-brand-700 hover:shadow-md active:translate-y-0"
    >
      Book a call <span className="ml-0.5" aria-hidden>→</span>
    </Link>
  );
}

function MobileCtaPill() {
  return (
    <Link
      href="/contact"
      aria-label="Book a call"
      className="
        inline-flex min-h-[2.5rem] shrink-0 items-center justify-center rounded-xl
        bg-brand-600 px-4 text-sm font-medium text-white shadow-sm
        transition duration-200 ease-out
        hover:-translate-y-px hover:bg-brand-700 hover:shadow-md
        active:translate-y-0
      "
    >
      Book a call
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
      <nav className="section-inner flex items-center gap-3 py-3.5">
        {/* Mobile (< md): brand on the left, CTA + burger on the right */}
        <div className="flex w-full items-center gap-2 md:hidden">
          <BrandLockup />
          <div className="ml-auto flex items-center gap-2">
            <MobileCtaPill />
            <MobileMenu />
          </div>
        </div>

        {/* Desktop (md+): brand | links | CTA */}
        <div className="hidden w-full items-center gap-3 md:flex">
          <BrandLockup />

          <ul className="flex flex-1 flex-wrap items-center justify-center gap-x-0.5 md:gap-0.5">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative block rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                      active ? "text-fg" : "text-fg-subtle hover:text-fg/80"
                    }`}
                  >
                    {link.label}
                    {active ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-2 bottom-0.5 h-px bg-brand-600"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="shrink-0">
            <CtaPill />
          </div>
        </div>
      </nav>
    </header>
  );
}
