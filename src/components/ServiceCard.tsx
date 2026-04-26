"use client";

import { motion } from "framer-motion";

type ServiceCardProps = {
  title: string;
  /** Bold outcome statement — what the engagement delivers */
  outcome: string;
  /** Supporting description — how it's executed */
  description: string;
  index: number;
};

export function ServiceCard({
  title,
  outcome,
  description,
  index,
}: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        delay: index * 0.05,
        duration: 0.5,
        ease: [0.22, 0.03, 0.26, 1],
      }}
      className="
        group relative flex flex-col rounded-2xl border border-gray-200
        bg-white p-6 transition-all duration-300
        hover:-translate-y-1 hover:border-gray-300
        hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]
        md:p-8
      "
    >
      {/* Subtle gradient surface */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute inset-0 rounded-2xl opacity-60
          bg-gradient-to-br from-white via-white to-gray-50
        "
      />

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col">
        {/* Accent anchor */}
        <div
          aria-hidden
          className="mb-5 h-[2px] w-10 rounded-full bg-gradient-to-r from-blue-600 to-blue-400"
        />

        {/* Title */}
        <h3 className="mb-3 text-xl font-semibold text-gray-900">{title}</h3>

        {/* Outcome statement */}
        <p className="mb-2 text-pretty font-medium leading-snug text-gray-900">
          {outcome}
        </p>

        {/* Supporting description */}
        <p className="text-pretty text-sm leading-relaxed text-gray-600">
          {description}
        </p>
      </div>

      {/* Directional cue */}
      <span
        aria-hidden
        className="
          pointer-events-none absolute bottom-4 right-5 z-10 text-base text-gray-300
          transition-all duration-300
          group-hover:translate-x-0.5 group-hover:text-blue-500
        "
      >
        →
      </span>
    </motion.article>
  );
}
