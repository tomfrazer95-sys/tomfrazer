import Link from "next/link";
import {
  Activity,
  BarChart3,
  Brain,
  CheckCircle,
  CheckSquare,
  Database,
  FileText,
  Layers,
  Link as LinkIcon,
  Lock,
  Repeat,
  Scale,
  Send,
  Shield,
  ShieldCheck,
  TrendingUp,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { ServiceCard } from "@/components/ServiceCard";
import { HeroSection } from "@/components/home/HeroSection";
import { CredibilityStrip } from "@/components/CredibilityStrip";
import { EngagementPanel } from "@/components/home/EngagementPanel";
import { InsightTeaser } from "@/components/home/InsightTeaser";

const services = [
  {
    title: "Treasury Transformation",
    outcome:
      "Transform fragmented treasury into a centralised, controlled, and scalable function.",
    description:
      "Design and redesign of operating models, governance frameworks, and global cash structures to improve visibility, control, and decision-making.",
  },
  {
    title: "Kyriba Implementation",
    outcome:
      "Deliver a fully integrated Kyriba platform that drives visibility, automation, and control.",
    description:
      "End-to-end implementation across cash, payments, forecasting, and reporting, aligned to best-practice architecture and long-term scalability.",
  },
  {
    title: "Payment Factory Design",
    outcome:
      "Centralise and standardise payment flows across complex, multi-ERP environments.",
    description:
      "Design and rollout of payment factories, including file transformation, workflow control, and secure bank connectivity.",
  },
  {
    title: "Bank Connectivity & Integration",
    outcome:
      "Establish secure, scalable connectivity across banks, systems, and geographies.",
    description:
      "Implementation of SWIFT, EBICS, APIs, and host-to-host integrations with strong governance, encryption, and operational resilience.",
  },
] as const;

type OutcomePoint = { icon: LucideIcon; text: string };
type Outcome = {
  title: string;
  description: string;
  points: ReadonlyArray<OutcomePoint>;
  proof: string;
};

const outcomes: ReadonlyArray<Outcome> = [
  {
    title: "Global Cash Visibility",
    description:
      "Gain real-time visibility across all bank accounts, entities, and regions.",
    points: [
      { icon: Database,  text: "Integrated bank data across multiple institutions" },
      { icon: Layers,    text: "Standardised categorisation and reporting" },
      { icon: BarChart3, text: "Daily positioning and variance analysis" },
    ],
    proof: "Delivered across 10+ countries",
  },
  {
    title: "Forecast Accuracy & Control",
    description:
      "Improve forecast reliability through structured data and reconciliation processes.",
    points: [
      { icon: TrendingUp, text: "Snapshot-based variance tracking" },
      { icon: Activity,   text: "Regional and entity-level analysis" },
      { icon: Repeat,     text: "Continuous forecast refinement" },
    ],
    proof: "Used in multinational treasury environments",
  },
  {
    title: "Centralised Payment Infrastructure",
    description:
      "Unify payment processes across systems and geographies into a controlled framework.",
    points: [
      { icon: Send,        text: "Payment factory design and rollout" },
      { icon: ShieldCheck, text: "Secure workflows and approvals" },
      { icon: FileText,    text: "Standardised file formats and validation" },
    ],
    proof: "Handling high-volume transaction systems",
  },
  {
    title: "Scalable Bank Connectivity",
    description:
      "Establish reliable, secure connections across all banking partners.",
    points: [
      { icon: LinkIcon, text: "SWIFT, EBICS, API, and SFTP integrations" },
      { icon: Lock,     text: "Encryption and authentication best practices" },
      { icon: Wifi,     text: "Resilient and monitored connectivity" },
    ],
    proof: "Integrated across multi-bank environments",
  },
  {
    title: "Data Standardisation & Readiness",
    description:
      "Create clean, structured data that supports automation and advanced analytics.",
    points: [
      { icon: Database,    text: "Transaction categorisation frameworks" },
      { icon: CheckCircle, text: "Data consistency across systems" },
      { icon: Brain,       text: "Ready for data lakes and AI use cases" },
    ],
    proof: "Aligned to evolving ISO and analytics standards",
  },
  {
    title: "Treasury Governance & Control",
    description:
      "Strengthen controls, compliance, and operational resilience.",
    points: [
      { icon: Shield,      text: "Access control and approval workflows" },
      { icon: CheckSquare, text: "Audit-ready processes" },
      { icon: Scale,       text: "Regulatory alignment" },
    ],
    proof: "Audit-ready in regulated treasury environments",
  },
];

const differentiators = [
  "I design systems that are actually used in daily operations, not just theoretical models",
  "I focus heavily on data structure, ensuring treasury data is clean, consistent, and reusable",
  "I build with future standards in mind (e.g. evolving ISO formats such as pain.001 versions)",
  "I ensure treasury data can be leveraged beyond operations, including analytics and AI-driven environments",
  "I eliminate repetitive, manual processes through automation and system design rather than workarounds",
] as const;

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <CredibilityStrip />

      <section className="section-pad border-t border-gray-100/80 bg-surface">
        <div className="section-inner">
          <FadeIn>
            <div className="max-w-[720px]">
              <p className="mb-3 text-sm font-medium text-blue-600">
                What I Do
              </p>
              <h2 className="mb-6 text-4xl font-semibold leading-tight text-gray-900">
                Designing and delivering modern treasury infrastructure
              </h2>
              <div className="relative pl-6">
                <span
                  aria-hidden
                  className="absolute left-0 top-1 h-10 w-[2px] rounded-full bg-blue-600"
                />
                <p className="mb-4 leading-relaxed text-gray-600">
                  I support organisations in designing and implementing
                  treasury operating models that improve control, visibility,
                  and efficiency across global finance functions.
                </p>
                <p className="leading-relaxed text-gray-600">
                  My work spans both strategic design and hands-on technical
                  execution.
                </p>
              </div>
            </div>
          </FadeIn>
          <div className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-2">
            {services.map((s, i) => (
              <ServiceCard
                key={s.title}
                title={s.title}
                outcome={s.outcome}
                description={s.description}
                index={i}
              />
            ))}
          </div>
          <p className="mt-10 text-sm leading-relaxed text-fg-subtle md:mt-12">
            Operating in complex environments with multiple ERPs, banking
            partners, and high-volume transaction systems — see{" "}
            <Link
              href="/services"
              className="font-medium text-fg/90 underline decoration-gray-300/90 underline-offset-4 transition-colors hover:text-brand-600"
            >
              services
            </Link>{" "}
            for full detail.
          </p>
        </div>
      </section>

      <EngagementPanel />

      <InsightTeaser />

      <section className="bg-[#F7F8FA] py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <FadeIn>
            <h2 className="mb-3 text-3xl font-semibold text-gray-900 md:text-4xl">
              Outcomes I Deliver
            </h2>
            <p className="mb-12 max-w-[600px] leading-relaxed text-gray-600">
              Designed and implemented across complex, multinational treasury
              environments.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((o, i) => (
              <FadeIn key={o.title} delay={i * 0.05}>
                <article
                  className="
                    group relative flex h-full flex-col rounded-2xl border
                    border-gray-200 bg-white p-6 transition-all duration-300
                    hover:-translate-y-1 hover:border-gray-300
                    hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]
                  "
                >
                  {/* Subtle gradient surface */}
                  <div
                    aria-hidden
                    className="
                      pointer-events-none absolute inset-0 rounded-2xl
                      bg-gradient-to-br from-white via-white to-gray-50 opacity-60
                    "
                  />

                  <div className="relative z-10 flex flex-1 flex-col">
                    {/* Accent line */}
                    <div
                      aria-hidden
                      className="mb-5 h-[2px] w-10 rounded-full bg-gradient-to-r from-blue-600 to-blue-400"
                    />

                    {/* Title */}
                    <h3 className="mb-2 text-lg font-semibold text-gray-900">
                      {o.title}
                    </h3>

                    {/* Description */}
                    <p className="mb-4 text-sm leading-relaxed text-gray-600">
                      {o.description}
                    </p>

                    {/* Bulleted points with icons */}
                    <ul className="space-y-2">
                      {o.points.map(({ icon: Icon, text }) => (
                        <li key={text} className="flex items-start gap-2">
                          <Icon
                            className="mt-[2px] h-4 w-4 flex-shrink-0 text-blue-500 opacity-80 transition group-hover:text-blue-600"
                            aria-hidden
                          />
                          <span className="text-sm leading-snug text-gray-600 transition group-hover:translate-x-[2px]">
                            {text}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Proof line */}
                    <p className="mt-6 text-xs text-gray-400">{o.proof}</p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[1.3fr_0.7fr]">
            {/* LEFT — heading, principles, CTAs */}
            <div>
              <FadeIn>
                <h2 className="mb-6 text-3xl font-semibold text-gray-900 md:text-4xl">
                  Differentiation
                </h2>
                <p className="mb-12 max-w-[700px] leading-relaxed text-gray-600">
                  I combine deep technical implementation capability with
                  forward-looking treasury architecture design.
                </p>
              </FadeIn>

              {/* Numbered principles list with subtle vertical spine */}
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute bottom-0 left-6 top-0 w-px bg-gray-200"
                />

                <ol className="space-y-12 pl-12">
                  {differentiators.map((d, i) => (
                    <li key={d} className="group">
                      <FadeIn delay={i * 0.05}>
                        <div className="flex items-start gap-6 transition-all duration-300 group-hover:translate-x-1">
                          <div
                            className="
                              -ml-12 w-12 shrink-0 text-5xl font-semibold leading-none
                              text-gray-200 transition-colors duration-300
                              group-hover:text-blue-500
                            "
                            aria-hidden
                          >
                            {String(i + 1).padStart(2, "0")}
                          </div>
                          <div className="max-w-[700px]">
                            <p className="text-lg font-medium leading-relaxed text-gray-900">
                              {d}
                            </p>
                          </div>
                        </div>
                      </FadeIn>
                    </li>
                  ))}
                </ol>
              </div>

              {/* CTAs */}
              <div className="mt-12 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="
                    inline-flex items-center justify-center gap-1.5
                    rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white
                    transition hover:bg-blue-700
                  "
                >
                  Get in touch <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/experience"
                  className="
                    inline-flex items-center justify-center
                    rounded-xl border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700
                    transition hover:bg-gray-50
                  "
                >
                  View case studies
                </Link>
              </div>
            </div>

            {/* RIGHT — supporting "How I Work" panel */}
            <FadeIn delay={0.1}>
              <aside
                className="
                  rounded-2xl border border-gray-200 bg-gray-50 p-6
                  lg:sticky lg:top-24
                "
              >
                <div
                  aria-hidden
                  className="mb-4 h-[2px] w-8 rounded-full bg-blue-600"
                />
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  How I Work
                </h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  {[
                    "Hands-on implementation, not just advisory",
                    "Built for complex, multi-entity environments",
                    "Data-first design with long-term scalability",
                    "Focus on real operational outcomes",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
