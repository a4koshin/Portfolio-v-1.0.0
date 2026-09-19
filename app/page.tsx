"use client";
import Image from "next/image";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import StorySection from "@/components/StorySection";
import SelectedWork from "@/components/SelectedWork";
import TechMarquee from "@/components/TechMarquee";
import { Reveal, ScrollText, Stagger, StaggerItem, easeApple } from "@/components/motion";

export default function Home() {
  const [emailMessage, setEmailMessage] = useState<string>("");
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // The copy drifts up and dims while the portrait pushes in slightly slower,
  // so the hero separates into depth layers as the page scrolls away.
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  const heroEntrance = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 40, filter: "blur(12px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 1.1, delay, ease: easeApple },
        };

  return (
    <>
      <div className="mx-auto max-w-7xl px-4">
        <div
          ref={heroRef}
          className="mb-24 relative mx-auto max-w-7xl mt-4 md:mt-16 px-4 flex flex-col justify-center items-center gap-12"
        >
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden
              className="pointer-events-none fixed bottom-8 left-1/2 z-30 hidden -translate-x-1/2 md:flex flex-col items-center gap-3"
              style={{ opacity: scrollCueOpacity }}
            >
              <span className="text-[10px] font-medium tracking-[0.32em] uppercase text-gray-400">
                Scroll
              </span>
              <span className="h-10 w-px bg-gradient-to-b from-gray-400 to-transparent" />
            </motion.div>
          )}
          <motion.div
            className="text-center max-w-2xl mx-auto"
            style={
              prefersReducedMotion
                ? undefined
                : { y: copyY, opacity: copyOpacity }
            }
          >
            <h1 className="text-3xl md:text-6xl font-bold text-gray-900 mb-4">
              <motion.span
                className="block text-xl md:text-2xl font-light text-gray-600 mb-2"
                {...heroEntrance(0)}
              >
                Hello, I'm
              </motion.span>
              <motion.span className="inline-block" {...heroEntrance(0.12)}>
                Abdirahman{" "}
                <span className="relative inline-block text-[#007bff]">
                  Kooshin
                  <svg
                    className="absolute -bottom-1 left-0 w-full h-2"
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                  >
                    <motion.path
                      d="M0 5 Q25 0 50 5 T100 5"
                      fill="transparent"
                      stroke="#3b82f6"
                      strokeWidth="4"
                      initial={
                        prefersReducedMotion ? undefined : { pathLength: 0 }
                      }
                      animate={
                        prefersReducedMotion ? undefined : { pathLength: 1 }
                      }
                      transition={{ duration: 1, delay: 0.8, ease: easeApple }}
                    />
                  </svg>
                </span>
              </motion.span>
            </h1>

            <motion.h2
              className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto leading-relaxed"
              {...heroEntrance(0.24)}
            >
              Full-Stack Developer & Machine Learning Developer crafting modern,
              scalable web experiences
            </motion.h2>
          </motion.div>
          <motion.div
            className="z-10 inline-block relative"
            style={
              prefersReducedMotion
                ? undefined
                : { y: portraitY, scale: portraitScale }
            }
            initial={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 1.08, filter: "blur(16px)" }
            }
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: 1, scale: 1, filter: "blur(0px)" }
            }
            transition={{ duration: 1.4, delay: 0.15, ease: easeApple }}
          >
            <div className="absolute inset-0 bg-[#007bff] rounded-full -z-10 blur-[90px] opacity-30 transform scale-110"></div>
            <div className="absolute inset-x-10 bottom-4 h-16 md:h-20 bg-gradient-to-b from-transparent to-[#007bff]/20 rounded-full -z-10 blur-2xl"></div>

            <Image
              src="/me2.png"
              width={680}
              height={680}
              alt="me"
              className="w-[30rem] h-auto md:w-[40rem] md:h-auto"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 0%, #000 70%, rgba(0,0,0,0.75) 84%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, #000 0%, #000 70%, rgba(0,0,0,0.75) 84%, transparent 100%)",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
              }}
              loading="eager"
              priority
            />
          </motion.div>

          <motion.div
            className="w-full max-w-sm md:max-w-md md:absolute md:top-96 md:-left-4 backdrop-blur-xl border border-gray-300/40 rounded-3xl p-8 shadow-2xl shadow-blue-500/5 hover:shadow-blue-500/15 transition-all duration-500 bg-gradient-to-br from-white/30 to-blue-50/40 hover:from-white/40 hover:to-blue-50/50 hover:-translate-y-1 hover:scale-105 group"
            initial={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, x: -60, filter: "blur(12px)" }
            }
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: 1, x: 0, filter: "blur(0px)" }
            }
            transition={{ duration: 1.1, delay: 0.55, ease: easeApple }}
          >
            {/* Enhanced animated background elements */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#007bff]/10 via-blue-400/5 to-[#007bff]/10 opacity-0 group-hover:opacity-100 transition-all duration-500" />

            {/* Subtle border glow effect */}
            <div className="absolute inset-0 rounded-3xl border border-[#007bff]/0 group-hover:border-[#007bff]/10 transition-all duration-500" />

            <div className="relative z-10">
              <p className="text-lg md:text-xl text-gray-800 font-medium leading-relaxed tracking-wide text-center md:text-left">
                <span className="bg-gradient-to-r from-[#007bff] to-blue-600 bg-clip-text text-transparent font-semibold">
                  Full-Stack Developer & Machine Learning Developer
                </span>{" "}
                <br className="hidden md:block" />
                <span className="text-gray-700">
                  building modern, scalable & <br className="hidden md:block" />
                  user-friendly applications.
                </span>
              </p>

              {/* Enhanced animated underline */}
              <div className="mt-4 w-0 group-hover:w-16 h-0.5 bg-gradient-to-r from-[#007bff] to-blue-400 transition-all duration-500 rounded-full mx-auto md:mx-0 shadow-sm shadow-blue-500/20" />
            </div>
          </motion.div>

          <motion.div
            className="w-full max-w-md md:absolute md:top-96 md:-right-4 backdrop-blur-xl border border-gray-300/40 rounded-3xl p-6 md:p-8 shadow-2xl shadow-blue-500/5 hover:shadow-blue-500/15 transition-all duration-500 bg-gradient-to-br from-white/30 to-blue-50/40 hover:from-white/40 hover:to-blue-50/50 hover:-translate-y-1 hover:scale-105 group mx-auto md:mx-0"
            initial={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, x: 60, filter: "blur(12px)" }
            }
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: 1, x: 0, filter: "blur(0px)" }
            }
            transition={{ duration: 1.1, delay: 0.68, ease: easeApple }}
          >
            {/* Enhanced animated background elements */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#007bff]/10 via-blue-400/5 to-[#007bff]/10 opacity-0 group-hover:opacity-100 transition-all duration-500" />

            {/* Subtle border glow effect */}
            <div className="absolute inset-0 rounded-3xl border border-[#007bff]/0 group-hover:border-[#007bff]/10 transition-all duration-500" />

            <div className="relative z-10">
              <span className="text-sm md:text-base text-gray-700 font-medium tracking-wide text-center md:text-left block mb-4">
                Browse my previous work using the buttons below.
              </span>

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center md:justify-start">
                <Link
                  href="/projects"
                  className="px-6 py-3 bg-gradient-to-r from-[#007bff] to-blue-600 text-white rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-105 font-medium text-sm md:text-base text-center group/btn relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                  View My Work
                </Link>

                <Link
                  href="/contact"
                  className="px-6 py-3 border-2 border-[#007bff] text-[#007bff] rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 hover:bg-blue-100 hover:text-blue-500 transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-105 font-medium text-sm md:text-base text-center group/btn relative overflow-hidden"
                >
                  {/* <div className="absolute inset-0 bg-[#007bff] opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10" /> */}
                  <span className="relative z-10">Contact Me</span>
                </Link>
              </div>

              {/* Enhanced animated underline */}
              <div className="mt-4 w-0 group-hover:w-20 h-0.5 bg-gradient-to-r from-[#007bff] to-blue-400 transition-all duration-500 rounded-full mx-auto md:mx-0 shadow-sm shadow-blue-500/20" />
            </div>
          </motion.div>
        </div>
      </div>

      <StorySection />

      <div className="mx-auto max-w-7xl px-4 pt-24">
        <TechMarquee />
        <AboutSection />
      </div>

      <SelectedWork />

      <div className="mx-auto max-w-7xl px-4 pt-32">
        <ServicesSection />

        {/* Projects */}
        <div id="projects" className="mb-32 scroll-mt-24">
          {/* Minimal Header */}
          <Reveal className="text-center mb-16">
            <div className="inline-flex flex-col items-center gap-1">
              <span className="text-blue-500  tracking-[0.3em] text-xs font-semibold px-2">
                Projects
              </span>
            </div>
          </Reveal>

          {/* Projects Grid */}
          <ProjectsSection />

          {/* View More Button */}
          <Reveal className="text-center mt-12" distance={24}>
            <div className="inline-flex items-center text-gray-500 text-sm">
              Interested in seeing more?
              <Link
                href="/projects"
                className="ml-2 text-[#007bff] font-semibold hover:underline flex items-center"
              >
                View full portfolio
                <svg
                  className="ml-1 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* CTA */}
        <Reveal
          className="mb-16 bg-gradient-to-br from-[#007bff] to-blue-600 px-4 py-16 sm:px-6 lg:px-8 rounded-2xl"
          scaleFrom={0.96}
          distance={64}
        >
          <Stagger className="mx-auto max-w-4xl text-center" gap={0.1}>
            {/* Enhanced Header */}
            <StaggerItem className="text-center mb-16">
              <div className="inline-flex flex-col items-center gap-1">
                <span className="text-white   tracking-[0.3em] text-xs font-semibold px-2">
                  Get in touch
                </span>
              </div>
            </StaggerItem>

            {/* Heading */}
            <StaggerItem>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
                Ready to Start Your Project?
              </h2>
            </StaggerItem>

            {/* Subtext */}
            <ScrollText className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              {`I'm always excited to take on new challenges and collaborate on innovative projects. Let's discuss how we can work together.`}
            </ScrollText>

            {/* Enhanced Input + Button Container */}
            <StaggerItem className="flex flex-col sm:flex-row justify-center items-stretch gap-4 max-w-lg mx-auto">
              {/* Input Field */}
              <div className="flex-1">
                <input
                  type="text"
                  value={emailMessage}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEmailMessage(e.target.value)
                  }
                  placeholder="Tell me about your project..."
                  className="w-full h-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white focus:bg-white/20 transition-all duration-300 hover:bg-white/15"
                />
              </div>

              {/* Button */}
              <a
                href={`mailto:mankajr11@gmail.com?subject=Opportunity%20to%20Connect%20–%20Saw%20Your%20Portfolio&body=${encodeURIComponent(
                  emailMessage
                )}`}
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-[#007bff] font-semibold rounded-lg shadow-lg hover:bg-gray-50 hover:scale-105 hover:shadow-xl transition-all duration-300 whitespace-nowrap min-w-[140px]"
              >
                Reach Me
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            </StaggerItem>

            {/* Optional: Additional Contact Info */}
            <StaggerItem className="mt-8 pt-8 border-t border-white/20">
              <p className="text-blue-100 text-sm">
                Prefer email? Reach me directly at{" "}
                <a
                  href="mailto:mankajr11@gmail.com"
                  className="text-white font-semibold hover:underline"
                >
                  mankajr11@gmail.com
                </a>
              </p>
            </StaggerItem>
          </Stagger>
        </Reveal>
      </div>
    </>
  );
}
