"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
};

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  hover = true,
}: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 0.72, 0.22, 1] }}
      whileHover={hover ? { y: -4, transition: { duration: 0.22 } } : undefined}
    >
      {children}
    </motion.div>
  );
}
