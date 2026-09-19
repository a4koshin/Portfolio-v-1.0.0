"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface ScrollTextProps {
  children: string;
  className?: string;
  /** Dimmed opacity a word sits at before the scroll position reaches it. */
  from?: number;
}

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  from: number;
}

const Word: React.FC<WordProps> = ({ word, progress, range, from }) => {
  const opacity = useTransform(progress, range, [from, 1]);
  const blur = useTransform(progress, range, ["blur(6px)", "blur(0px)"]);
  const y = useTransform(progress, range, [8, 0]);

  return (
    <span className="inline-block whitespace-nowrap">
      <motion.span
        className="inline-block"
        style={{ opacity, filter: blur, y }}
      >
        {word}
      </motion.span>
      <span className="inline-block">&nbsp;</span>
    </span>
  );
};

/**
 * Apple's headline treatment: words brighten and sharpen one by one, driven by
 * how far the paragraph has travelled up the viewport.
 */
const ScrollText: React.FC<ScrollTextProps> = ({
  children,
  className,
  from = 0.18,
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.35"],
  });

  const words = children.split(" ");

  if (prefersReducedMotion) {
    return <p className={className}>{children}</p>;
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = start + 1 / words.length;

        return (
          <Word
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            from={from}
          />
        );
      })}
    </p>
  );
};

export default ScrollText;
