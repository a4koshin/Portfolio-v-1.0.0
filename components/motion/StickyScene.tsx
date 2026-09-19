"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

export type Scene = {
  kicker?: string;
  title: string;
  subtitle?: string;
};

interface StickySceneProps {
  scenes: Scene[];
  className?: string;
  kickerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

interface SceneLayerProps {
  scene: Scene;
  progress: MotionValue<number>;
  index: number;
  total: number;
  kickerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

const SceneLayer: React.FC<SceneLayerProps> = ({
  scene,
  progress,
  index,
  total,
  kickerClassName,
  titleClassName,
  subtitleClassName,
}) => {
  const span = 1 / total;
  const start = index * span;
  const fadeIn = start + span * 0.18;
  const fadeOut = start + span * 0.82;
  const end = (index + 1) * span;

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const opacity = useTransform(
    progress,
    isFirst
      ? [0, fadeOut, end]
      : isLast
        ? [start, fadeIn, 1]
        : [start, fadeIn, fadeOut, end],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0]
  );

  const y = useTransform(
    progress,
    [start, fadeIn, fadeOut, end],
    isFirst ? [0, 0, -18, -36] : [28, 0, 0, -28]
  );

  const filter = useTransform(
    progress,
    isFirst ? [0, fadeOut, end] : [start, fadeIn, fadeOut, end],
    isFirst
      ? ["blur(0px)", "blur(0px)", "blur(10px)"]
      : ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]
  );

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      style={{ opacity, y, filter }}
    >
      {scene.kicker ? (
        <p className={kickerClassName}>{scene.kicker}</p>
      ) : null}
      <h2 className={titleClassName}>
        {scene.title.split("\n").map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>
      {scene.subtitle ? (
        <p className={subtitleClassName}>{scene.subtitle}</p>
      ) : null}
    </motion.div>
  );
};

/**
 * Pinned viewport scene: copy stays locked while scroll progress crossfades
 * each statement — the same pattern apple.com uses on product pages.
 */
const StickyScene: React.FC<StickySceneProps> = ({
  scenes,
  className,
  kickerClassName = "text-sm md:text-base font-semibold tracking-[0.28em] uppercase text-blue-400 mb-6",
  titleClassName = "text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-white leading-[1.05]",
  subtitleClassName = "mt-6 text-base md:text-xl text-white/60 max-w-xl leading-relaxed",
}) => {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });

  const glowScale = useTransform(progress, [0, 1], [0.7, 1.35]);
  const glowOpacity = useTransform(progress, [0, 0.5, 1], [0.28, 0.5, 0.22]);

  if (prefersReducedMotion) {
    return (
      <section className={className}>
        <div className="mx-auto max-w-4xl px-6 py-24 space-y-16 text-center">
          {scenes.map((scene) => (
            <div key={scene.title}>
              {scene.kicker ? (
                <p className={kickerClassName}>{scene.kicker}</p>
              ) : null}
              <h2 className={titleClassName}>
                {scene.title.split("\n").map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              {scene.subtitle ? (
                <p className={subtitleClassName}>{scene.subtitle}</p>
              ) : null}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      className={`relative ${className ?? ""}`}
      style={{ height: `${Math.max(scenes.length, 1) * 100}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden flex items-center justify-center">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[55vmin] w-[55vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#007bff] blur-[120px]"
          style={{ scale: glowScale, opacity: glowOpacity }}
        />

        <div className="relative z-10 w-full h-full">
          {scenes.map((scene, index) => (
            <SceneLayer
              key={scene.title}
              scene={scene}
              progress={progress}
              index={index}
              total={scenes.length}
              kickerClassName={kickerClassName}
              titleClassName={titleClassName}
              subtitleClassName={subtitleClassName}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StickyScene;
