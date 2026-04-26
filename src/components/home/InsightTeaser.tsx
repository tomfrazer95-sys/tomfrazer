import Link from "next/link";
import { ScribbleArrowsIn } from "@/components/scribbles/ScribbleArrowsIn";
import { FadeIn } from "@/components/FadeIn";

export function InsightTeaser() {
  return (
    <section className="section-pad border-t border-gray-100/80 bg-gradient-to-b from-canvas to-[rgba(238,242,255,0.6)]">
      <div className="section-inner text-center">
        <FadeIn>
          <p className="eyebrow">
            <span className="text-fg/15">[</span>{" "}
            <span className="text-fg-subtle">Treasury insight</span>{" "}
            <span className="text-fg/15">]</span>
          </p>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            3 underrated{" "}
            <span className="text-brand-600">liquidity &amp; data truths</span>
          </p>
          <p className="mt-2 text-fg-subtle">Short reads — for CFOs and Heads of Treasury</p>
          <ScribbleArrowsIn className="mx-auto mt-8 text-brand-600/60" />
          <div className="mt-4">
            <Link
              href="/services"
              className="text-sm font-medium text-brand-600 transition duration-200 hover:text-brand-700"
            >
              Explore how I work <span aria-hidden>→</span>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
