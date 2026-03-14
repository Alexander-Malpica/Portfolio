export type ThemeMode = "light" | "dark";
export type Lang = "en" | "es";
import type { Language } from "@/types/i18n";

export type LocalizedText = Record<Language, string>;

export type ProjectStatus = "Completed" | "In Development" | "Archived";

export interface Project {
  id: string;
  images?: string[]; // ✅ nuevo: array para el carousel
  liveDemoUrl?: string;
  codeUrl?: string;
  techStack: string[];
  status?: ProjectStatus;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  year: string;
  tech?: string[];
}

export interface Certification {
  id: string;
  year: string;
  doc?: string;
  name: string;
  issuer: string;
  expiration?: string | number;
}

export interface TechItem {
  id: string;
  name: string;
  logo?: string;
}

export interface TechCategory {
  id: string;
  items: TechItem[];
}

// export interface Certification {
//   id: string;
//   name: string;
//   issuer: string;
//   // year: string | number;
//   // doc: string;
//   verifyUrl?: string;
//   expiration?: string | number;
// }

// export interface Project {
//   title: string;
//   tagline?: string;
//   description: string;
//   liveDemoUrl?: string;
//   codeUrl?: string;
//   techStack: string[];
//   status?: "Completed" | "In Development" | "Archived";
//   logo?: string;
//   featured?: boolean;
// }

// export interface ExperienceItem {
//   year: string;
//   title: string;
//   subtitle: string;
//   highlights: string[];
//   // tech: string[];
// }

// export interface TechItem {
//   name: string;
//   logo?: string;
//   icon?: React.ReactNode;
// }

// export interface TechCategory {
//   title: string;
//   description?: string;
//   items: TechItem[];
// }
