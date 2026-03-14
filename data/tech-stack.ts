import type { TechCategory } from "@/types/portfolio";

export const TECH_STACK: TechCategory[] = [
  {
    id: "programming",
    items: [
      { id: "typescript", name: "TypeScript", logo: "/logos/typescript.svg" },
      { id: "javascript", name: "JavaScript", logo: "/logos/javascript.svg" },
      { id: "python", name: "Python", logo: "/logos/python.svg" },
      { id: "c", name: "C", logo: "/logos/c.svg" },
      { id: "cpp", name: "C++", logo: "/logos/c++.svg" },
      { id: "java", name: "Java", logo: "/logos/java.svg" },
    ],
  },
  {
    id: "frontend",
    items: [
      { id: "react", name: "React", logo: "/logos/react.svg" },
      { id: "nextjs", name: "Next.js", logo: "/logos/nextjs.svg" },
      { id: "mui", name: "Material UI", logo: "/logos/mui.svg" },
      {
        id: "framer-motion",
        name: "Framer Motion",
        logo: "/logos/framermotion.svg",
      },
      { id: "zustand", name: "Zustand", logo: "/logos/zustand.svg" },
    ],
  },
  {
    id: "backend",
    items: [
      { id: "nodejs", name: "Node.js", logo: "/logos/nodejs.svg" },
      { id: "prisma", name: "Prisma", logo: "/logos/prisma.svg" },
      {
        id: "clerk",
        name: "Clerk Auth",
        logo: "/logos/clerk.svg",
      },
      { id: "graphql", name: "GraphQL", logo: "/logos/graphql.svg" },
      { id: "rest", name: "REST API" },
    ],
  },
  {
    id: "data-storage",
    items: [
      { id: "postgresql", name: "PostgreSQL", logo: "/logos/postgresql.svg" },
      { id: "neon", name: "Neon", logo: "/logos/neon.svg" },
      { id: "mysql", name: "MySQL", logo: "/logos/mysql.svg" },
    ],
  },
  {
    id: "cloud-devops",
    items: [
      { id: "aws", name: "AWS", logo: "/logos/aws.svg" },
      { id: "vercel", name: "Vercel", logo: "/logos/vercel.svg" },
      { id: "github", name: "GitHub", logo: "/logos/github.svg" },
    ],
  },
  {
    id: "enterprise-crm",
    items: [
      {
        id: "dynamics365",
        name: "Dynamics 365",
        logo: "/logos/dynamics365.svg",
      },
      { id: "powerapps", name: "Power Apps", logo: "/logos/powerapps.svg" },
      { id: "dataverse", name: "Dataverse", logo: "/logos/dataverse.svg" },
      {
        id: "powerautomate",
        name: "Power Automate",
        logo: "/logos/powerautomate.svg",
      },
    ],
  },
];
