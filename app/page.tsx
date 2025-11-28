"use client";
import Image from "next/image";
import React, { useState } from "react";
import Button from "@/components/Button";
import Link from "next/link";
import { techStack } from "@/constant/data";
import ProjectCard from "@/components/ProjectCard";
import { projectStack } from "@/constant/data";

export default function Home() {
  const [emailMessage, setEmailMessage] = useState<string>("");
  return (
    <>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-24 relative mx-auto max-w-7xl mt-4 md:mt-16 px-4 flex flex-col justify-center items-center gap-12">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl md:text-6xl font-bold text-gray-900 mb-4">
              <span className="block text-xl md:text-2xl font-light text-gray-600 mb-2">
                Hello, I'm
              </span>
              Abdirahman{" "}
              <span className="relative inline-block text-[#007bff]">
                Kooshin
                <svg
                  className="absolute -bottom-1 left-0 w-full h-2"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 5 Q25 0 50 5 T100 5"
                    fill="transparent"
                    stroke="#3b82f6"
                    strokeWidth="4"
                  />
                </svg>
              </span>
            </h1>

            <h2 className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto leading-relaxed">
              Full-Stack Developer & UI/UX Designer crafting modern, scalable
              web experiences
            </h2>
          </div>
          <div className="z-10 inline-block relative">
            <div className="absolute inset-0 bg-[#007bff] rounded-full -z-10 blur-[90px] opacity-30 transform scale-110"></div>

            {/* Bottom fade overlay */}
            <div className="absolute bottom-0 md:bottom-2 left-0 w-full h-20 bg-gradient-to-t from-blue-200 to-transparent pointer-events-none rounded-b-full"></div>

            <Image
              src="/me2.png"
              width={680}
              height={680}
              alt="me"
              className="w-[30rem] h-auto md:w-[40rem] md:h-auto"
              loading="eager"
              priority
            />
          </div>

          <div className="w-full max-w-sm md:max-w-md md:absolute md:top-96 md:-left-4 backdrop-blur-xl border border-gray-300/40 rounded-3xl p-8 shadow-2xl shadow-blue-500/5 hover:shadow-blue-500/15 transition-all duration-500 bg-gradient-to-br from-white/30 to-blue-50/40 hover:from-white/40 hover:to-blue-50/50 hover:-translate-y-1 hover:scale-105 group">
            {/* Enhanced animated background elements */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#007bff]/10 via-blue-400/5 to-[#007bff]/10 opacity-0 group-hover:opacity-100 transition-all duration-500" />

            {/* Subtle border glow effect */}
            <div className="absolute inset-0 rounded-3xl border border-[#007bff]/0 group-hover:border-[#007bff]/10 transition-all duration-500" />

            <div className="relative z-10">
              <p className="text-lg md:text-xl text-gray-800 font-medium leading-relaxed tracking-wide text-center md:text-left">
                <span className="bg-gradient-to-r from-[#007bff] to-blue-600 bg-clip-text text-transparent font-semibold">
                  Full-Stack Developer & UI/UX Designer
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
          </div>

          <div className="w-full max-w-md md:absolute md:top-96 md:-right-4 backdrop-blur-xl border border-gray-300/40 rounded-3xl p-6 md:p-8 shadow-2xl shadow-blue-500/5 hover:shadow-blue-500/15 transition-all duration-500 bg-gradient-to-br from-white/30 to-blue-50/40 hover:from-white/40 hover:to-blue-50/50 hover:-translate-y-1 hover:scale-105 group mx-auto md:mx-0">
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
          </div>
        </div>

        {/* Enhanced Tech Stack Section */}
        <div className="mb-32">
          <div className="mx-auto max-w-7xl px-4">
            {/* Professional Header */}
            <div className="text-center mb-16">
              <div className="flex justify-center items-center mb-6">
                <div className="inline-flex items-center gap-4 bg-blue-50 rounded-full px-6 py-3 border border-blue-100 shadow-sm">
                  <div className="w-2 h-2 bg-[#007bff] rounded-full animate-pulse"></div>
                  <span className="text-[#007bff] uppercase tracking-wider text-sm font-semibold">
                    Technologies
                  </span>
                  <div className="w-2 h-2 bg-[#007bff] rounded-full animate-pulse"></div>
                </div>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                My Tech Stack
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Tools and technologies I use to bring ideas to life
              </p>
            </div>

            {/* Enhanced Tech Grid */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-8 max-w-5xl mx-auto">
              {techStack.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.id}
                    className="group relative flex flex-col items-center transition-all duration-300 hover:-translate-y-2"
                  >
                    {/* Background Glow on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#007bff]/10 to-blue-400/5 rounded-xl opacity-0 group-hover:opacity-100 blur-lg transition-all duration-300 -z-10"></div>

                    {/* Tech Icon Card */}
                    <div className="w-16 h-16 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:shadow-blue-500/20 hover:border-[#007bff]/40 transition-all duration-300 flex items-center justify-center p-3 mb-3 group-hover:scale-110">
                      <Icon className="w-8 h-8 text-gray-500 group-hover:text-[#007bff] transition-colors duration-300" />
                    </div>

                    {/* Tech Name */}
                    <span className="text-xs font-semibold text-gray-600 tracking-wide group-hover:text-[#007bff] transition-colors duration-300">
                      {tech.name}
                    </span>

                    {/* Subtle Hover Indicator */}
                    <div className="absolute -bottom-2 w-6 h-0.5 bg-gradient-to-r from-[#007bff] to-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-100 scale-50"></div>
                  </div>
                );
              })}
            </div>

            {/* Optional: Additional Context */}
            <div className="text-center mt-12">
              <p className="text-gray-500 text-sm max-w-2xl mx-auto">
                Continuously exploring new technologies and frameworks to stay
                at the forefront of web development
              </p>
            </div>
          </div>
        </div>

        {/* ABout section */}
        <div className="mb-24">
          {/* Enhanced Header Section */}
          <div className="text-center mb-12">
            <div className="flex justify-center items-center mb-6">
              <div className="inline-flex items-center gap-4 bg-blue-50 rounded-full px-6 py-3 border border-blue-100">
                <div className="w-2 h-2 bg-[#007bff] rounded-full animate-pulse"></div>
                <span className="text-[#007bff] uppercase tracking-wider text-sm font-semibold">
                  About Me
                </span>
                <div className="w-2 h-2 bg-[#007bff] rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Content Layout */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Enhanced Image Container */}
            <div className="flex-1 max-w-md lg:max-w-lg">
              <div className="relative group">
                {/* Background Glow Effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-[#007bff] to-blue-600 rounded-2xl opacity-10 blur-xl group-hover:opacity-20 transition-opacity duration-500"></div>

                <Image
                  src="/kooshin.png"
                  width={800}
                  height={800}
                  alt="Abdirahman Kooshin - Full Stack Developer"
                  className="relative w-full rounded-2xl shadow-lg group-hover:scale-105 group-hover:rotate-1 transition-all duration-500 ease-out"
                />

                {/* Hover Overlay Effect */}
                <div className="absolute inset-0 bg-[#007bff] opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300"></div>
              </div>
            </div>

            {/* Enhanced Content */}
            <div className="flex-1 max-w-2xl">
              <div className="mb-8">
                <h3 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6">
                  Who I Am
                </h3>
                <div className="w-20 h-1 bg-gradient-to-r from-[#007bff] to-blue-400 rounded-full mb-6"></div>
              </div>

              <div className="space-y-6">
                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  Hello! I'm{" "}
                  <span className="font-semibold text-gray-800">
                    Abdirahman Kooshin
                  </span>
                  , a dedicated Full-Stack Developer with a passion for creating
                  dynamic and responsive web applications.
                </p>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  My expertise lies in the{" "}
                  <span className="font-semibold text-gray-800 bg-blue-50 px-1 rounded">
                    MERN stack (MongoDB, Express.js, React, Node.js), Python,
                    C#, and Spring Boot
                  </span>{" "}
                  with SQL databases like PostgreSQL and MySQL.
                </p>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  I thrive on turning complex problems into elegant solutions
                  and am always eager to learn new technologies and improve my
                  skills. When I'm not coding, I enjoy exploring design trends
                  and enhancing user experiences.
                </p>

                <p className="text-lg font-medium text-[#007bff]">
                  Let's build something amazing together!
                </p>
              </div>

              {/* Optional Skills Highlight */}
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Full-Stack Development",
                  "UI/UX Design",
                  "Problem Solving",
                  "Continuous Learning",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-blue-50 text-[#007bff] text-sm font-medium rounded-full border border-blue-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Some projects */}
        <div className="mb-36 mt-32">
          {/* Minimal Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center items-center mb-6">
              <div className="inline-flex items-center gap-4 bg-blue-50 rounded-full px-6 py-3 border border-blue-100">
                <div className="w-2 h-2 bg-[#007bff] rounded-full animate-pulse"></div>
                <span className="text-[#007bff] uppercase tracking-wider text-sm font-semibold">
                  Projects
                </span>
                <div className="w-2 h-2 bg-[#007bff] rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {projectStack.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-12">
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
          </div>
        </div>

        {/* Contact section */}
        <div className="mb-16 bg-gradient-to-br from-[#007bff] to-blue-600 px-4 py-16 sm:px-6 lg:px-8 rounded-2xl mx-4">
          <div className="mx-auto max-w-4xl text-center">
            {/* Enhanced Header */}
            <div className="flex justify-center items-center mb-8">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-white uppercase tracking-wider text-sm font-semibold">
                  Get in touch
                </span>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>

            {/* Heading */}
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h2>

            {/* Subtext */}
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              I'm always excited to take on new challenges and collaborate on
              innovative projects. Let's discuss how we can work together.
            </p>

            {/* Enhanced Input + Button Container */}
            <div className="flex flex-col sm:flex-row justify-center items-stretch gap-4 max-w-lg mx-auto">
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
            </div>

            {/* Optional: Additional Contact Info */}
            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-blue-100 text-sm">
                Prefer email? Reach me directly at{" "}
                <a
                  href="mailto:mankajr11@gmail.com"
                  className="text-white font-semibold hover:underline"
                >
                  mankajr11@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
