"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { MOTION_VARIANTS } from "@/config/theme";
import { cn } from "@/lib/utils";

export interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * AnimatedCard provides subtle motion for card hover/focus effects.
 */
export default function AnimatedCard({ children, className }: AnimatedCardProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <Card className={cn(className)}>{children}</Card>;
  }

  return (
    <motion.div whileHover="hover" variants={MOTION_VARIANTS.hoverCard}>
      <Card className={cn(className)}>{children}</Card>
    </motion.div>
  );
}

