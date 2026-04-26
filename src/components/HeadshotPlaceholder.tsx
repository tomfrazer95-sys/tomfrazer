"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { headshots } from "@/lib/images";
import { site } from "@/lib/site";

type HeadshotPlaceholderProps = {
  className?: string;
  priority?: boolean;
  /** Large centre column in the 3-col reference hero */
  layout?: "inline" | "hero-banner";
};

const layoutClasses: Record<NonNullable<HeadshotPlaceholderProps["layout"]>, string> = {
  inline:
    "h-[min(52vh,24rem)] w-full max-w-[15rem] sm:h-[24rem] sm:max-w-[17.5rem]",
  "hero-banner":
    "h-[min(44vh,20rem)] w-full max-w-[15.5rem] sm:h-[26rem] sm:max-w-[19rem] lg:h-[min(32rem,78vh)] lg:max-w-[20.5rem] lg:min-h-[18rem]",
};

/**
 * Professional portrait for the home hero. Uses {@link headshots.hero}.
 */
export function HeadshotPlaceholder({
  className = "",
  priority = true,
  layout = "inline",
}: HeadshotPlaceholderProps) {
  const reduce = useReducedMotion();

  return (
    <div className={`relative ${layoutClasses[layout]} ${className}`}>
      <div className="absolute -inset-3 rounded-[1.75rem] bg-brand-600/10 blur-3xl" />
      <motion.div
        initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 0.03, 0.26, 1] }}
        className="relative h-full w-full overflow-hidden rounded-2xl border border-gray-100/80 bg-surface shadow-[0_4px_24px_-4px_rgba(15,23,42,0.08),0_1px_0_rgba(255,255,255,0.6)_inset]"
      >
        <Image
          src={headshots.hero}
          alt={`${site.personName} presenting`}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 70vw, 22rem"
          className="object-cover object-center"
        />
      </motion.div>
    </div>
  );
}
