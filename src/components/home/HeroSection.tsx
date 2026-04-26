import Link from "next/link";
import { headshots } from "@/lib/images";
import { ScribbleUnderline } from "@/components/scribbles/ScribbleUnderline";

const BG     = "#F7F8FA";
const FG     = "#0A0A0A";
const MUTED  = "#6B7280";
const ACCENT = "#2563EB";
const WATER  = "#E5E7EB";

/* ─────────────────────────────────────────────────────────────────────────
   HeroSection — pixel-accurate replication of the reference layout.
     - Single 12-col grid: 3 / 6 / 3
     - Image dominates centre, bottom-anchored
     - Watermark name behind head
     - Left card floats slightly higher (-translate-y-4)
   Mobile fallback stacks vertically.
   ───────────────────────────────────────────────────────────────────────── */
export function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: BG }}
    >
      {/* ── Background watermark name (z-0, sits in nav→hero gap) ───── */}
      <p
        className="pointer-events-none absolute left-1/2 -top-2 z-0
                   hidden -translate-x-1/2 select-none whitespace-nowrap
                   text-[clamp(6rem,14vw,180px)] font-semibold leading-none
                   tracking-tight text-gray-200 opacity-50 lg:block"
        aria-hidden
      >
        Tom Frazer
      </p>

      {/* ════════════════════════════════════════════════════════════════
          DESKTOP — 12-col grid, exact reference layout
          ════════════════════════════════════════════════════════════════ */}
      <div
        className="
          relative z-10 mx-auto hidden min-h-[80vh] max-w-[1300px]
          grid-cols-12 items-center px-8 pb-10 pt-10

          lg:grid lg:pt-12
        "
      >
        {/* LEFT CARD — col-span-3, slightly raised */}
        <aside className="col-span-3 flex flex-col justify-center">
          <div
            className="-translate-y-4 max-w-[280px] rounded-2xl bg-white/80
                       p-6 shadow-sm backdrop-blur-sm"
          >
            <p
              className="text-[18px] font-semibold leading-snug"
              style={{ color: ACCENT }}
            >
              Available for Treasury Transformation Projects
            </p>
            <p className="mt-3 text-[14px] leading-relaxed" style={{ color: MUTED }}>
              Interim and project-based engagements in treasury transformation
              and Kyriba implementation.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center gap-1.5
                         rounded-full px-5 py-2.5 text-sm font-semibold text-white
                         transition hover:opacity-90 active:scale-[0.98]"
              style={{ backgroundColor: ACCENT }}
            >
              Schedule Free Call <span aria-hidden>→</span>
            </Link>
          </div>
        </aside>

        {/* CENTRE IMAGE — col-span-6, the focal point */}
        <div className="col-span-6 flex h-[70vh] items-end justify-center">
          {/* Soft blue glow */}
          <div
            className="pointer-events-none absolute inset-0
                       bg-[radial-gradient(ellipse_55%_50%_at_50%_60%,rgba(37,99,235,0.07),transparent)]"
            aria-hidden
          />
          <img
            src={headshots.hero}
            alt="Tom Frazer — Treasury Transformation Consultant"
            fetchPriority="high"
            decoding="async"
            className="relative h-full w-auto scale-[1.15] object-contain object-bottom
                       drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)]"
            style={{ mixBlendMode: "screen" }}
          />
        </div>

        {/* RIGHT TEXT — col-span-3, compact */}
        <div className="col-span-3 flex flex-col justify-center">
          <div className="max-w-[320px]">
            <h1
              className="text-balance text-[28px] font-semibold leading-snug"
              style={{ color: FG }}
            >
              Treasury Transformation &amp;{" "}
              <span style={{ color: ACCENT }}>Kyriba Implementation</span>{" "}
              Specialist
            </h1>

            <p
              className="mt-4 text-[15px] leading-relaxed"
              style={{ color: MUTED }}
            >
              Designing and delivering scalable treasury infrastructure for
              complex, multinational organisations.
            </p>

            <p
              className="mt-3 text-[15px] leading-relaxed"
              style={{ color: MUTED }}
            >
              I help organisations transform fragmented operations into
              centralised, standardised, and{" "}
              <span style={{ color: ACCENT }}>data-driven</span> functions.
            </p>

            <div className="mt-6">
              <p
                className="text-4xl font-bold tabular-nums"
                style={{ color: ACCENT }}
              >
                10+
              </p>
              <p className="mt-1.5 text-sm italic" style={{ color: MUTED }}>
                Delivered across 10+ countries
              </p>
              <ScribbleUnderline className="mt-1 w-28 text-[#2563EB]" />
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════
          MOBILE / TABLET — stacked: image → text → card → stat
          ════════════════════════════════════════════════════════════════ */}
      <div className="relative z-10 flex flex-col gap-8 px-6 pb-16 pt-10 lg:hidden">
        {/* IMAGE first, larger and edge-to-edge */}
        <div className="relative -mx-6 flex justify-center">
          <div
            className="pointer-events-none absolute inset-0
                       bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(37,99,235,0.08),transparent)]"
            aria-hidden
          />
          <img
            src={headshots.hero}
            alt="Tom Frazer"
            fetchPriority="high"
            decoding="async"
            className="relative h-auto w-full max-w-[560px] object-contain
                       sm:max-w-[640px]"
            style={{ mixBlendMode: "screen" }}
          />
        </div>

        <div>
          <h1
            className="text-balance text-[28px] font-semibold leading-snug
                       sm:text-[32px]"
            style={{ color: FG }}
          >
            Treasury Transformation &amp;{" "}
            <span style={{ color: ACCENT }}>Kyriba Implementation</span>{" "}
            Specialist
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed" style={{ color: MUTED }}>
            Designing and delivering scalable treasury infrastructure for
            complex, multinational organisations.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed" style={{ color: MUTED }}>
            I help organisations transform fragmented operations into
            centralised, standardised, and data-driven functions.
          </p>
        </div>

        <div
          className="rounded-2xl bg-white/80 p-6 shadow-sm backdrop-blur-sm"
        >
          <p className="text-[18px] font-semibold leading-snug" style={{ color: ACCENT }}>
            Available for Treasury Transformation Projects
          </p>
          <p className="mt-3 text-[14px] leading-relaxed" style={{ color: MUTED }}>
            Interim and project-based engagements in treasury transformation
            and Kyriba implementation.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex items-center justify-center gap-1.5
                       rounded-full px-5 py-2.5 text-sm font-semibold text-white
                       transition hover:opacity-90 active:scale-[0.98]"
            style={{ backgroundColor: ACCENT }}
          >
            Schedule Free Call <span aria-hidden>→</span>
          </Link>
        </div>

        <div>
          <p className="text-4xl font-bold tabular-nums" style={{ color: ACCENT }}>
            10+
          </p>
          <p className="mt-1.5 text-sm italic" style={{ color: MUTED }}>
            Delivered across 10+ countries
          </p>
          <ScribbleUnderline className="mt-1 w-24 text-[#2563EB]" />
        </div>
      </div>
    </section>
  );
}
