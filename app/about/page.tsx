"use client";
import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { easeApple, Reveal, Stagger, StaggerItem } from "@/components/motion";

const AboutPage = () => {
  const [selectedTab, setSelectedTab] = useState<"Profile" | "Education">(
    "Profile"
  );

  const ProfileContent = (
    <div className="text-gray-700 space-y-6 leading-relaxed">
      <p>
        I'm Abdirahman Kooshin, a passionate{" "}
        <span className="font-semibold text-[#007bff]">
          Full-Stack Developer
        </span>
        ,{" "}
        <span className="font-semibold text-[#007bff]">
          Machine Learning Developer
        </span>
        , currently in my 3rd year of Computer Science studies at Jamhuriyo
        University of Science and Technology (Expected Graduation: 2026). I
        specialize in developing modern, scalable, and user-focused applications
        using technologies such as the{" "}
        <span className="font-semibold text-gray-800">
          MERN stack (MongoDB, Express.js, React.js, Node.js)
        </span>
        , <span className="font-semibold text-gray-800">Python</span>,{" "}
        <span className="font-semibold text-gray-800">C#</span>, and{" "}
        <span className="font-semibold text-gray-800">
          Spring Boot with SQL Databases (PostgreSQL & MySQL)
        </span>
        .
      </p>

      <p>
        As a{" "}
        <span className="font-semibold text-gray-800">
          Machine Learning Developer
        </span>
        , I build intelligent systems such as Somali speech transcription, NLP
        pipelines, and custom AI models. I&apos;m driven by solving real-world
        challenges, continuously learning, and building impactful solutions that
        blend performance with great user experience.
      </p>
    </div>
  );

  const EducationContent = (
    <div className="text-gray-700 space-y-8">
      {/* University Education */}
      <div className="relative pl-8 border-l-2 border-[#007bff]/20">
        <div className="absolute -left-2 top-0 w-3 h-3 bg-[#007bff] rounded-full"></div>
        <h4 className="font-bold text-lg text-gray-900 mb-1">
          Jamhuriyo University of Science and Technology
        </h4>
        <p className="text-[#007bff] font-medium text-sm mb-2">
          2022 – Present
        </p>
        <p className="text-gray-600 mb-2">
          Bachelor of Science in Computer Science (Expected Graduation: 2026)
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          Currently a{" "}
          <span className="font-medium text-gray-800">4th-year student</span>,
          focusing on software development, databases, algorithms, and system
          design. Also exploring{" "}
          <span className="font-medium text-gray-800">
            Python, Artificial Intelligence (AI), and Machine Learning (ML)
          </span>
          .
        </p>
      </div>

      {/* Secondary Education */}
      <div className="relative pl-8 border-l-2 border-[#007bff]/20">
        <div className="absolute -left-2 top-0 w-3 h-3 bg-[#007bff] rounded-full"></div>
        <h4 className="font-bold text-lg text-gray-900 mb-1">
          Imaamu Shafici Caddow Secondary School
        </h4>

        <div className="mb-4">
          <h5 className="font-semibold text-gray-800 text-sm mb-1">
            High School
          </h5>
          <p className="text-[#007bff] font-medium text-sm mb-1">2016 – 2021</p>
          <p className="text-gray-600 text-sm">
            Completed secondary education with a strong foundation in
            mathematics, physics, and computer studies.
          </p>
        </div>

        <div>
          <h5 className="font-semibold text-gray-800 text-sm mb-1">
            Primary School
          </h5>
          <p className="text-[#007bff] font-medium text-sm mb-1">2010 – 2016</p>
          <p className="text-gray-600 text-sm">
            Completed primary education, building foundational skills in
            mathematics, science, and basic computer studies.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-8 py-16">
      {/* Enhanced Header */}
      <Stagger className="text-center md:text-start mb-16" amount={0}>
        <StaggerItem className="text-start mb-16">
          <div className="inline-flex flex-col items-center gap-1">
            <span className="text-blue-500  tracking-[0.3em] text-xs font-semibold px-2">
              About Me
            </span>
          </div>
        </StaggerItem>

        <StaggerItem>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
            My Journey & Background
          </h1>
        </StaggerItem>
        <StaggerItem>
          <p className="text-gray-600 max-w-2xl text-lg">
            Learn more about my professional path and educational background
          </p>
        </StaggerItem>
      </Stagger>

      <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
        {/* Enhanced Image */}
        <Reveal
          className="flex-1 max-w-md mx-auto lg:mx-0"
          direction="right"
          scaleFrom={0.94}
          amount={0.1}
        >
          <div className="relative group">
            <Image
              src="/Kooshin.jpeg"
              width={800}
              height={800}
              alt="Developer"
              className="relative w-full rounded-2xl shadow-lg transition-all duration-500 ease-out"
              priority
            />
          </div>
        </Reveal>

        {/* Enhanced Content */}
        <Reveal className="flex-1 max-w-2xl" direction="left" amount={0.1}>
          {/* Enhanced Tab Navigation */}
          <div className="flex gap-8 mb-8 border-b border-gray-200">
            <button
              onClick={() => setSelectedTab("Profile")}
              className={`pb-4 px-1 font-medium text-lg transition-all duration-300 relative ${
                selectedTab === "Profile"
                  ? "text-[#007bff] font-semibold"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Professional Profile
              {selectedTab === "Profile" && (
                <motion.div
                  layoutId="about-tab-indicator"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-[#007bff] rounded-full"
                  transition={{ duration: 0.5, ease: easeApple }}
                />
              )}
            </button>
            <button
              onClick={() => setSelectedTab("Education")}
              className={`pb-4 px-1 font-medium text-lg transition-all duration-300 relative ${
                selectedTab === "Education"
                  ? "text-[#007bff] font-semibold"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Education
              {selectedTab === "Education" && (
                <motion.div
                  layoutId="about-tab-indicator"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-[#007bff] rounded-full"
                  transition={{ duration: 0.5, ease: easeApple }}
                />
              )}
            </button>
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px] cursor-pointer">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTab}
                initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}
                transition={{ duration: 0.45, ease: easeApple }}
              >
                {selectedTab === "Profile" ? ProfileContent : EducationContent}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Optional Skills Tags */}
          <Stagger className="mt-8 flex flex-wrap gap-3" gap={0.07}>
            {[
              "Full-Stack Development",
              "Machine Learning & AI",
              "Problem Solving",
              "Continuous Learning",
            ].map((skill) => (
              <StaggerItem
                key={skill}
                as="span"
                distance={16}
                className="px-4 py-2 hover:bg-blue-50 text-[#007bff] text-sm font-medium rounded-full hover:border hoverborder-blue-100"
              >
                {skill}
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </div>
    </div>
  );
};

export default AboutPage;
