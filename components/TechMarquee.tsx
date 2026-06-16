"use client";

import React from "react";
import { techStack } from "@/constant/techStacks";

const MarqueeItems: React.FC<{ prefix: string }> = ({ prefix }) => (
  <>
    {techStack.map((tech) => {
      const Icon = tech.icon;
      return (
        <div
          key={`${prefix}-${tech.id}`}
          className="flex shrink-0 items-center gap-2.5"
        >
          <Icon className="w-5 h-5 text-[#007bff]" />
          <span className="text-sm md:text-base font-medium text-gray-400 whitespace-nowrap">
            {tech.name}
          </span>
        </div>
      );
    })}
  </>
);

const TechMarquee: React.FC = () => {
  return (
    <section className="mb-32 w-full overflow-hidden">
      <div className="marquee-track flex w-max items-center gap-10 md:gap-14">
        <div className="flex shrink-0 items-center gap-10 md:gap-14 pr-10 md:pr-14">
          <MarqueeItems prefix="a" />
        </div>
        <div
          className="flex shrink-0 items-center gap-10 md:gap-14 pr-10 md:pr-14"
          aria-hidden="true"
        >
          <MarqueeItems prefix="b" />
        </div>
      </div>
    </section>
  );
};

export default TechMarquee;
