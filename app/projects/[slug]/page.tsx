import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiArrowLeft, HiOutlineArrowUpRight } from "react-icons/hi2";
import {
  categoryLabels,
  getProjectBySlug,
  projectStack,
} from "@/constant/techStacks";

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectStack.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found | Kooshin" };
  }

  return {
    title: `${project.name} | Kooshin`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasLiveLink = project.link && project.link !== "#";

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-8 py-12 md:py-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#007bff] transition-colors mb-10"
      >
        <HiArrowLeft className="w-4 h-4" />
        Back to projects
      </Link>

      <div className="mb-10 md:mb-14">
        <div className="inline-flex flex-col items-start gap-1 mb-6">
          <span className="text-blue-500 tracking-[0.3em] text-xs font-semibold">
            {categoryLabels[project.category]}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
          {project.name}
        </h1>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl">
          {project.description}
        </p>
      </div>

      <div className="relative w-full aspect-[16/10] md:aspect-[21/10] rounded-2xl overflow-hidden border border-gray-200/60 bg-gray-50 mb-12 md:mb-16">
        <Image
          src={project.img}
          alt={project.name}
          fill
          priority
          className="object-cover object-top"
          sizes="(max-width: 1280px) 100vw, 1280px"
        />
      </div>

      <div className="grid lg:grid-cols-[1.4fr_0.8fr] gap-10 lg:gap-16">
        <div className="space-y-10">
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
              Overview
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              {project.overview}
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
              Key Features
            </h2>
            <ul className="space-y-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-gray-600 text-base leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#007bff] shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-gray-200/60 bg-white p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#007bff] mb-1">
                Role
              </p>
              <p className="text-sm font-semibold text-gray-900">{project.role}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#007bff] mb-1">
                Year
              </p>
              <p className="text-sm font-semibold text-gray-900">{project.year}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#007bff] mb-1">
                Category
              </p>
              <p className="text-sm font-semibold text-gray-900">
                {categoryLabels[project.category]}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#007bff] mb-3">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-xs font-medium rounded-full bg-[#e6f2ff] text-[#007bff] border border-[#cce5ff]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {hasLiveLink ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#007bff] to-blue-600 text-white text-sm font-semibold rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300"
            >
              Visit Live Site
              <HiOutlineArrowUpRight className="w-4 h-4" />
            </a>
          ) : (
            <div className="rounded-xl border border-gray-200 bg-gray-50 px-6 py-3 text-center text-sm font-medium text-gray-500">
              Live site coming soon
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
