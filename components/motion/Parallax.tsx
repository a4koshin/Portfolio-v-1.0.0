"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  /**
   * Pixels the layer drifts across the full scroll pass. Positive values move
   * the layer slower than the page, negative values move it faster.
   */
  distance?: number;
  /** Scale applied at the end of the scroll pass. */
  scaleTo?: number;
  /** Opacity applied at the end of the scroll pass. */
  fadeTo?: number;
}

/**
 * Scroll-linked layer: position, scale and opacity track scroll progress
 * directly instead of playing on a timer, which is what gives Apple's pages
 * their "the page is attached to your finger" feel.
 */
const Parallax: React.FC<ParallaxProps> = ({
  children,
  className,
  distance = 60,
  scaleTo,
  fadeTo,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const y = useTransform(smooth, [0, 1], [distance, -distance]);
  const scale = useTransform(smooth, [0, 1], [1, scaleTo ?? 1]);
  const opacity = useTransform(smooth, [0, 0.75, 1], [1, 1, fadeTo ?? 1]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} className={className} style={{ y, scale, opacity }}>
      {children}
    </motion.div>
  );
};

export default Parallax;
