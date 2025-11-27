"use client";
import React from "react";
import { projectStack } from "@/constant/data";
import ProjectCard from "@/components/ProjectCard";

const ProjectsPage = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      {/* Minimal Header */}
      <div className="text-center md:text-start mb-12 sm:mb-16">
        {/* Enhanced Badge */}
        <div className="flex justify-center md:justify-start items-center mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-3 sm:gap-4 bg-blue-50 rounded-full px-4 sm:px-6 py-2 sm:py-3 border border-blue-100">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#007bff] rounded-full animate-pulse"></div>
            <span className="text-[#007bff] uppercase tracking-wider text-xs sm:text-sm font-semibold">
              My Work
            </span>
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#007bff] rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Enhanced Heading */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
          Featured Projects
        </h1>

        {/* Enhanced Description */}
        <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-4xl">
          Here are some of my projects that showcase my skills in web
          development and design. Each project reflects my commitment to
          creating efficient, user-friendly, and visually appealing
          applications.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center mb-16">
        {projectStack.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
