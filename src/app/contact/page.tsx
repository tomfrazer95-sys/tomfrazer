import { site } from "@/lib/site";
import { FadeIn } from "@/components/FadeIn";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Discuss treasury transformation and Kyriba implementation engagements.",
};

export default function ContactPage() {
  return (
    <div className="section-inner py-20 md:py-32 lg:py-40">
      <FadeIn>
        <h1 className="heading-xl max-w-2xl">
          Let&apos;s discuss your treasury transformation requirements.
        </h1>
        <p className="text-lead mt-4 max-w-prose">
          I am available for interim and project-based treasury transformation
          and Kyriba implementation engagements.
        </p>
        <a
          href={`mailto:${site.contactEmail}`}
          className="mt-6 inline-block text-base font-medium text-brand-600 transition duration-200 hover:text-brand-700"
        >
          {site.contactEmail}
        </a>
      </FadeIn>
    </div>
  );
}
