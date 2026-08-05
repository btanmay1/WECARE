"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { MOTION_VARIANTS } from "@/config/theme";

interface FadeInSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * FadeInSection component that animates its children on scroll.
 * Uses centralized motion variants to maintain consistency.
 */
export default function FadeInSection({
  children,
  className,
  delay = 0,
}: FadeInSectionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        hidden: MOTION_VARIANTS.slideUp.hidden,
        visible: {
          ...MOTION_VARIANTS.slideUp.visible,
          transition: {
            ...MOTION_VARIANTS.slideUp.visible.transition,
            delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
