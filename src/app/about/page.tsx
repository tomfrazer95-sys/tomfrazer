import { FadeIn } from "@/components/FadeIn";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Treasury transformation consultant specialising in Kyriba implementation and enterprise treasury architecture.",
};

export default function AboutPage() {
  return (
    <div className="section-inner section-pad">
      <FadeIn>
        <p className="eyebrow">About</p>
        <h1 className="heading-xl mt-2">Profile</h1>
      </FadeIn>

      <div className="mt-14 max-w-prose space-y-7 text-body">
        <FadeIn delay={0.05}>
          <p>
            I am a treasury transformation consultant specialising in the
            design and implementation of Kyriba Treasury Management System.
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p>
            I work with multinational organisations to modernise treasury
            operations through system implementation, process redesign, and data
            architecture.
          </p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p>
            I operate across both strategic and technical layers of treasury
            transformation, working directly with CFOs, Heads of Treasury, and
            IT leadership teams.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p>
            My work focuses on building scalable, secure, and data-driven
            treasury environments that improve visibility, control, and
            efficiency.
          </p>
        </FadeIn>
      </div>

      <FadeIn
        delay={0.25}
        className="mt-16 rounded-2xl border border-gray-100/80 bg-canvas/80 p-8 shadow-sm md:p-10"
      >
        <h2 className="eyebrow">Philosophy</h2>
        <p className="mt-4 max-w-prose text-pretty text-xl font-medium leading-[1.6] text-fg">
          Treasury should be a structured, automated, and insight-driven
          function — not a manual or fragmented operational burden.
        </p>
      </FadeIn>
    </div>
  );
}
