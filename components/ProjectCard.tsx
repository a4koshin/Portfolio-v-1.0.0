import React from "react";
import Link from "next/link";
import Image from "next/image";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

export interface Project {
  name: string;
  description: string;
  link: string;
  img: string;
  icons: React.ComponentType<React.SVGProps<SVGSVGElement>>[];
}

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const displayUrl =
    project.link && project.link !== "#"
      ? project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")
      : "portfolio preview";

  return (
    <article className="group w-full h-full flex flex-col bg-white border border-gray-200/60 rounded-2xl overflow-hidden transition-all duration-300 hover:border-gray-300 hover:-translate-y-1">
      <Link
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="bg-white border-b border-gray-200/60 px-4 py-3 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 flex-1 h-6 rounded-md bg-gray-50 border border-gray-200/60 text-[10px] text-gray-400 flex items-center px-2 truncate">
            {displayUrl}
          </span>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden bg-gray-50">
          <Image
            src={project.img}
            alt={project.name}
            fill
            className="object-cover object-top transition-transform duration-700 ease-apple group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#007bff]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-5 md:p-6 gap-4">
        <div className="flex-1">
          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#007bff] transition-colors">
            {project.name}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        <div className="flex justify-end pt-4 border-t border-gray-200/60">
          <Link
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#007bff] hover:underline"
          >
            View
            <HiOutlineArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
