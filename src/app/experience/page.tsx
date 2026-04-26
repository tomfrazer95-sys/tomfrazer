import { CaseStudyBlock } from "@/components/CaseStudyBlock";
import { FadeIn } from "@/components/FadeIn";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Case studies: global payment factory rollout, greenfield treasury architecture, and treasury data & forecasting transformation.",
};

const cases = [
  {
    title: "Case Study 1 — Global Payment Factory Rollout",
    intro:
      "Delivered a large-scale payment factory implementation across multiple regions including Europe and North America, integrating diverse banking partners and ERP systems into a single centralised payment architecture.",
    details: [
      {
        label: "Scope",
        items: [
          "10+ countries",
          "Thousands of bank accounts",
          "Multiple banking partners",
          "6 ERP and external payment systems",
          "Cash pooling and in-house banking structures",
        ],
      },
    ],
    outcome:
      "Centralised payment governance, improved operational control, and standardised global payment processes across all entities.",
  },
  {
    title: "Case Study 2 — Greenfield Treasury Architecture",
    intro:
      "Designed and implemented a full treasury operating model from scratch for a complex multi-system organisation.",
    details: [
      {
        label: "Delivered",
        items: [
          "Payment factory design and rollout",
          "Netting and intercompany settlement structures",
          "Intercompany loan frameworks",
          "Credit line management configuration",
          "Bank connectivity architecture",
        ],
      },
    ],
    outcome:
      "Established a fully functioning, scalable treasury infrastructure aligned with industry best practices.",
  },
  {
    title: "Case Study 3 — Treasury Data & Forecasting Transformation",
    intro:
      "Redesigned treasury data structures and reporting frameworks across high-volume, multi-bank environments.",
    details: [
      {
        label: "Focus areas",
        items: [
          "Cash categorisation rules and logic",
          "Forecast vs actual reconciliation frameworks",
          "Snapshot-based variance analysis (daily, weekly, monthly, quarterly)",
          "Data standardisation across systems",
        ],
      },
    ],
    outcome:
      "Improved forecast accuracy, enhanced reporting clarity, and enabled downstream integration into enterprise data platforms.",
  },
] as const;

export default function ExperiencePage() {
  return (
    <div className="section-inner section-pad">
      <FadeIn>
        <p className="eyebrow">Experience</p>
        <h1 className="heading-xl mt-2">Case studies</h1>
        <p className="text-lead mt-4 max-w-2xl">
          Selected engagements in multinational environments — working directly
          with CFOs, Heads of Treasury, and IT leadership.
        </p>
      </FadeIn>

      <div className="mt-12 max-w-3xl">
        {cases.map((c) => (
          <CaseStudyBlock
            key={c.title}
            title={c.title}
            intro={c.intro}
            details={c.details}
            outcome={c.outcome}
          />
        ))}
      </div>
    </div>
  );
}
