"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { site } from "@/lib/site";
import { CredibilityStrip } from "@/components/CredibilityStrip";
import { HeadshotPlaceholder } from "@/components/HeadshotPlaceholder";
import { ScribbleUnderline } from "@/components/scribbles/ScribbleUnderline";

const watermark = site.personName.toUpperCase();

export function HomeHero() {
  const reduce = useReducedMotion();
  const ease = [0.22, 0.03, 0.26, 1] as const;

  return (
    <section className="relative overflow-hidden border-b border-gray-100/90 bg-gradient-to-b from-white via-canvas/40 to-canvas/80">
      {/* Massive name — sits behind the figure like the reference */}
      <div
        className="pointer-events-none select-none absolute inset-x-0 top-0 z-0 flex justify-center overflow-hidden pt-2 text-center text-fg/10"
        aria-hidden
      >
        <span
          className="w-full max-w-[100vw] whitespace-nowrap font-bold leading-[0.88] tracking-tight"
          style={{ fontSize: "clamp(2.25rem, 11vw, 7.5rem)" }}
        >
          {watermark}
        </span>
      </div>
      <div className="section-inner relative z-10 pt-3 pb-16 md:pb-20 lg:pb-24 lg:pt-4">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:items-center lg:gap-4 xl:gap-8">
          {/* Left: floating CTA card (reference) */}
          <motion.aside
            className="order-3 w-full max-w-md mx-auto lg:order-1 lg:col-span-3 lg:mx-0"
            initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.55, ease }}
          >
            <div className="rounded-2xl border border-gray-100/80 bg-white/90 p-6 shadow-[0_4px_32px_-8px_rgba(15,23,42,0.1),0_1px_0_rgba(255,255,255,0.8)_inset] backdrop-blur-sm sm:p-6">
              <h2 className="text-lg font-semibold leading-snug text-brand-600 sm:text-[1.05rem]">
                Let&apos;s unlock your treasury potential
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-fg-subtle">
                Centralised, data-driven operations — with{" "}
                <span className="font-medium text-brand-600">Kyriba</span> and
                enterprise architecture designed for your scale.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md active:translate-y-0"
              >
                Book a call <span className="ml-1" aria-hidden>→</span>
              </Link>
            </div>
          </motion.aside>

          {/* Center: portrait + soft glow (reference) */}
          <div className="relative order-2 flex min-h-0 justify-center lg:order-2 lg:col-span-5">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[min(30rem,85vw)] w-[min(30rem,90vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle_at_50%_40%,rgba(37,99,235,0.16),rgba(99,102,241,0.04)_45%,transparent_68%)]"
              aria-hidden
            />
            <div className="relative z-10">
              <HeadshotPlaceholder layout="hero-banner" priority />
            </div>
          </div>

          {/* Right: value proposition + stat (reference) */}
          <motion.div
            className="order-1 max-w-xl lg:order-3 lg:col-span-4 lg:max-w-none"
            initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <h1 className="text-balance font-bold tracking-tight text-fg text-3xl sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              Enterprise treasury —{" "}
              <span className="text-brand-600">ready to transform</span>
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-lg font-normal leading-[1.7] text-fg-subtle sm:text-xl">
              I help global finance teams build{" "}
              <span className="font-medium text-fg">sharper</span>, more{" "}
              <span className="text-brand-600">data-driven</span> treasury
              infrastructure — from payment factories to{" "}
              <span className="text-brand-600">clean, reusable data</span> across
              banks and ERPs.
            </p>
            <div className="relative mt-6 inline-block">
              <p className="text-4xl font-bold tabular-nums text-brand-600 sm:text-5xl">
                10+
              </p>
              <ScribbleUnderline className="mt-0.5 w-24 text-brand-600 sm:w-32" />
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-fg-subtle">
                Countries and entities delivered across for enterprise treasury
                programmes
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 border-t border-gray-100/90 pt-10 md:mt-24 md:pt-12">
          <CredibilityStrip />
        </div>
      </div>
    </section>
  );
}
