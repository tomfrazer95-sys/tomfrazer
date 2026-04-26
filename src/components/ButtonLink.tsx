"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import { motion } from "framer-motion";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "brand";
  withArrow?: boolean;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  withArrow = false,
  className = "",
}: ButtonLinkProps) {
  const base =
    "inline-flex min-h-11 min-w-[8.5rem] items-center justify-center rounded-xl px-6 py-3 text-sm font-medium transition duration-200 ease-out";
  const styles =
    variant === "brand"
      ? "bg-brand-600 text-white shadow-sm hover:-translate-y-px hover:bg-brand-700 hover:shadow-md"
      : variant === "primary"
        ? "bg-fg text-white shadow-sm hover:-translate-y-px hover:bg-fg/90 hover:shadow-md"
        : "border border-gray-200/90 bg-surface/90 text-fg shadow-sm hover:-translate-y-px hover:border-gray-300 hover:bg-canvas";

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2, ease: [0.22, 0.03, 0.26, 1] }}
      className="inline-block"
    >
      <Link href={href} className={`${base} ${styles} ${className}`.trim()}>
        {children}
        {withArrow ? (
          <span className="ml-1" aria-hidden>
            →
          </span>
        ) : null}
      </Link>
    </motion.div>
  );
}
