"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { durations, easeApple, viewport } from "./config";

type StaggerTag = "div" | "section" | "ul" | "span";

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  /** Gap between each child's start, in seconds. */
  gap?: number;
  delay?: number;
  amount?: number;
  once?: boolean;
  as?: StaggerTag;
  id?: string;
}

/**
 * Parent wrapper that releases its `StaggerItem` children one after another as
 * the group scrolls into view.
 */
export const Stagger: React.FC<StaggerProps> = ({
  children,
  className,
  gap = 0.09,
  delay = 0,
  amount = viewport.amount,
  once = viewport.once,
  as = "div",
  id,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const Component = motion[as] as typeof motion.div;

  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : gap,
        delayChildren: prefersReducedMotion ? 0 : delay,
      },
    },
  };

  return (
    <Component
      id={id}
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: viewport.margin }}
    >
      {children}
    </Component>
  );
};

type ItemTag = "div" | "li" | "span" | "article" | "p";

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
  blur?: boolean;
  as?: ItemTag;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className,
  distance = 36,
  duration = durations.base,
  blur = true,
  as = "div",
}) => {
  const prefersReducedMotion = useReducedMotion();
  const Component = motion[as] as typeof motion.div;

  const variants: Variants = prefersReducedMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: {
          opacity: 0,
          y: distance,
          filter: blur ? "blur(8px)" : "blur(0px)",
        },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration, ease: easeApple },
        },
      };

  return (
    <Component className={className} variants={variants}>
      {children}
    </Component>
  );
};
