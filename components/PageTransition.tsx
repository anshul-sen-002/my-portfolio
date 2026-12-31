"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.38, ease: [0.22, 0.72, 0.22, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
