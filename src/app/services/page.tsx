import { FadeIn } from "@/components/FadeIn";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Treasury transformation, Kyriba implementation, bank connectivity, payment factory design, and treasury data & reporting.",
};

const sections: {
  title: string;
  lead: string;
  bullets: string[];
}[] = [
  {
    title: "Treasury Transformation",
    lead: "Helping organisations move from fragmented treasury operations to centralised, controlled, and scalable operating models.",
    bullets: [
      "Operating model design",
      "Process standardisation",
      "Governance and control frameworks",
      "Treasury centralisation strategy",
    ],
  },
  {
    title: "Kyriba Implementation",
    lead: "Full lifecycle implementation of Kyriba Treasury Management System:",
    bullets: [
      "Cash management configuration",
      "Payment workflow design",
      "Forecasting model setup",
      "Reporting and analytics configuration",
      "Integration with ERPs and banking systems",
    ],
  },
  {
    title: "Bank Connectivity & Integration",
    lead: "Design and implementation of secure and scalable bank connectivity solutions:",
    bullets: [
      "SWIFT, EBICS, SFTP, API connectivity",
      "File formats (CAMT, BAI, ISO 20022 standards)",
      "Encryption and authentication (PGP, SSH)",
      "Bank onboarding and technical coordination",
      "Signatory and access model design",
    ],
  },
  {
    title: "Payment Factory Design",
    lead: "Design and implementation of centralised payment infrastructure:",
    bullets: [
      "Multi-ERP payment aggregation",
      "File transformation logic (including Python and regex-based processing where required)",
      "Standardisation of payment flows",
      "Security and compliance controls",
      "Global rollout across multiple jurisdictions",
    ],
  },
  {
    title: "Treasury Data & Reporting",
    lead: "Design of treasury data structures and reporting frameworks:",
    bullets: [
      "Cash categorisation logic",
      "Forecast vs actual variance analysis",
      "Liquidity modelling frameworks",
      "Data standardisation for enterprise reporting",
      "Data structuring for downstream analytics and data lake integration",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="section-inner section-pad">
      <FadeIn>
        <p className="eyebrow">Services</p>
        <h1 className="heading-xl mt-2">Capabilities</h1>
        <p className="text-lead mt-4 max-w-2xl">
          End-to-end treasury transformation, from strategy through technical
          delivery — aligned to how your organisation actually operates.
        </p>
      </FadeIn>

      <div className="mt-20 space-y-20 md:mt-24 md:space-y-24">
        {sections.map((s, i) => (
          <FadeIn key={s.title} delay={i * 0.04}>
            <section aria-labelledby={`service-${i}`} className="max-w-3xl">
              <h2
                id={`service-${i}`}
                className="text-2xl font-semibold tracking-tight text-fg md:text-3xl"
              >
                {s.title}
              </h2>
              <p className="mt-4 text-pretty text-lg leading-[1.75] text-fg-subtle">
                {s.lead}
              </p>
              <ul className="mt-6 list-outside list-disc space-y-2.5 pl-5 text-fg/90 marker:text-gray-200">
                {s.bullets.map((b) => (
                  <li key={b} className="pl-1 text-pretty leading-[1.7]">
                    {b}
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
