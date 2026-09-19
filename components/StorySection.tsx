"use client";

import React from "react";
import StickyScene, { type Scene } from "@/components/motion/StickyScene";

const scenes: Scene[] = [
  {
    kicker: "The work",
    title: "Designed to feel\ninevitable.",
    subtitle: "Interfaces that stay out of the way. Systems that carry their weight.",
  },
  {
    kicker: "Full-stack",
    title: "From the first pixel\nto the last query.",
    subtitle: "Modern web products, built end to end — fast, scalable, and considered.",
  },
  {
    kicker: "Machine learning",
    title: "Intelligence that\nearns its place.",
    subtitle: "Speech, language, and custom models woven into products people actually use.",
  },
  {
    kicker: "The standard",
    title: "Every detail,\nconsidered.",
    subtitle: "Craft, clarity, and precision — the same bar, on every screen.",
  },
];

const StorySection: React.FC = () => {
  return (
    <StickyScene
      scenes={scenes}
      className="w-full bg-[#05070c]"
    />
  );
};

export default StorySection;
