"use client";
import React from "react";
import { motion } from "framer-motion";

export const VIEWPORT_ONCE = { once: true, amount: 0.15 };

export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0.05) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const fadeUpItem = (distance = 24, duration = 0.6) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, ease: EASE_SMOOTH },
  },
});

/**
 * Reusable scroll-triggered reveal wrapper for cohesive section animations.
 */
export function RevealBox({
  children,
  className = "",
  delay = 0,
  y = 24,
  duration = 0.6,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_SMOOTH }}
      className={className}
      suppressHydrationWarning={true}
    >
      {children}
    </motion.div>
  );
}
