"use client";
import React from "react";
import { projectStack } from "@/constant/techStacks";
import ProjectCard from "@/components/ProjectCard";

const ProjectsPage = () => {
  return (
    <div className="w-full mx-auto max-w-7xl px-4 md:px-8 py-16">
      {/* Minimal Header */}
      <div className="text-center md:text-start mb-12 sm:mb-16">
        {/* Enhanced Badge */}
        <div className="text-start mb-16">
          <div className="inline-flex flex-col items-center gap-1">
            <span className="text-blue-500  tracking-[0.3em] text-xs font-semibold px-2">
              Projects
            </span>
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center mb-16">
        {projectStack.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
