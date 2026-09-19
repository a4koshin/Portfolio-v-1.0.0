"use client";

import React from "react";
import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";

/**
 * Apple-style inertia scrolling. Native scroll is interpolated so the page
 * keeps moving after the wheel stops, which is the core of apple.com's feel.
 */
const SmoothScroll: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: prefersReducedMotion ? 1 : 0.075,
        duration: prefersReducedMotion ? 0 : 1.15,
        smoothWheel: !prefersReducedMotion,
        wheelMultiplier: 0.86,
        touchMultiplier: 1,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;
