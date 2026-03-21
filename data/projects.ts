import type { Project } from "@/types/portfolio";

export const PROJECTS: Project[] = [
  {
    id: "home-manager",
    liveDemoUrl: "https://home-manager-app-axmp.vercel.app/",
    codeUrl: "https://github.com/Alexander-Malpica/home-manager-app",
    techStack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Clerk",
      "MUI",
    ],
    status: "In Development",
    images: [
      "/projects/home-manager/home-manager-1.jpg",
      "/projects/home-manager/home-manager-2.png",
      "/projects/home-manager/home-manager-3.png",
      "/projects/home-manager/home-manager-4.png",
      "/projects/home-manager/home-manager-5.png",
      "/projects/home-manager/home-manager-6.png",
      "/projects/home-manager/home-manager-7.png",
      "/projects/home-manager/home-manager-8.png",
      "/projects/home-manager/home-manager-9.png",
    ],
  },
  {
    id: "pet-register",
    techStack: ["Next.js", "PostgreSQL", "GraphQL", "Stripe", "AWS"],
    status: "Completed",
    images: ["/projects/pet-register/pet-register-1.png"],
  },
  {
    id: "servicedesk-365",
    techStack: [
      "Dynamics 365",
      "Dataverse",
      "Power Automate",
      "Model-driven Apps",
    ],
    status: "In Development",
    images: [
      "/projects/servicedesk/servicedesk-1.png",
      "/projects/servicedesk/servicedesk-2.png",
      "/projects/servicedesk/servicedesk-3.png",
      "/projects/servicedesk/servicedesk-4.png",
      "/projects/servicedesk/servicedesk-5.png",
      "/projects/servicedesk/servicedesk-6.png",
    ],
  },
  {
    id: "portfolio",
    liveDemoUrl: "https://alexander-malpica-portfolio.vercel.app/",
    codeUrl: "https://github.com/Alexander-Malpica/Portfolio",
    techStack: ["Next.js", "TypeScript", "MUI"],
    status: "In Development",
    images: [
      "/projects/portfolio/portfolio-1.png",
      "/projects/portfolio/portfolio-2.png",
      "/projects/portfolio/portfolio-3.png",
      "/projects/portfolio/portfolio-4.png",
      "/projects/portfolio/portfolio-5.png",
      "/projects/portfolio/portfolio-6.png",
      "/projects/portfolio/portfolio-7.png",
    ],
  },
];
