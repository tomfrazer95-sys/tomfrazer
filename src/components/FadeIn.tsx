"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { type ReactNode, useRef } from "react";

const defaultVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function FadeIn({ children, className, delay = 0 }: FadeInProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? "visible" : "hidden"}
      animate={isInView || reduce ? "visible" : "hidden"}
      variants={defaultVariants}
      transition={{
        duration: 0.5,
        delay: reduce ? 0 : delay,
        ease: [0.22, 0.03, 0.26, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
