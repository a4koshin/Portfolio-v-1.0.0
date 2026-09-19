"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { projectStack } from "@/constant/techStacks";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

const featuredIds = [8, 4, 3, 0, 2];

const featured = featuredIds
  .map((id) => projectStack.find((project) => project.id === id))
  .filter((project): project is NonNullable<typeof project> => Boolean(project));

const SelectedWork: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const travel = useMotionValue(0);
  const x = useMotionValue(0);
  const bar = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let frame = 0;
    const update = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (section && track && viewport) {
        const cards = Array.from(track.children) as HTMLElement[];
        const styles = getComputedStyle(track);
        const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
        const pad =
          Number.parseFloat(styles.paddingLeft) +
          Number.parseFloat(styles.paddingRight);
        const contentWidth =
          cards.reduce((sum, card) => sum + card.offsetWidth, 0) +
          gap * Math.max(0, cards.length - 1) +
          pad;
        const distance = Math.max(0, contentWidth - viewport.clientWidth);
        travel.set(distance);

        const total = section.offsetHeight - window.innerHeight;
        const next =
          total > 0
            ? Math.min(
                1,
                Math.max(0, -section.getBoundingClientRect().top / total)
              )
            : 0;
        x.set(-next * distance);
        bar.set(next);
      }
      frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [bar, prefersReducedMotion, travel, x]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#f5f5f7]"
      style={{
        height: prefersReducedMotion ? undefined : "280vh",
      }}
    >
      <div
        className={`flex flex-col justify-center ${
          prefersReducedMotion
            ? "relative py-24"
            : "sticky top-0 h-svh overflow-hidden"
        }`}
      >
        <div className="mx-auto w-full max-w-7xl px-4 md:px-8 mb-8 md:mb-12">
          <p className="text-[#007bff] tracking-[0.3em] text-xs font-semibold mb-3">
            Selected work
          </p>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-gray-900">
              A closer look.
            </h2>
            {!prefersReducedMotion && (
              <div className="hidden sm:block w-32 h-0.5 bg-gray-200 rounded-full overflow-hidden mb-2">
                <motion.div
                  className="h-full bg-[#007bff] origin-left"
                  style={{ scaleX: bar }}
                />
              </div>
            )}
          </div>
        </div>

        <div
          ref={viewportRef}
          className={
            prefersReducedMotion
              ? "mx-auto max-w-7xl px-4 md:px-8 overflow-x-auto"
              : "overflow-hidden"
          }
        >
          <motion.div
            ref={trackRef}
            className="flex gap-6 md:gap-8 px-4 md:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+1rem))] lg:pr-[max(2rem,calc((100vw-80rem)/2+1rem))]"
            style={prefersReducedMotion ? undefined : { x }}
          >
            {featured.map((project) => (
              <article
                key={`${project.id}-${project.name}`}
                className="shrink-0 w-[85vw] sm:w-[70vw] md:w-[min(560px,48vw)]"
              >
                <Link
                  href={project.link === "#" ? "/projects" : project.link}
                  target={project.link === "#" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="relative aspect-16/10 rounded-[28px] overflow-hidden bg-white shadow-[0_20px_60px_-24px_rgba(0,0,0,0.25)]">
                    <Image
                      src={project.img}
                      alt={project.name}
                      fill
                      className="object-cover object-top transition-transform duration-700 ease-apple group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 85vw, 48vw"
                    />
                  </div>
                  <div className="pt-5 px-1 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold text-gray-900">
                        {project.name}
                      </h3>
                      <p className="mt-2 text-sm md:text-base text-gray-500 leading-relaxed line-clamp-2 max-w-md">
                        {project.description}
                      </p>
                    </div>
                    <span className="mt-1 shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#007bff] border border-gray-200/80 group-hover:bg-[#007bff] group-hover:text-white transition-colors duration-500">
                      <HiOutlineArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
