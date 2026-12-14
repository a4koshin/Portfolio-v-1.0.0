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

export type ProjectCategory = "applications" | "systems" | "websites";

export interface Project {
  id: number;
  slug: string;
  name: string;
  img: string;
  description: string;
  overview: string;
  features: string[];
  role: string;
  year: string;
  link: string;
  icons: React.ComponentType[];
  tech: string[];
  category: ProjectCategory;
}

export const projectCategories = [
  { key: "applications" as const, title: "Mobile Applications" },
  { key: "systems" as const, title: "Systems" },
  { key: "websites" as const, title: "Websites" },
];

export const projectStack: Project[] = [
  {
    id: 8,
    slug: "somcity-app",
    name: "Somcity",
    img: "/somcity-app.png",
    description:
      "A mobile shopping app for Somcity that sells cosmetics, skincare, beauty products, and health supplements. Customers can browse brands, search products, and add items to cart with a clean, easy-to-use shopping experience.",
    overview:
      "Somcity is a mobile shopping experience built for cosmetics, skincare, beauty products, and health supplements. The app focuses on a clean product discovery flow — from browsing brands and categories to searching, viewing product details, and adding items to cart — so customers can shop with less friction on their phones.",
    features: [
      "Browse products by brand and category",
      "Search and product detail screens",
      "Add-to-cart shopping flow",
      "Clean, mobile-first interface for daily shopping",
    ],
    role: "Full-Stack Developer",
    year: "2025",
    link: "https://somcity.com/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    tech: ["Figma", "React", "Tailwind CSS", "Node.js", "MongoDB", "Express"],
    category: "applications",
  },
  {
    id: 4,
    slug: "transcription-somali-ai",
    name: "Transcription Somali AI",
    img: "/transcriptionai.png",
    description:
      "An AI-powered speech-to-text platform built for the Somali language, enabling accurate audio transcription, easy file uploads, and a clean interface for converting spoken Somali into readable text.",
    overview:
      "Transcription Somali AI is a speech-to-text platform purpose-built for the Somali language. Users can upload audio, run transcription, and review readable text through a simple interface designed for accuracy and everyday usability.",
    features: [
      "Somali speech-to-text transcription",
      "Audio file upload and processing",
      "Clean review interface for transcribed text",
      "Built for practical NLP and speech workflows",
    ],
    role: "Machine Learning Developer",
    year: "2025",
    link: "#",
    icons: [SiPython, RiReactjsLine, RiTailwindCssFill, RiNodejsLine],
    tech: ["Python", "React", "Tailwind CSS", "Node.js"],
    category: "systems",
  },
  {
    id: 6,
    slug: "somcity-system",
    name: "Somcity",
    img: "/somcity-system.png",
    description:
      "An operations system for Somcity that supports the skincare and supplements store. Staff can sign in to manage products, orders, and day-to-day store operations behind the e-commerce platform.",
    overview:
      "The Somcity operations system sits behind the storefront and helps staff run day-to-day work. It covers product management, order handling, and authenticated admin workflows that keep inventory and operations aligned with the customer-facing shop.",
    features: [
      "Staff sign-in and protected admin access",
      "Product and inventory management",
      "Order tracking and store operations tools",
      "Backend support for the Somcity e-commerce platform",
    ],
    role: "Full-Stack Developer",
    year: "2025",
    link: "https://somcity.so/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    tech: ["Figma", "React", "Tailwind CSS", "Node.js", "MongoDB", "Express"],
    category: "systems",
  },
  {
    id: 7,
    slug: "health-misinformation",
    name: "Health Misinformation",
    img: "/healthmisinformation-sys.png",
    description:
      "A SomAI system for verifying Somali health claims and detecting misinformation. Users sign in to check claims, classify them as reliable or non-reliable, and connect non-reliable cases to doctors for review.",
    overview:
      "Health Misinformation is a SomAI system that helps verify Somali health claims and flag unreliable information. Authenticated users can submit claims, review classifications, and route non-reliable cases to doctors for further assessment.",
    features: [
      "Claim verification for Somali health content",
      "Reliable / non-reliable classification",
      "User authentication and review workflows",
      "Doctor review path for flagged claims",
    ],
    role: "Machine Learning Developer",
    year: "2025",
    link: "#",
    icons: [SiPython, RiReactjsLine, RiTailwindCssFill, RiNodejsLine],
    tech: ["Python", "React", "Tailwind CSS", "Node.js"],
    category: "systems",
  },
  {
    id: 0,
    slug: "immigrant-forum-of-ostfold",
    name: "Immigrant Forum of Ostfold",
    img: "/innvandrerforum-sys.png",
    description:
      "A modern, responsive platform built to support and engage the immigrant community in Østfold, emphasizing accessibility, intuitive user experience, and clean visual design. The project also includes a dedicated admin panel that enables efficient content management, user oversight, and platform administration.",
    overview:
      "Immigrant Forum of Østfold is a community platform focused on accessibility and clear communication. Alongside the public-facing experience, a dedicated admin panel supports content management, user oversight, and day-to-day platform administration.",
    features: [
      "Responsive public community platform",
      "Accessible, content-first layouts",
      "Admin panel for content and users",
      "Clean visual design for community engagement",
    ],
    role: "Full-Stack Developer",
    year: "2024",
    link: "https://innvandrerforumiostfold.no/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    tech: ["Figma", "React", "Tailwind CSS", "Node.js", "MongoDB", "Express"],
    category: "systems",
  },
  {
    id: 5,
    slug: "somcity-web",
    name: "Somcity",
    img: "/somcity-web.png",
    description:
      "An e-commerce website for Somcity that sells products and health supplements. The platform includes a product catalog, shopping cart, secure checkout, and admin tools for managing inventory, orders, and customers.",
    overview:
      "Somcity’s e-commerce website brings the product catalog online with shopping cart, secure checkout, and admin tooling. It is built to support both customer purchases and the operational needs of inventory, orders, and customer management.",
    features: [
      "Product catalog and shopping experience",
      "Cart and secure checkout",
      "Admin tools for inventory and orders",
      "Customer management for store operations",
    ],
    role: "Full-Stack Developer",
    year: "2025",
    link: "https://somcity.com/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    tech: ["Figma", "React", "Tailwind CSS", "Node.js", "MongoDB", "Express"],
    category: "websites",
  },
  {
    id: 2,
    slug: "orphan-care",
    name: "Orphan Care",
    img: "/orphancare.png",
    description:
      "A modern charity web platform designed to support orphaned children by showcasing initiatives, enabling donations, and increasing awareness. The system includes a responsive UI, dynamic content management, and seamless user experience to connect donors with impactful causes.",
    overview:
      "Orphan Care is a charity platform that presents initiatives clearly and helps donors take action. The experience combines responsive design with dynamic content management so campaigns and stories stay easy to update and share.",
    features: [
      "Initiative and campaign storytelling",
      "Donation-focused user flows",
      "Responsive layout across devices",
      "Dynamic content management for updates",
    ],
    role: "Full-Stack Developer",
    year: "2024",
    link: "https://www.orphancare.net/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    tech: ["Figma", "React", "Tailwind CSS", "Node.js", "MongoDB", "Express"],
    category: "websites",
  },
  {
    id: 3,
    slug: "rahila-travel-agency",
    name: "Rahila Travel agency",
    img: "/rahila.png",
    description:
      "A modern, responsive travel and booking platform designed to showcase destinations and services with clarity and appeal. The project emphasizes smooth navigation, informative content presentation, and a user-friendly experience that makes exploring and booking travel services simple and efficient.",
    overview:
      "Rahila Travel is a booking-focused website built to present destinations and services clearly. Navigation and content structure are designed to help visitors explore offerings quickly and move into booking-related actions with confidence.",
    features: [
      "Destination and service showcases",
      "Clear booking-oriented navigation",
      "Responsive layouts for travel browsing",
      "Informative content presentation",
    ],
    role: "Full-Stack Developer",
    year: "2024",
    link: "https://www.rahilatravel.com/",
    icons: [
      SiFigma,
      RiReactjsLine,
      RiTailwindCssFill,
      RiNodejsLine,
      SiMongodb,
      SiExpress,
    ],
    tech: ["Figma", "React", "Tailwind CSS", "Node.js", "MongoDB", "Express"],
    category: "websites",
  },
  {
    id: 1,
    slug: "caalami-group",
    name: "Caalami Group",
    img: "/caalamiWeb.jpg",
    description:
      "A comprehensive web application for managing and showcasing the activities of Caalami Group.",
    overview:
      "Caalami Group’s web application presents the organization’s activities in a structured, easy-to-navigate experience. It combines a polished front end with modern tooling for managing and publishing company content.",
    features: [
      "Organization activity showcase",
      "Structured content presentation",
      "Responsive company website experience",
      "Modern front-end and backend tooling",
    ],
    role: "Full-Stack Developer",
    year: "2024",
    link: "https://caalamigroup.com/",
    icons: [SiFigma, RiReactjsLine, RiTailwindCssFill, RiSupabaseFill],
    tech: ["Figma", "React", "Tailwind CSS", "Supabase"],
    category: "websites",
  },
];

export const getProjectBySlug = (slug: string) =>
  projectStack.find((project) => project.slug === slug);

export const categoryLabels: Record<ProjectCategory, string> = {
  applications: "Mobile Application",
  systems: "System",
  websites: "Website",
};
