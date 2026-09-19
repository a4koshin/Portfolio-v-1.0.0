"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Parallax,
  Reveal,
  ScrollText,
  Stagger,
  StaggerItem,
} from "@/components/motion";

const highlights = [
  {
    label: "Focus",
    value: "Full-Stack Development",
  },
  {
    label: "Specialty",
    value: "Machine Learning & AI",
  },
  {
    label: "Education",
    value: "CS · Class of 2026",
  },
];

const skills = [
  "React & Next.js",
  "Node.js & Express",
  "Python",
  "Machine Learning",
  "Spring Boot",
  "Problem Solving",
];

const AboutSection: React.FC = () => {
  return (
    <section className="mb-32">
      {/* Header */}
      <Stagger className="text-center mb-16">
        <StaggerItem className="inline-flex flex-col items-center gap-1 mb-4">
          <span className="text-blue-500 tracking-[0.3em] text-xs font-semibold px-2">
            About Me
          </span>
        </StaggerItem>
        <StaggerItem>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Who <span className="text-[#007bff]">I Am</span>
          </h2>
        </StaggerItem>
        <ScrollText className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          A Full-Stack and Machine Learning developer who cares about clean
          code, solid architecture, and building products people actually enjoy
          using.
        </ScrollText>
      </Stagger>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto">
        {/* Image */}
        <Reveal
          className="relative mx-auto w-full max-w-md lg:max-w-none"
          direction="right"
          scaleFrom={0.94}
        >
          <Parallax className="relative aspect-[4/5]" distance={36} scaleTo={1.08}>
            <Image
              src="/kooshin.png"
              fill
              alt="Abdirahman Kooshin - Full-Stack & Machine Learning Developer"
              className="object-contain"
              sizes="(max-width: 1024px) 90vw, 50vw"
            />
          </Parallax>

          <div className="absolute -bottom-4 right-4 md:right-6 bg-white border border-gray-200/60 rounded-2xl px-5 py-3">
            <p className="text-[#007bff] font-bold text-lg leading-none">
              2026
            </p>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              Expected Graduation
            </p>
          </div>
        </Reveal>

        {/* Content */}
        <Stagger className="flex flex-col gap-8" gap={0.1}>
          <StaggerItem className="space-y-5">
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Hello! I&apos;m{" "}
              <span className="font-semibold text-gray-900">
                Abdirahman Kooshin
              </span>
              , a Full-Stack Developer and Machine Learning Developer in my 3rd
              year of Computer Science at Jamhuriyo University of Science and
              Technology.
            </p>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              I build modern, scalable web applications with the{" "}
              <span className="font-semibold text-[#007bff]">
                MERN stack, Python, C#, and Spring Boot
              </span>
              , paired with SQL databases like PostgreSQL and MySQL.
            </p>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              As a Machine Learning developer, I build intelligent systems
              including{" "}
              <span className="font-semibold text-[#007bff]">
                Somali speech transcription, NLP pipelines, and custom AI
                models
              </span>{" "}
              — turning complex data into practical, user-friendly solutions.
            </p>
          </StaggerItem>

          {/* Highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {highlights.map((item) => (
              <StaggerItem
                key={item.label}
                distance={24}
                className="bg-[#e6f2ff] border border-[#cce5ff] rounded-2xl px-4 py-4 text-center sm:text-left"
              >
                <p className="text-xs font-semibold text-[#007bff] uppercase tracking-wide mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-gray-900 leading-snug">
                  {item.value}
                </p>
              </StaggerItem>
            ))}
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <StaggerItem
                key={skill}
                as="span"
                distance={16}
                className="px-4 py-2 bg-[#e6f2ff] text-[#007bff] text-sm font-medium rounded-full border border-[#cce5ff]"
              >
                {skill}
              </StaggerItem>
            ))}
          </div>

          {/* CTA */}
          <StaggerItem className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-[#007bff] to-blue-600 text-white text-sm font-semibold rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300"
            >
              Read My Full Story
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-[#007bff] text-[#007bff] text-sm font-semibold rounded-xl hover:bg-[#e6f2ff] transition-all duration-300"
            >
              Let&apos;s Work Together
            </Link>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
};

export default AboutSection;
