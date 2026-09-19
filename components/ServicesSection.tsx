"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "@/constant/services";
import { HiOutlineArrowUpRight, HiXMark } from "react-icons/hi2";
import {
  easeApple,
  Reveal,
  ScrollText,
  Stagger,
  StaggerItem,
} from "@/components/motion";

const ServicesSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleService = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="mb-32">
      {/* Header — matches Tech Stack / About sections */}
      <Stagger className="text-center mb-16">
        <StaggerItem className="inline-flex flex-col items-center gap-1 mb-4">
          <span className="text-blue-500 tracking-[0.3em] text-xs font-semibold px-2">
            My Specialization
          </span>
        </StaggerItem>
        <StaggerItem>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            <span className="text-[#007bff]">Services</span> I Provide
          </h2>
        </StaggerItem>
        <ScrollText className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          I help brands and businesses build digital products that look great,
          work flawlessly, and deliver real value to users.
        </ScrollText>
      </Stagger>

      {/* Accordion */}
      <Stagger className="flex flex-col gap-3 max-w-5xl mx-auto" gap={0.08}>
        {services.map((service) => {
          const isExpanded = expandedId === service.id;

          return (
            <StaggerItem
              key={service.id}
              distance={28}
              className={`rounded-2xl md:rounded-3xl transition-all duration-300 ease-in-out overflow-hidden border ${
                isExpanded
                  ? "bg-gradient-to-br from-[#007bff] to-blue-600 border-[#007bff]/30 shadow-lg shadow-blue-500/20"
                  : "bg-gray-100 border-gray-200 hover:border-[#007bff]/30"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleService(service.id)}
                className="w-full flex items-center justify-between gap-4 px-5 md:px-8 py-5 md:py-6 text-left"
                aria-expanded={isExpanded}
              >
                <div className="flex items-center gap-4 md:gap-8 min-w-0">
                  <span
                    className={`text-sm md:text-base font-bold shrink-0 ${
                      isExpanded ? "text-white/80" : "text-[#007bff]"
                    }`}
                  >
                    {service.number}
                  </span>
                  <span
                    className={`text-lg md:text-2xl font-bold truncate ${
                      isExpanded ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {service.title}
                  </span>
                </div>

                <motion.span
                  className={`shrink-0 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full transition-colors duration-300 ${
                    isExpanded
                      ? "bg-white text-[#007bff]"
                      : "bg-white text-[#007bff] border border-gray-200"
                  }`}
                  animate={{ rotate: isExpanded ? 90 : 0 }}
                  transition={{ duration: 0.5, ease: easeApple }}
                >
                  {isExpanded ? (
                    <HiXMark className="w-5 h-5" />
                  ) : (
                    <HiOutlineArrowUpRight className="w-5 h-5" />
                  )}
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      height: { duration: 0.6, ease: easeApple },
                      opacity: { duration: 0.4, ease: easeApple },
                    }}
                  >
                    <motion.div
                      className="px-5 md:px-8 pb-6 md:pb-8"
                      initial={{ y: 16, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 8, opacity: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.1,
                        ease: easeApple,
                      }}
                    >
                    <div className="flex flex-wrap gap-2 mb-5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-4 py-2 text-xs md:text-sm font-medium text-white border border-white/30 rounded-full bg-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="text-blue-100 text-sm md:text-base leading-relaxed mb-6 max-w-3xl">
                      {service.description}
                    </p>

                    {service.comingSoon ? (
                      <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden border border-white/20 bg-white/10 flex flex-col items-center justify-center gap-2">
                        <span className="px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#007bff] bg-white rounded-full">
                          Coming Soon
                        </span>
                        <p className="text-white font-semibold text-base md:text-lg">
                          Under Development
                        </p>
                        <p className="text-blue-100 text-sm">
                          Launching soon
                        </p>
                      </div>
                    ) : service.image ? (
                      <div
                        className={`relative rounded-xl md:rounded-2xl overflow-hidden border border-white/20 bg-white ${
                          service.imageSize === "compact"
                            ? "mx-auto w-full max-w-[240px] sm:max-w-[300px] md:max-w-[340px] aspect-[4/5]"
                            : `w-full ${service.imageAspect ?? "aspect-video"}`
                        }`}
                      >
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          className={
                            service.imageFit === "contain"
                              ? "object-contain p-2 sm:p-3"
                              : "object-cover object-top"
                          }
                          sizes="(max-width: 640px) 240px, 340px"
                        />
                      </div>
                    ) : null}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </StaggerItem>
          );
        })}
      </Stagger>

      {/* CTA — matches hero / contact buttons */}
      <Reveal className="flex justify-center mt-12" distance={24}>
        <Link
          href="/contact"
          className="inline-flex items-center gap-0 rounded-xl overflow-hidden shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105 group"
        >
          <span className="px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-semibold text-white bg-gradient-to-r from-[#007bff] to-blue-600 group-hover:from-blue-600 group-hover:to-blue-700 transition-all duration-300">
            View All Services
          </span>
          <span className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-blue-700 text-white group-hover:bg-blue-800 transition-colors duration-300">
            <svg
              className="w-5 h-5"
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
          </span>
        </Link>
      </Reveal>
    </section>
  );
};

export default ServicesSection;
