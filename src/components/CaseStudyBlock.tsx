import { FadeIn } from "./FadeIn";

type CaseStudyBlockProps = {
  title: string;
  intro: string;
  details?: ReadonlyArray<{ label: string; items: readonly string[] }>;
  outcome: string;
};

export function CaseStudyBlock({ title, intro, details, outcome }: CaseStudyBlockProps) {
  return (
    <FadeIn>
      <article className="border-b border-gray-100/80 py-14 last:border-b-0 last:pb-0 md:py-20">
        <h2 className="text-2xl font-semibold tracking-tight text-fg md:text-3xl">
          {title}
        </h2>
        <p className="mt-4 max-w-prose text-pretty text-lg leading-[1.75] text-fg-subtle">
          {intro}
        </p>
        {details?.map((block) => (
          <div key={block.label} className="mt-8 md:mt-10">
            <h3 className="eyebrow">{block.label}</h3>
            <ul className="mt-3 list-outside list-disc space-y-2.5 pl-5 text-fg/90 marker:text-brand-600/30">
              {block.items.map((item) => (
                <li key={item} className="pl-1 text-pretty leading-[1.7]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="mt-8 rounded-2xl border border-gray-100/90 bg-surface p-6 shadow-sm md:mt-10 md:p-8">
          <p className="eyebrow">Outcome</p>
          <p className="mt-2 max-w-prose text-pretty text-base leading-[1.75] text-fg/90">
            {outcome}
          </p>
        </div>
      </article>
    </FadeIn>
  );
}
