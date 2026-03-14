import { Certification } from "../types/portfolio";

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "October, 2024",
    doc: "/certs/Cisco-Cybersecurity.jpg",
  },
  {
    id: "cert-2",
    name: "Social & Behavioral Research - Basic/Refresher",
    issuer: "CITI Program",
    year: "October, 2024",
    doc: "/certs/Citi-Research.jpg",
    expiration: "October, 2027",
  },
  {
    id: "cert-3",
    name: "Intro to SQL",
    issuer: "Kaggle",
    year: "June, 2025",
    doc: "/certs/Kaggle-Intro-SQL.png",
  },
];
