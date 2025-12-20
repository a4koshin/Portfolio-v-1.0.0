import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export interface Project {
  name: string;
  description: string;
  link: string;
  img: string; // path from /public
  icons: React.ComponentType<React.SVGProps<SVGSVGElement>>[];
}

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [isHover, setIsHover] = useState<boolean>(false);

  return (
    <div
      className="group bg-white border border-gray-200/50 p-6 w-80 max-w-sm flex flex-col justify-between rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {/* Image */}
      <Link
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative overflow-hidden rounded-lg"
      >
        <div className="relative h-48 rounded-lg overflow-hidden border border-gray-50 bg-gray-100">
          <Image
            src={project.img}
            alt={project.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
        </div>
      </Link>

      {/* Content */}
      <div className="flex-grow pt-5 px-1">
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
          {project.name}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>

      {/* Icons */}
      {/* {isHover && (
        <div className="mt-6 border-t border-gray-100">
          <div className="flex justify-center gap-5">
            {project.icons.map((Icon, index) => (
              <Icon
                key={index}
                className="w-7 h-7 text-gray-300 mt-4 hover:text-blue-600 transition-all duration-200 hover:scale-110"
              />
            ))}
          </div>
        </div>
      )} */}
    </div>
  );
};

export default ProjectCard;
