import type { TranslationSchema } from "@/types/i18n";

export const en: TranslationSchema = {
  navbar: {
    home: "Home",
    about: "About Me",
    tools: "Technical Stack",
    projects: "Projects",
    experience: "Experience",
    certifications: "Certifications",
    contact: "Contact",
  },

  hero: {
    title: "Computer Engineer",
    subtitle: "Full-Stack Developer",
    description:
      "I enjoy tackling complex problems and turning ideas into scalable, high-performance applications.",
    downloadCv: "Download CV",
  },

  about: {
    title: "About Me",
    intro1:
      "I’m a Computer Engineer with a strong foundation in systems design, software architecture, and problem-solving. I earned my Bachelor of Science in Computer Engineering from the University of Puerto Rico – Mayagüez.",
    intro2:
      "I specialize in developing full-stack web applications focused on scalability, clean architecture, and secure authentication. I enjoy turning complex requirements into structured, high-performance solutions.",
    degree: "B.S. in Computer Engineering",
    university: "University of Puerto Rico – Mayagüez",
    graduation: "December 2024",
    gpa: "GPA: 3.44",
    pillars: {
      systemsThinking: {
        title: "Systems Thinking",
        description:
          "I design solutions with structure, scalability, and long-term maintainability in mind.",
      },
      secureArchitecture: {
        title: "Secure & Scalable Architecture",
        description:
          "Experience implementing authentication flows and role-based access control in real-world applications.",
      },
      dataModeling: {
        title: "Data Modeling & Performance",
        description:
          "I prioritize clean database design and performance optimization for scalable applications.",
      },
    },
  },

  projects: {
    title: "Projects",
    description:
      "Selected work focused on scalable systems, clean architecture, and real-world usability.",
    viewAll: "View All Projects",
    allProjectsTitle: "All Projects",
    allProjectsDescription:
      "A complete list of my work across web applications, engineering projects, and technical practice.",
    backToHome: "Back to Home",
    results: "result",
    resultsFound: "No results found",
    clearing: "Try clearing the filters.",
    clearFilter: "Clear all filters",
  },

  experience: {
    title: "Experience",
    description:
      "Selected experience across software engineering, embedded systems, and technical leadership.",
  },

  certifications: {
    title: "Certifications",
    description: "Professional credentials and achievements.",
    issued: "Issued",
    noPreview: "No preview available.",
  },

  contact: {
    title: "Contact Me",
    description:
      "Want to collaborate or talk about full-stack engineering, embedded systems, or product ideas? Send me a message.",
    sendMessage: "Send a message",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send",
    sending: "Sending...",
    clear: "Clear",
    cleared: "Cleared.",
    success: "Message sent successfully!",
    error: "Something went wrong.",
    incomplete: "Please complete all fields.",
  },

  techStack: {
    title: "Technical Stack",
    description:
      "A focused stack for building scalable, maintainable, and enterprise-ready applications.",
    categories: {
      programming: {
        title: "Programming Languages",
        description: "Languages I’ve used in academic and real-world projects.",
      },
      frontend: {
        title: "Frontend",
        description: "UI development with scalable component patterns.",
      },
      backend: {
        title: "Backend",
        description: "APIs, auth patterns, and application logic.",
      },
      "data-storage": {
        title: "Data & Storage",
        description: "Relational-first approach with performance in mind.",
      },
      "cloud-devops": {
        title: "Cloud & DevOps",
        description: "Deployment and production tooling.",
      },
      "enterprise-crm": {
        title: "Enterprise / CRM",
        description: "Business apps, automation, and dashboards.",
      },
    },
  },

  projectItems: {
    "home-manager": {
      title: "Home Manager App",
      tagline: "Simplify your home life",
      description:
        "An all-in-one web app for managing household tasks, expenses, shopping, and maintenance.",
    },
    "pet-register": {
      title: "Pet Register",
      tagline: "QR-based pet identification & registration",
      description:
        "A cloud-based platform that enables QR scanning to retrieve pet and owner information with role-based access and subscriptions.",
    },
    "servicedesk-365": {
      title: "ServiceDesk 365 (CRM Practice)",
      tagline: "Dynamics 365 + Power Platform mini Service Desk",
      description:
        "A model-driven app using Dataverse with SLA tracking, dashboards, and Power Automate escalations.",
    },
    portfolio: {
      title: "Portfolio Website",
      tagline: "Personal brand & technical showcase",
      description:
        "A modern portfolio built with a design system, dark/light mode, and bilingual support.",
    },
  },

  experienceItems: {
    "mcs-ironhack": {
      title: "MCS <> Ironhack",
      subtitle: "CRM Developer",
      year: "April 2026 - Present",
      highlights: [
        "Developing and customizing solutions on Microsoft Dynamics 365, configuring entities, forms, views, and business rules to support client relationship workflows.",
        "Building client-side automation logic using JavaScript and the Dynamics 365 Client API, extending form behavior and enforcing business process rules.",
        "Implementing Power Automate flows to streamline operations across sales, marketing, and service processes within the Dynamics ecosystem.",
      ],
    },
    "boston-scientific": {
      title: "Boston Scientific – Ingevity Area",
      subtitle: "Manufacturer",
      year: "September 2025 – April 2026",
      highlights: [
        "Executed manufacturing operations following Global SOPs and Good Documentation Practices (GDP) under FDA 21 CFR Part 11 compliance standards.",
        "Operated and monitored MES (Manufacturing Execution System) and PIA (Process Integrated Automation) to maintain traceability, process control, and batch integrity.",
        "Completed TRS system training to support product quality, documentation accuracy, and adherence to regulatory requirements.",
      ],
    },
    "pet-register": {
      title: "Pet Register - Zeta Minus One",
      subtitle: "Frontend Developer",
      year: "August 2024 – December 2024",
      highlights: [
        "Built responsive UI flows for pet registration and QR-based retrieval experiences using Next.js.",
        "Implemented subscription and payment-related interfaces integrated with Stripe.",
        "Collaborated with the team to connect the frontend with a GraphQL API and AWS-based deployment workflow.",
      ],
    },
    "arbol-la-catalana": {
      title: "Árbol La Catalana - Christmas Light Tree System",
      subtitle: "Embedded/IoT",
      year: "January 2024 – May 2024",
      highlights: [
        "Developed an IoT solution for wireless LED lighting control and monitoring.",
        "Worked with low-power wireless communication concepts and device-to-gateway connectivity.",
        "Integrated a gateway layer for data handling and system monitoring workflows.",
      ],
    },
    "bright-ce": {
      title: "Microsoft BRIGHT-CE",
      subtitle: "Mentor",
      year: "October 2023 – May 2024",
      highlights: [
        "Supported community-building initiatives through mentoring and peer guidance.",
        "Collaborated with faculty and program stakeholders to strengthen participation and engagement.",
        "Helped learners stay on track with technical goals through structured feedback and support.",
      ],
    },
    "image-stitching": {
      title: "4K Image Stitching Study",
      subtitle: "Embedded Systems",
      year: "August 2023 – May 2024",
      highlights: [
        "Contributed to an embedded study focused on efficient high-resolution image capture workflows.",
        "Worked on control logic for a pan-tilt mount using stepper-based movement.",
        "Helped validate system behavior and improve reliability through iterative testing.",
      ],
    },
    honeywell: {
      title: "Honeywell Aerospace",
      subtitle: "Software Engineering Intern",
      year: "June 2023 – August 2023; June 2022 – December 2022",
      highlights: [
        "Contributed to C++ development tasks and collaborated within an Agile team environment.",
        "Supported verification/validation efforts through structured testing practices and documentation.",
        "Worked with engineering stakeholders to deliver reliable, maintainable changes aligned with project needs.",
      ],
    },
    "google-tech-exchange": {
      title: "Google Tech Exchange Program",
      subtitle: "Participant",
      year: "January 2022 – May 2022",
      highlights: [
        "Strengthened advanced programming fundamentals through intensive coursework and hands-on practice.",
        "Developed leadership and collaboration skills through team-based activities.",
        "Applied structured problem-solving approaches to technical assignments.",
      ],
    },
    "solar-car-serrt": {
      title: "Solar Car UPRM (SERRT)",
      subtitle: "Telemetry Member/Co-Leader",
      year: "September 2020 – March 2022",
      highlights: [
        "Developed Arduino programs to store and analyze telemetry data from solar car sensors.",
        "Built dashboards to visualize sensor data and improve team visibility into system behavior.",
        "Improved sensor connectivity and helped deliver a more reliable data display workflow.",
      ],
    },
  },

  certificationItems: {
    "cert-1": {
      name: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      year: "Issued: October, 2024",
    },
    "cert-2": {
      name: "Social & Behavioral Research - Basic/Refresher",
      issuer: "CITI Program",
      year: "Issued: October, 2024",
      expiration: "Expiration: October, 2027",
    },
    "cert-3": {
      name: "Intro to SQL",
      issuer: "Kaggle",
      year: "Issued: June, 2025",
    },
  },

  footer: {
    subtitle: "Computer Engineer • Full Stack Developer",
    reserved: "© " + new Date().getFullYear() + " All rights reserved.",
  },

  projectStatus: {
    all: "All",
    completed: "Completed",
    development: "In Development",
    archived: "Archived",
  },
};
