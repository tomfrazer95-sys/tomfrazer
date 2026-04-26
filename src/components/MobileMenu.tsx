"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, Briefcase, Home, Mail, Menu, User, X } from "lucide-react";
import { headshots } from "@/lib/images";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: Briefcase },
  { href: "/experience", label: "Case Studies", icon: BookOpen },
  { href: "/about", label: "About", icon: User },
  { href: "/contact", label: "Contact", icon: Mail },
] as const;

const EASE = [0.22, 0.03, 0.26, 1] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Auto-close when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Body scroll lock + ESC key
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Focus management — push focus into drawer on open, return on close
  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => {
        const target =
          drawerRef.current?.querySelector<HTMLButtonElement>("[data-close]");
        target?.focus();
      }, 120);
      return () => window.clearTimeout(id);
    }

    triggerRef.current?.focus();
  }, [open]);

  // Simple focus trap inside the drawer
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const root = drawerRef.current;
      if (!root) return;

      const focusables = root.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="
          inline-flex h-10 w-10 items-center justify-center rounded-lg
          text-fg transition
          hover:bg-gray-100 active:bg-gray-200
          md:hidden
        "
      >
        <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[60] md:hidden"
            initial="closed"
            animate="open"
            exit="closed"
          >
            {/* Backdrop */}
            <motion.button
              type="button"
              tabIndex={-1}
              aria-hidden
              onClick={() => setOpen(false)}
              className="
                absolute inset-0 cursor-default
                bg-black/40 backdrop-blur-[6px]
              "
              variants={{
                open: { opacity: 1 },
                closed: { opacity: 0 },
              }}
              transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
            />

            {/* Drawer */}
            <motion.div
              ref={drawerRef}
              className="
                relative z-10 flex h-dvh w-[280px] flex-col gap-6 overflow-y-auto
                bg-[#0f172a] p-6 text-white
                shadow-[8px_0_30px_rgba(0,0,0,0.3)]
              "
              variants={{
                open: { x: 0 },
                closed: { x: "-100%" },
              }}
              transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
            >
              {/* Close */}
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  data-close
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="
                    inline-flex h-9 w-9 items-center justify-center rounded-lg
                    text-white/70 transition
                    hover:bg-white/5 hover:text-white
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50
                  "
                >
                  <X className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </button>
              </div>

              {/* Profile */}
              <motion.div
                className="flex items-center gap-4"
                initial={reduce ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.3, ease: EASE }}
              >
                <div
                  className="
                    relative h-14 w-14 shrink-0 overflow-hidden rounded-full
                    ring-2 ring-blue-500/40
                    shadow-[0_8px_24px_rgba(0,0,0,0.35)]
                  "
                >
                  <Image
                    src={headshots.studio}
                    alt=""
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-base font-semibold leading-tight text-white">
                    {site.personName}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-white/60">
                    Treasury Transformation Specialist
                  </p>
                </div>
              </motion.div>

              {/* Nav links */}
              <nav aria-label="Mobile primary" className="-mx-2">
                <ul className="flex flex-col">
                  {links.map((link, i) => {
                    const Icon = link.icon;
                    const active = pathname === link.href;
                    return (
                      <motion.li
                        key={link.href}
                        initial={
                          reduce
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -10 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.15 + i * 0.04,
                          duration: 0.3,
                          ease: EASE,
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`
                            group flex items-center gap-3 rounded-lg px-3 py-2.5
                            text-sm font-medium transition-colors
                            ${
                              active
                                ? "bg-white/[0.06] text-white"
                                : "text-white/70 hover:bg-white/[0.04] hover:text-white"
                            }
                          `}
                        >
                          <Icon
                            className={`h-[18px] w-[18px] shrink-0 transition-opacity ${
                              active
                                ? "opacity-100"
                                : "opacity-70 group-hover:opacity-100"
                            }`}
                            strokeWidth={1.6}
                            aria-hidden
                          />
                          <span>{link.label}</span>
                          {active && (
                            <span
                              aria-hidden
                              className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-500"
                            />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="flex-1" />

              {/* Divider */}
              <div className="border-t border-white/[0.08]" aria-hidden />

              {/* CTA */}
              <motion.div
                initial={
                  reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.3, ease: EASE }}
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="
                    inline-flex min-h-[2.75rem] w-full items-center justify-center gap-1.5
                    rounded-xl bg-brand-600 px-6 py-3 text-sm font-medium text-white
                    shadow-sm transition duration-200 ease-out
                    hover:-translate-y-px hover:bg-brand-700 hover:shadow-md
                  "
                >
                  Book a call <span aria-hidden>→</span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
