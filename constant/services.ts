export interface Service {
  id: number;
  number: string;
  title: string;
  tags: string[];
  description: string;
  image?: string;
  imageAlt: string;
  comingSoon?: boolean;
  imageFit?: "cover" | "contain";
  imageAspect?: string;
  imageSize?: "compact" | "default";
}

export const services: Service[] = [
  {
    id: 1,
    number: "01.",
    title: "Application Design",
    tags: [
      "Cross-Platform Apps",
      "Progressive Web Apps",
      "Wireframing & Prototyping",
      "Custom App Themes",
    ],
    description:
      "Cross-platform application design and development — including Drxaadle, with polished interfaces, smooth interactions, and user-centered experiences. More applications are under development and launching soon.",
    image: "/drxaadle.png",
    imageAlt: "Drxaadle application design",
    imageFit: "contain",
    imageSize: "compact",
  },
  {
    id: 2,
    number: "02.",
    title: "Website Design",
    tags: [
      "Landing Pages",
      "Responsive Layouts",
      "Brand Identity",
      "Conversion-Focused UI",
    ],
    description:
      "Modern, responsive websites that tell your story and drive results — like the Rahila Travel platform, built with clean layouts, fast performance, and a polished experience on every device.",
    image: "/rahila.png",
    imageAlt: "Rahila Travel website design",
  },
  {
    id: 3,
    number: "03.",
    title: "Full-Stack Development",
    tags: [
      "React & Next.js",
      "Node.js & Express",
      "REST APIs",
      "Database Design",
    ],
    description:
      "Robust full-stack solutions using the MERN stack and modern frameworks — including platforms like the Immigrant Forum of Østfold, from database architecture to polished front-end experiences.",
    image: "/innvandrer.png",
    imageAlt: "Immigrant Forum of Østfold full-stack project",
  },
  {
    id: 4,
    number: "04.",
    title: "E-Commerce Solutions",
    tags: [
      "Online Stores",
      "Payment Integration",
      "Product Catalogs",
      "Admin Dashboards",
    ],
    description:
      "Complete online stores with secure checkout, product catalogs, and scalable admin tools — including Somcity, an e-commerce website for selling products and health supplements.",
    image: "/somcity-web.png",
    imageAlt: "Somcity e-commerce website",
  },
  {
    id: 5,
    number: "05.",
    title: "Machine Learning & AI",
    tags: [
      "Speech Recognition",
      "Natural Language Processing",
      "Model Training",
      "Python & TensorFlow",
    ],
    description:
      "Intelligent solutions powered by machine learning — including Somali speech transcription, NLP pipelines, and custom AI models that solve real-world problems with accuracy and scalability.",
    image: "/transcriptionai.png",
    imageAlt: "Transcription Somali AI project",
    imageFit: "contain",
    imageAspect: "aspect-video",
  },
];
