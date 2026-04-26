"use client";

import Link from "next/link";
import { EngagementPortrait } from "./EngagementPortrait";

/* ─────────────────────────────────────────────────────────────────────────
   EngagementPanel — outcome-driven CTA section.
   Two-column: confident headline + supporting copy + CTA on the left,
   portrait on the right. Soft white→gray-50 gradient background.
   ───────────────────────────────────────────────────────────────────────── */
export function EngagementPanel() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-28">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-[1.2fr_1fr]">
        {/* LEFT — copy + CTA */}
        <div>
          <h2 className="text-balance text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
            Delivering{" "}
            <span className="text-blue-600">real treasury outcomes</span>
            <br />
            <span className="underline decoration-gray-200 decoration-[3px] underline-offset-[6px]">
              through hands-on design, implementation, and execution
            </span>
          </h2>

          <p className="mt-6 max-w-[520px] text-lg leading-relaxed text-gray-600">
            I work directly with treasury, finance, and technology teams to
            design, build, and stabilise critical infrastructure across
            multi-bank, multi-ERP environments.
          </p>

          <p className="mt-4 text-sm text-gray-500">
            Trusted across multinational, high-volume treasury environments
          </p>

          <div className="mt-8">
            <Link
              href="/contact"
              className="
                inline-flex items-center justify-center gap-1.5
                rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white
                shadow-sm transition hover:bg-blue-700 hover:shadow-md
              "
            >
              Book a consultation <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        {/* RIGHT — portrait */}
        <div className="flex items-center">
          <EngagementPortrait />
        </div>
      </div>
    </section>
  );
}
