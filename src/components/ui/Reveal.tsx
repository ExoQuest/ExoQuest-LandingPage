"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds. Use small steps (0.1) to stagger siblings. */
  delay?: number;
  /** Distance in px the element travels while fading. */
  y?: number;
  id?: string;
}

/**
 * Fades and slides content in as it enters the viewport and back out when it
 * leaves (also when scrolling back up). Only opacity + transform are animated.
 */
export function Reveal({ children, className, delay = 0, y = 24, id }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
