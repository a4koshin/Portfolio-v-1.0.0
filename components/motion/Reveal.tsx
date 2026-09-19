"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { durations, easeApple, viewport } from "./config";

type Direction = "up" | "down" | "left" | "right" | "none";

type RevealTag = "div" | "section" | "article" | "span" | "li" | "header";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Side the element travels in from. */
  direction?: Direction;
  /** Travel distance in pixels. */
  distance?: number;
  delay?: number;
  duration?: number;
  /** Adds Apple's soft defocus-to-focus entrance. */
  blur?: boolean;
  /** Scale the element starts at, e.g. 0.96 for a gentle grow-in. */
  scaleFrom?: number;
  /** Fraction of the element that must be visible before it animates. */
  amount?: number;
  once?: boolean;
  as?: RevealTag;
  id?: string;
}

const offsetFor = (direction: Direction, distance: number) => {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    default:
      return {};
  }
};

const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  direction = "up",
  distance = 48,
  delay = 0,
  duration = durations.base,
  blur = true,
  scaleFrom,
  amount = viewport.amount,
  once = viewport.once,
  as = "div",
  id,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const Component = motion[as] as typeof motion.div;

  if (prefersReducedMotion) {
    const Static = as as React.ElementType;
    return (
      <Static className={className} id={id}>
        {children}
      </Static>
    );
  }

  return (
    <Component
      id={id}
      className={className}
      initial={{
        opacity: 0,
        filter: blur ? "blur(10px)" : "blur(0px)",
        scale: scaleFrom ?? 1,
        ...offsetFor(direction, distance),
      }}
      whileInView={{
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once, amount, margin: viewport.margin }}
      transition={{ duration, delay, ease: easeApple }}
    >
      {children}
    </Component>
  );
};

export default Reveal;
