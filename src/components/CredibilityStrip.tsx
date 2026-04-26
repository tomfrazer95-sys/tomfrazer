import { FadeIn } from "./FadeIn";

/* ─────────────────────────────────────────────────────────────────────────
   CredibilityStrip — quietly premium 4-up trust grid.
   Subtle 20px overlap into the hero, clean white cards, no flashy effects.
   Each label uses a bold prefix + muted suffix for hierarchy.
   ───────────────────────────────────────────────────────────────────────── */

type TrustItem = {
  /** Bold prefix (text-gray-900) */
  prefix: string;
  /** Muted suffix (text-gray-600) */
  suffix: string;
  icon: React.ReactNode;
};

const STROKE = 1.5;

const GlobeIcon = (
  <svg
    aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round"
    className="h-6 w-6"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a14 14 0 0 1 0 18" />
    <path d="M12 3a14 14 0 0 0 0 18" />
  </svg>
);

const LayersIcon = (
  <svg
    aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round"
    className="h-6 w-6"
  >
    <path d="M12 3 2 8l10 5 10-5-10-5Z" />
    <path d="M2 13l10 5 10-5" />
    <path d="M2 18l10 5 10-5" />
  </svg>
);

const ActivityIcon = (
  <svg
    aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round"
    className="h-6 w-6"
  >
    <path d="M3 12h3l3-8 4 16 3-8h5" />
  </svg>
);

const ShieldIcon = (
  <svg
    aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round"
    className="h-6 w-6"
  >
    <path d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const items: ReadonlyArray<TrustItem> = [
  { prefix: "10+",         suffix: "Countries Delivered",          icon: GlobeIcon },
  { prefix: "Multi-Bank",  suffix: ", Multi-ERP Environments",     icon: LayersIcon },
  { prefix: "High-Volume", suffix: "Transaction Systems",          icon: ActivityIcon },
  { prefix: "Trusted",     suffix: "by CFOs & Treasury Leaders",   icon: ShieldIcon },
] as const;

export function CredibilityStrip() {
  return (
    <section className="relative -mt-[20px] bg-[#F7F8FA]">
      <FadeIn>
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-2 gap-6 pb-14 pt-10 md:grid-cols-4">
            {items.map((item) => (
              <div
                key={item.prefix + item.suffix}
                className="
                  group flex flex-col items-center justify-center
                  rounded-2xl border border-gray-200 bg-white p-5 text-center
                  shadow-sm transition-all duration-300 hover:-translate-y-1
                "
              >
                <span
                  className="mb-3 text-gray-500 transition group-hover:text-blue-600"
                  aria-hidden
                >
                  {item.icon}
                </span>
                <p className="text-pretty text-sm leading-snug">
                  <span className="font-semibold text-gray-900">
                    {item.prefix}
                  </span>
                  <span className="ml-1 text-gray-600">{item.suffix}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
