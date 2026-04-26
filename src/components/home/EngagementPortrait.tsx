"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { headshots } from "@/lib/images";
import { site } from "@/lib/site";

export function EngagementPortrait() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="relative w-full"
      initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: [0.22, 0.03, 0.26, 1] }}
    >
      {/* Soft blue gradient halo behind the portrait */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute -inset-4 rounded-3xl
          bg-gradient-to-br from-blue-50 to-transparent opacity-60 blur-xl
        "
      />

      <div
        className="
          relative mx-auto max-w-sm overflow-hidden rounded-2xl
          border border-gray-200 bg-white
          shadow-[0_25px_60px_rgba(0,0,0,0.12)]
          md:max-w-none
        "
      >
        <div className="relative aspect-[4/5] w-full sm:aspect-[3/4]">
          <Image
            src={headshots.studio}
            alt={`${site.personName} — professional portrait`}
            fill
            sizes="(max-width: 768px) 100vw, 28rem"
            className="object-cover object-top"
          />
        </div>
      </div>
    </motion.div>
  );
}
