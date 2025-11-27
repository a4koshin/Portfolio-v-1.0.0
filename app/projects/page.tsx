"use client";
import React from "react";
import { projectStack } from "@/constant/data";
import ProjectCard from "@/components/ProjectCard";

const ProjectsPage = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      {/* Minimal Header */}
      <div className="text-start mb-12">
        <div className="inline-flex items-center gap-3 text-[#007bff] uppercase tracking-wider text-sm font-semibold mb-4">
          <div className="w-1.5 h-1.5 bg-[#007bff] rounded-full"></div>
          Portfolio
          <div className="w-1.5 h-1.5 bg-[#007bff] rounded-full"></div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          My Projects
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed max-w-4xl">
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
