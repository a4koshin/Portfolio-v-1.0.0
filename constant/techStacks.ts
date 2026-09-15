import React from "react";
// React Icons
import {
  RiReactjsLine,
  RiTailwindCssFill,
  RiSupabaseFill,
  RiNodejsLine,
} from "react-icons/ri";
import { SiFigma, SiMongodb, SiExpress, SiPostgresql } from "react-icons/si";
import { FaGitAlt, FaGithub } from "react-icons/fa";
import { BiLogoSpringBoot } from "react-icons/bi";
import { SiPython, SiMysql } from "react-icons/si";

// Tech Stack
export const techStack = [
  { id: 0, name: "Figma", icon: SiFigma },
  { id: 12, name: "Python", icon: SiPython },
  { id: 1, name: "React", icon: RiReactjsLine },
  { id: 2, name: "Node.js", icon: RiNodejsLine },
  { id: 3, name: "Express.js", icon: SiExpress },
  { id: 4, name: "MongoDB", icon: SiMongodb },
  { id: 8, name: "Git", icon: FaGitAlt },
  { id: 9, name: "GitHub", icon: FaGithub },
  { id: 10, name: "Spring Boot", icon: BiLogoSpringBoot },
  { id: 13, name: "MySQL", icon: SiMysql },
  { id: 11, name: "SQL Server", icon: SiPostgresql },
];

// Project interface

export interface Project {
  id: number;
  name: string;
  img: string;
  description: string;
  link: string;
  icons: React.ComponentType[];
  category: "applications" | "systems" | "websites";
}

export const projectCategories = [
  { key: "applications" as const, title: "Mobile Applications" },
  { key: "systems" as const, title: "Systems" },
  { key: "websites" as const, title: "Websites" },
];

// Project Stack
export const projectStack: Project[] = [
  {
    id: 8,
    name: "Somcity",
    img: "/somcity-app.png",
    description:
      "A mobile shopping app for Somcity that sells cosmetics, skincare, beauty products, and health supplements. Customers can browse brands, search products, and add items to cart with a clean, easy-to-use shopping experience.",
    link: "https://somcity.com/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    category: "applications",
  },
  {
    id: 4,
    name: "Transcription Somali AI",
    img: "/transcriptionai.png",
    description:
      "An AI-powered speech-to-text platform built for the Somali language, enabling accurate audio transcription, easy file uploads, and a clean interface for converting spoken Somali into readable text.",
    link: "#",
    icons: [SiPython, RiReactjsLine, RiTailwindCssFill, RiNodejsLine],
    category: "systems",
  },
  {
    id: 6,
    name: "Somcity",
    img: "/somcity-system.png",
    description:
      "An operations system for Somcity that supports the skincare and supplements store. Staff can sign in to manage products, orders, and day-to-day store operations behind the e-commerce platform.",
    link: "https://somcity.com/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    category: "systems",
  },
  {
    id: 7,
    name: "Health Misinformation",
    img: "/healthmisinformation-sys.png",
    description:
      "A SomAI system for verifying Somali health claims and detecting misinformation. Users sign in to check claims, classify them as reliable or non-reliable, and connect non-reliable cases to doctors for review.",
    link: "#",
    icons: [SiPython, RiReactjsLine, RiTailwindCssFill, RiNodejsLine],
    category: "systems",
  },
  {
    id: 0,
    name: "Immigrant Forum of Ostfold",
    img: "/innvandrerforum-sys.png",
    description:
      "A modern, responsive platform built to support and engage the immigrant community in Østfold, emphasizing accessibility, intuitive user experience, and clean visual design. The project also includes a dedicated admin panel that enables efficient content management, user oversight, and platform administration.",
    link: "https://innvandrerforumiostfold.no/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    category: "systems",
  },
  {
    id: 5,
    name: "Somcity",
    img: "/somcity-web.png",
    description:
      "An e-commerce website for Somcity that sells products and health supplements. The platform includes a product catalog, shopping cart, secure checkout, and admin tools for managing inventory, orders, and customers.",
    link: "https://somcity.com/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    category: "websites",
  },
  {
    id: 2,
    name: "Orphan Care",
    img: "/orphancare.png",
    description:
      "A modern charity web platform designed to support orphaned children by showcasing initiatives, enabling donations, and increasing awareness. The system includes a responsive UI, dynamic content management, and seamless user experience to connect donors with impactful causes.",
    link: "https://www.orphancare.net/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    category: "websites",
  },
  {
    id: 3,
    name: "Rahila Travel agency",
    img: "/rahila.png",
    description:
      "A modern, responsive travel and booking platform designed to showcase destinations and services with clarity and appeal. The project emphasizes smooth navigation, informative content presentation, and a user-friendly experience that makes exploring and booking travel services simple and efficient.",
    link: "https://www.rahilatravel.com/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    category: "websites",
  },
  {
    id: 1,
    name: "Caalami Group",
    img: "/caalamiWeb.jpg",
    description:
      "A comprehensive web application for managing and showcasing the activities of Caalami Group.",
    link: "https://caalamigroup.com/",
    icons: [SiFigma, RiReactjsLine, RiTailwindCssFill, RiSupabaseFill],
    category: "websites",
  },
];
