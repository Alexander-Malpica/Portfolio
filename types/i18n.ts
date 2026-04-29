export type Language = "en" | "es";

export interface TranslationSchema {
  navbar: {
    home: string;
    about: string;
    tools: string;
    projects: string;
    experience: string;
    certifications: string;
    contact: string;
  };

  hero: {
    title: string;
    subtitle: string;
    description: string;
    downloadCv: string;
  };

  about: {
    title: string;
    intro1: string;
    intro2: string;
    degree: string;
    university: string;
    graduation: string;
    gpa: string;
    pillars: {
      systemsThinking: {
        title: string;
        description: string;
      };
      secureArchitecture: {
        title: string;
        description: string;
      };
      dataModeling: {
        title: string;
        description: string;
      };
    };
  };

  projects: {
    title: string;
    description: string;
    viewAll: string;
    allProjectsTitle: string;
    allProjectsDescription: string;
    backToHome: string;
    results: string;
    resultsFound: string;
    clearing: string;
    clearFilter: string;
  };

  projectStatus: {
    all: string;
    completed: string;
    development: string;
    archived: string;
  };

  experience: {
    title: string;
    description: string;
  };

  certifications: {
    title: string;
    description: string;
    issued: string;
    noPreview: string;
  };

  contact: {
    title: string;
    description: string;
    sendMessage: string;
    sending: string;
    name: string;
    email: string;
    message: string;
    send: string;
    clear: string;
    success: string;
    error: string;
    incomplete: string;
    cleared: string;
  };

  techStack: {
    title: string;
    description: string;
    categories: Record<
      string,
      {
        title: string;
        description: string;
      }
    >;
  };

  projectItems: Record<
    string,
    {
      title: string;
      tagline?: string;
      description: string;
    }
  >;

  experienceItems: Record<
    string,
    {
      title: string;
      subtitle: string;
      year: string;
      highlights: string[];
    }
  >;

  footer: {
    reserved: string;
    subtitle: string;
  };

  certificationItems: Record<
    string,
    {
      name: string;
      issuer: string;
      year: string;
      expiration?: string;
    }
  >;
}
