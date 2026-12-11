"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

interface HeroMotionItemProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function HeroMotionItem({
  children,
  delay = 0,
  y = 22,
  className,
}: HeroMotionItemProps) {
  return (
    <motion.div
      data-motion-reveal=""
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
