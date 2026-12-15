import type {Language} from "./caseStudies";

type LocalizedText = Record<Language, string>;

export type Responsibility = {
  area: LocalizedText;
  detail: LocalizedText;
};

export type EducationItem = {
  qualification: LocalizedText;
  institution: string;
  period: LocalizedText;
  detail: LocalizedText;
};

export const currentExperience = {
  role: "Full Stack Developer",
  company: "Inmatic",
  period: {es: "Julio de 2024 — actualidad", en: "July 2024 — present"},
  location: {es: "Barcelona · Presencial", en: "Barcelona · On-site"},
  responsibilities: [
    {
      area: {es: "De un PDF a datos estructurados", en: "From PDFs to structured data"},
      detail: {
        es: "Integré modelos de visión para leer albaranes en PDF y convertir su contenido en datos que la aplicación puede procesar. Añadí límites de procesamiento y un indicador para que el usuario pueda seguir el progreso de la extracción.",
        en: "I used vision models to extract structured fields from delivery notes in PDF format. I also added processing limits and progress indicators so users could follow each task as it ran.",
      },
    },
    {
      area: {es: "Interfaces de revisión y aprobación", en: "Review and approval interfaces"},
      detail: {
        es: "Creé tablas y cuadros de diálogo reutilizables con Vue y TypeScript. Junto con mi equipo, incorporé componentes de React en las pantallas de revisión y aprobación de documentos como parte de una migración gradual.",
        en: "I built reusable tables and dialogs with Vue and TypeScript. I also helped my team gradually adopt React by integrating components into the screens people use to review and approve documents.",
      },
    },
    {
      area: {es: "Validación de datos y reglas de negocio", en: "Data validation and business rules"},
      detail: {
        es: "Implementé un paso de revisión para que los usuarios puedan elegir y validar los datos antes de enviar una operación al ERP. Al corregir el cálculo del IVA, preparé migraciones reversibles y añadí pruebas de regresión para cubrir los casos afectados.",
        en: "I built a review step so users could select and validate data before posting transactions to an ERP. When I corrected a VAT calculation, I wrote reversible migrations and added regression tests for the affected cases.",
      },
    },
    {
      area: {es: "Sincronización entre plataformas", en: "Keeping systems in sync"},
      detail: {
        es: "Desarrollé integraciones mediante APIs y XML y programé en C# la sincronización de datos en ambos sentidos. También creé informes y exportaciones a Excel para que los usuarios pudieran analizar esos datos fuera de la aplicación.",
        en: "I connected applications through APIs and XML and developed two-way data synchronisation in C#. I also worked on reports and Excel exports so users could analyse their data outside the application.",
      },
    },
  ] satisfies Responsibility[],
} as const;

export const education: EducationItem[] = [
  {
    qualification: {es: "Grado en Ingeniería Informática", en: "Bachelor's Degree in Computer Engineering"},
    institution: "Universitat Oberta de Catalunya",
    period: {es: "Febrero 2026 — actualidad", en: "February 2026 — present"},
    detail: {
      es: "Formación en ingeniería de software, arquitectura, diseño de sistemas y fundamentos de informática.",
      en: "Focused on software engineering, architecture, systems design, and computer science fundamentals.",
    },
  },
  {
    qualification: {es: "CFGS Desarrollo de Aplicaciones Web", en: "Higher Diploma in Web Application Development"},
    institution: "Institut Escola del Treball",
    period: {es: "Noviembre 2022 — junio 2024", en: "November 2022 — June 2024"},
    detail: {
      es: "Desarrollo frontend y backend, bases de datos, Git, metodologías ágiles y diseño Mobile First.",
      en: "Frontend and backend development, databases, Git, agile methods, and Mobile First design.",
    },
  },
];

export const certifications = [
  "DevOps Culture and Mindset",
  "Using DevOps to Speed Up Time to Market",
  "Keeping Work Organized with DevOps",
  "Working With DevOps Mindset",
  "Introducing DevOps Concepts",
] as const;
