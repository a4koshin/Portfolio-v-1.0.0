"use client";
import React, { useState } from "react";
import Image from "next/image";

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
        </span>{" "}
        and <span className="font-semibold text-[#007bff]">UI/UX Designer</span>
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
        In addition to development, I'm deeply passionate about{" "}
        <span className="font-semibold text-gray-800">UI/UX design</span>,
        crafting intuitive, clean, and engaging interfaces with tools like{" "}
        <span className="font-semibold text-gray-800">
          Figma, Adobe Creative Suite, and Tailwind CSS
        </span>
        . My ability to work across both design and development allows me to
        turn concepts into seamless, visually appealing digital solutions.
      </p>

      <p>
        I'm also expanding my knowledge in{" "}
        <span className="font-semibold text-gray-800">
          Python, Artificial Intelligence (AI), and Machine Learning (ML)
        </span>
        , with the goal of integrating intelligent features into future
        projects. I'm driven by solving real-world challenges, continuously
        learning, and building impactful solutions that blend performance with
        great user experience.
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
      <div className="text-center md:text-start mb-16">
        <div className="flex justify-center md:justify-start items-start mb-6">
          <div className="inline-flex items-center gap-4 bg-blue-50 rounded-full px-6 py-3 border border-blue-100">
            <div className="w-2 h-2 bg-[#007bff] rounded-full animate-pulse"></div>
            <span className="text-[#007bff] uppercase tracking-wider text-sm font-semibold">
              About Me
            </span>
            <div className="w-2 h-2 bg-[#007bff] rounded-full animate-pulse"></div>
          </div>
        </div>

        <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
          My Journey & Background
        </h1>
        <p className="text-gray-600 max-w-2xl text-lg">
          Learn more about my professional path and educational background
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
        {/* Enhanced Image */}
        <div className="flex-1 max-w-md mx-auto lg:mx-0">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#007bff] to-blue-600 rounded-2xl opacity-10 blur-xl group-hover:opacity-20 transition-opacity duration-500"></div>
            <Image
              src="/kooshin.jpeg"
              width={800}
              height={800}
              alt="Abdirahman Kooshin - Full Stack Developer"
              className="relative w-full rounded-2xl shadow-lg group-hover:scale-105 transition-all duration-500 ease-out"
              priority
            />
          </div>
        </div>

        {/* Enhanced Content */}
        <div className="flex-1 max-w-2xl">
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
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#007bff] rounded-full"></div>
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
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#007bff] rounded-full"></div>
              )}
            </button>
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px]">
            {selectedTab === "Profile" ? ProfileContent : EducationContent}
          </div>

          {/* Optional Skills Tags */}
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "Full-Stack Development",
              "UI/UX Design",
              "Problem Solving",
              "Continuous Learning",
              "AI/ML Enthusiast",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-blue-50 text-[#007bff] text-sm font-medium rounded-full border border-blue-100 hover:bg-blue-100 transition-colors duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
