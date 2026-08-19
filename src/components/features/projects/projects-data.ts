import type { ComponentType } from "react";
import { ShoppingBagIcon, CpuIcon, CompassIcon } from "@/components/common/icons";

export type ProjectCategory = "Websites" | "Web App" | "Mobile App";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  stack: string[];
  image: string;
  demoUrl: string;
  icon: ComponentType<{ className?: string }>;
};

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Websites",
  "Web App",
  "Mobile App",
];

export const projects: Project[] = [
  {
    id: "ecommerce-shop",
    title: "E-commerce Shop",
    category: "Websites",
    description:
      "An E-commerce Shop is an online platform that allows customers to browse products, add items to a cart, and complete purchases through a simple, guided checkout flow.",
    stack: ["Vite", "React", "Tailwind CSS", "JSON API"],
    image:"/E-Commerce.JPG",
    demoUrl: "https://mastering-react-and-api-integration.vercel.app",
    icon: ShoppingBagIcon,
  },
  {
    id: "cpu-scheduling-simulator",
    title: "CPU Scheduling Simulator",
    category: "Web App",
    description:
      "The CPU Scheduling Simulator is an interactive tool that demonstrates how CPU scheduling algorithms manage process execution inside an operating system.",
    stack: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    image:"/CPU-Scheduling.JPG",
    demoUrl: "https://cpu-scheduling-algorithms.netlify.app/",
    icon: CpuIcon,
  },
  {
    id: "locafy",
    title: "Locafy",
    category: "Websites",
    description:
      "Locafy is a comprehensive local business directory system designed to help users discover and connect with local businesses in Cordova.",
    stack: ["Next.js", "Neon", "Express.js", "Tailwind CSS"],
    image:"/Locafy.JPG",
    demoUrl: "https://locafy-g3.vercel.app/home",
    icon: CompassIcon,
  },
];
