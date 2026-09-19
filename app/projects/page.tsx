"use client";
import React from "react";
import ProjectsSection from "@/components/ProjectsSection";
import { Stagger, StaggerItem } from "@/components/motion";

const ProjectsPage = () => {
  return (
    <div className="w-full mx-auto max-w-7xl px-4 md:px-8 py-16">
      {/* Minimal Header */}
      <Stagger className="text-center md:text-start mb-12 sm:mb-16" amount={0}>
        {/* Enhanced Badge */}
        <StaggerItem className="text-start mb-16">
          <div className="inline-flex flex-col items-center gap-1">
            <span className="text-blue-500  tracking-[0.3em] text-xs font-semibold px-2">
              Projects
            </span>
          </div>
        </StaggerItem>

        {/* Enhanced Heading */}
        <StaggerItem>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Featured Projects
          </h1>
        </StaggerItem>

        {/* Enhanced Description */}
        <StaggerItem>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-4xl">
            Here are some of my projects that showcase my skills in web
            development and machine learning. Each project reflects my
            commitment to creating efficient, scalable, and user-friendly
            applications.
          </p>
        </StaggerItem>
      </Stagger>

      {/* Projects Grid */}
      <div id="projects" className="scroll-mt-24">
        <ProjectsSection />
      </div>
    </div>
  );
};

export default ProjectsPage;
