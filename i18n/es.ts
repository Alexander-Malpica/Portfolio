import type { TranslationSchema } from "@/types/i18n";

export const es: TranslationSchema = {
  navbar: {
    home: "Inicio",
    about: "Sobre Mí",
    tools: "Stack Tecnológico",
    projects: "Proyectos",
    experience: "Experiencia",
    certifications: "Certificaciones",
    contact: "Contáctame",
  },

  hero: {
    title: "Ingeniero en Computadoras",
    subtitle: "Desarrollador Full-Stack",
    description:
      "Disfruto resolver problemas complejos y convertir ideas en aplicaciones escalables y de alto rendimiento.",
    downloadCv: "Descargar CV",
  },

  about: {
    title: "Sobre Mí",
    intro1:
      "Soy un Ingeniero en Computadoras con una base sólida en diseño de sistemas, arquitectura de software y resolución de problemas. Obtuve mi Bachillerato en Ingeniería en Computadoras en la Universidad de Puerto Rico – Mayagüez.",
    intro2:
      "Me especializo en desarrollar aplicaciones web full-stack enfocadas en escalabilidad, arquitectura limpia y autenticación segura. Disfruto convertir requisitos complejos en soluciones estructuradas y de alto rendimiento.",
    degree: "B.S. en Ingeniería en Computadoras",
    university: "Universidad de Puerto Rico – Mayagüez",
    graduation: "Diciembre 2024",
    gpa: "GPA: 3.44",
    pillars: {
      systemsThinking: {
        title: "Pensamiento Sistémico",
        description:
          "Diseño soluciones con estructura, escalabilidad y mantenibilidad a largo plazo.",
      },
      secureArchitecture: {
        title: "Arquitectura Segura y Escalable",
        description:
          "Experiencia implementando flujos de autenticación y control de acceso basado en roles en aplicaciones reales.",
      },
      dataModeling: {
        title: "Modelado de Datos y Rendimiento",
        description:
          "Priorizo el diseño limpio de bases de datos y la optimización de rendimiento para aplicaciones escalables.",
      },
    },
  },

  projects: {
    title: "Proyectos",
    description:
      "Trabajos seleccionados enfocados en sistemas escalables, arquitectura limpia y usabilidad real.",
    viewAll: "Ver Todos los Proyectos",
    allProjectsTitle: "Todos los Proyectos",
    allProjectsDescription:
      "Una lista completa de mi trabajo en aplicaciones web, proyectos de ingeniería y práctica técnica.",
    backToHome: "Volver al Inicio",
    results: "resultado",
    resultsFound: "No se encontraron resultados",
    clearing: "Intenta borrar los filtros.",
    clearFilter: "Borrar todos los filtros",
  },

  // pollo a la parrila con papas queso bacon y brocoli

  experience: {
    title: "Experiencia",
    description:
      "Experiencia seleccionada en ingeniería de software, sistemas embebidos y liderazgo técnico.",
  },

  certifications: {
    title: "Certificaciones",
    description: "Credenciales y logros profesionales.",
    issued: "Emitido",
    noPreview: "No hay vista previa disponible.",
  },

  contact: {
    title: "Contáctame",
    description:
      "¿Quieres colaborar o hablar sobre ingeniería full-stack, sistemas embebidos o ideas de producto? Envíame un mensaje.",
    sendMessage: "Enviar un mensaje",
    name: "Nombre",
    email: "Correo electrónico",
    message: "Mensaje",
    send: "Enviar",
    sending: "Enviando...",
    clear: "Borrar",
    cleared: "Borrado.",
    success: "¡Mensaje enviado con éxito!",
    error: "Algo salió mal.",
    incomplete: "Por favor completa todos los campos.",
  },

  techStack: {
    title: "Stack Tecnológico",
    description:
      "Un stack enfocado en construir aplicaciones escalables, mantenibles y preparadas para entornos empresariales.",
    categories: {
      programming: {
        title: "Lenguajes de Programación",
        description:
          "Lenguajes que he utilizado en proyectos académicos y del mundo real.",
      },
      frontend: {
        title: "Frontend",
        description: "Desarrollo de interfaces con patrones escalables.",
      },
      backend: {
        title: "Backend",
        description: "APIs, autenticación y lógica de aplicación.",
      },
      "data-storage": {
        title: "Datos y Almacenamiento",
        description:
          "Enfoque relacional con énfasis en rendimiento y estructura.",
      },
      "cloud-devops": {
        title: "Cloud y DevOps",
        description: "Despliegue y herramientas de producción.",
      },
      "enterprise-crm": {
        title: "Enterprise / CRM",
        description: "Aplicaciones empresariales, automatización y dashboards.",
      },
    },
  },

  projectItems: {
    "home-manager": {
      title: "Home Manager App",
      tagline: "Simplifica la gestión de tu hogar",
      description:
        "Una aplicación web todo-en-uno para manejar tareas del hogar, gastos, compras y mantenimiento.",
    },
    "pet-register": {
      title: "Pet Register",
      tagline: "Sistema de identificación de mascotas con QR",
      description:
        "Una plataforma en la nube que permite escanear códigos QR para recuperar información de mascotas y dueños con acceso basado en roles y suscripciones.",
    },
    "servicedesk-365": {
      title: "ServiceDesk 365 (Práctica CRM)",
      tagline: "Mini Service Desk con Dynamics 365 y Power Platform",
      description:
        "Una aplicación model-driven con Dataverse, seguimiento de SLA, dashboards y automatizaciones con Power Automate.",
    },
    portfolio: {
      title: "Portfolio Website",
      tagline: "Marca personal y showcase técnico",
      description:
        "Un portfolio moderno construido con sistema de diseño, modo oscuro/claro y soporte bilingüe.",
    },
  },

  experienceItems: {
    "mcs-ironhack": {
      title: "MCS <> Ironhack",
      subtitle: "CRM Developer",
      year: "Abril 2026 - Presente",
      highlights: [
        "Desarrollando y personalizando soluciones en Microsoft Dynamics 365, configurando entidades, formularios, vistas y reglas de negocio para optimizar flujos de trabajo de relación con clientes.",
        "Construyendo lógica de automatización del lado del cliente con JavaScript y la Client API de Dynamics 365, extendiendo el comportamiento de formularios y aplicando reglas de procesos de negocio.",
        "Implementando flujos de Power Automate para agilizar operaciones en los procesos de ventas, marketing y servicio dentro del ecosistema de Dynamics.",
      ],
    },
    "boston-scientific": {
      title: "Boston Scientific – Ingevity Area",
      subtitle: "Manufacturero",
      year: "Septiembre 2025 – Abril 2026",
      highlights: [
        "Ejecuté operaciones de manufactura siguiendo SOPs globales y Buenas Prácticas de Documentación (GDP) bajo los estándares de cumplimiento FDA 21 CFR Part 11.",
        "Operé y monitorié el MES (Manufacturing Execution System) y PIA (Process Integrated Automation) para garantizar trazabilidad, control de procesos e integridad de lotes.",
        "Completé entrenamiento en el sistema TRS para apoyar la calidad del producto, precisión documental y cumplimiento de requisitos regulatorios.",
      ],
    },
    "pet-register": {
      title: "Pet Register - Zeta Minus One",
      subtitle: "Desarrollador Frontend",
      year: "Agosto 2024 – Diciembre 2024",
      highlights: [
        "Construí flujos de interfaz responsivos para registro de mascotas y recuperación de información mediante QR usando Next.js.",
        "Implementé interfaces relacionadas con suscripciones y pagos integradas con Stripe.",
        "Colaboré con el equipo para conectar el frontend con una API GraphQL y un flujo de despliegue basado en AWS.",
      ],
    },
    "arbol-la-catalana": {
      title: "Árbol La Catalana - Christmas Light Tree System",
      subtitle: "Embedded/IoT",
      year: "Enero 2024 – Mayo 2024",
      highlights: [
        "Desarrollé una solución IoT para control y monitoreo inalámbrico de iluminación LED.",
        "Trabajé con conceptos de comunicación inalámbrica de bajo consumo y conectividad dispositivo-gateway.",
        "Integré una capa gateway para el manejo de datos y monitoreo del sistema.",
      ],
    },
    "bright-ce": {
      title: "Microsoft BRIGHT-CE",
      subtitle: "Mentor",
      year: "Octubre 2023 – Mayo 2024",
      highlights: [
        "Apoyé iniciativas de comunidad a través de mentoría y guía entre pares.",
        "Colaboré con facultad y stakeholders del programa para fortalecer participación e involucramiento.",
        "Ayudé a participantes a mantenerse alineados con metas técnicas mediante apoyo estructurado.",
      ],
    },
    "image-stitching": {
      title: "Estudio de Estrategias Stitching de Imágenes 4K",
      subtitle: "Sistemas Embebidos",
      year: "Agosto 2023 – Mayo 2024",
      highlights: [
        "Contribuí a un estudio embebido enfocado en flujos eficientes de captura de imágenes de alta resolución.",
        "Trabajé en lógica de control para una base pan-tilt con movimiento por stepper.",
        "Ayudé a validar el comportamiento del sistema y mejorar su confiabilidad mediante pruebas iterativas.",
      ],
    },
    honeywell: {
      title: "Honeywell Aerospace",
      subtitle: "Internado de Ingeniería de Software",
      year: "Junio 2023 – Agosto 2023; Junio 2022 – Diciembre 2022",
      highlights: [
        "Contribuí a tareas de desarrollo en C++ y colaboré dentro de un entorno Agile.",
        "Apoyé esfuerzos de verificación/validación mediante pruebas estructuradas y documentación.",
        "Trabajé con stakeholders de ingeniería para entregar cambios confiables y mantenibles.",
      ],
    },
    "google-tech-exchange": {
      title: "Google Tech Exchange Program",
      subtitle: "Participante",
      year: "Enero 2022 – Mayo 2022",
      highlights: [
        "Fortalecí fundamentos avanzados de programación mediante coursework intensivo y práctica hands-on.",
        "Desarrollé liderazgo y colaboración a través de actividades en equipo.",
        "Apliqué enfoques estructurados de resolución de problemas a tareas técnicas.",
      ],
    },
    "solar-car-serrt": {
      title: "Solar Car UPRM (SERRT)",
      subtitle: "Miembro/Co-Líder de Telemetría",
      year: "Septiembre 2020 – Marzo 2022",
      highlights: [
        "Desarrollé programas en Arduino para almacenar y analizar datos de telemetría de sensores del carro solar.",
        "Construí dashboards para visualizar datos de sensores y mejorar la visibilidad del equipo sobre el sistema.",
        "Mejoré la conectividad de sensores y ayudé a entregar un flujo de visualización de datos más confiable.",
      ],
    },
  },

  certificationItems: {
    "cert-1": {
      name: "Introducción a la Ciberseguridad",
      issuer: "Cisco Networking Academy",
      year: "Obtenido: Octubre 2024",
    },
    "cert-2": {
      name: "Investigación Social y Conductual - Básico",
      issuer: "CITI Program",
      year: "Obtenido: Octubre 2024",
      expiration: "Expiración: Octubre 2027",
    },
    "cert-3": {
      name: "Introducción a SQL",
      issuer: "Kaggle",
      year: "Obtenido: Junio 2025",
    },
  },

  footer: {
    subtitle: "Ingeniero en Computadoras • Desarrollador Full-Stack",
    reserved:
      "© " + new Date().getFullYear() + " Todos los derechos reservados.",
  },

  projectStatus: {
    all: "Todos",
    completed: "Completado",
    development: "En Desarrollo",
    archived: "Archivado",
  },
};
