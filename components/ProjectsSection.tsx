"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import {
  projectCategories,
  projectStack,
} from "@/constant/techStacks";
import { easeApple, Stagger, StaggerItem } from "@/components/motion";

type ProjectCategory = (typeof projectCategories)[number]["key"];

const isValidCategory = (value: string): value is ProjectCategory =>
  projectCategories.some((category) => category.key === value);

const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("applications");

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (isValidCategory(hash)) {
        setActiveCategory(hash);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);

    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleCategoryChange = (category: ProjectCategory) => {
    setActiveCategory(category);
    window.history.replaceState(null, "", `#${category}`);

    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const activeProjects = projectStack.filter(
    (project) => project.category === activeCategory
  );

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-6 sm:gap-8 mb-10 border-b border-gray-200">
        {projectCategories.map((category) => {
          const isActive = activeCategory === category.key;

          return (
            <button
              key={category.key}
              type="button"
              onClick={() => handleCategoryChange(category.key)}
              className={`pb-4 px-1 font-medium text-base sm:text-lg transition-all duration-300 relative ${
                isActive
                  ? "text-[#007bff] font-semibold"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              aria-pressed={isActive}
            >
              {category.title}
              {isActive && (
                <motion.div
                  layoutId="project-tab-indicator"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-[#007bff] rounded-full"
                  transition={{ duration: 0.5, ease: easeApple }}
                />
              )}
            </button>
          );
        })}
      </div>

      <Stagger
        key={activeCategory}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center"
        gap={0.08}
        amount={0.05}
      >
        {activeProjects.map((project) => (
          <StaggerItem key={project.id} className="w-full h-full" distance={32}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
};

export default ProjectsSection;
