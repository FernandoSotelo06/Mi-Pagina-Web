export type Locale = "es" | "en";

export type ProjectCategory = "web" | "fullstack" | "realtime";

export interface LocalizedText {
  es: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  featuredLabel: LocalizedText;
  imageSrc: string;
  imageAlt: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: string;
  bullets: LocalizedText[];
}

export interface SkillGroup {
  id: string;
  icon: "code" | "layout" | "chart" | "sparkles";
  title: LocalizedText;
  tags: string[];
}

export interface CertificationItem {
  id: string;
  icon: "award" | "book" | "languages";
  title: LocalizedText;
  description: LocalizedText;
}

export const PROFILE = {
  fullName: "Fernando Adrián Sotelo Afa",
  shortName: "Fernando Sotelo",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://fsot.me",
  email: "fsot4071@gmail.com",
  cvUrl: "/SOTELO_FERNANDO_CV.pdf",
  linkedinLabel: "Fernando Adrian Sotelo Afa",
  linkedinUrl: "https://www.linkedin.com/in/fernando-adrian-sotelo-afa",
  githubUser: "FernandoSotelo06",
  githubUrl: "https://github.com/FernandoSotelo06?tab=repositories",
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "dev",
    icon: "code",
    title: { es: "Desarrollo & Código", en: "Development & Code" },
    tags: ["TypeScript", "React", "Angular", "Node.js", "Java", "SQL", "Git", "GitHub"],
  },
  {
    id: "ux",
    icon: "layout",
    title: { es: "Diseño UI/UX", en: "UI/UX Design" },
    tags: ["Figma", "Design Systems", "Wireframing", "Prototipado", "Design Thinking"],
  },
  {
    id: "bi",
    icon: "chart",
    title: { es: "Datos & BI", en: "Data & BI" },
    tags: ["Power BI", "DAX", "Modelado de Datos", "Dashboards", "Requerimientos"],
  },
  {
    id: "ai",
    icon: "sparkles",
    title: { es: "IA & Agilidad", en: "AI & Agile" },
    tags: ["GitHub Copilot", "OpenCode", "AntiGravity", "Scrum", "Kanban"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "lac-group",
    category: "web",
    featuredLabel: { es: "Producción · Cliente Corporativo", en: "Production · Client Deployment" },
    imageSrc: "/projects/lac-group.jpg",
    imageAlt: {
      es: "Vista principal del sitio web corporativo LAC GROUP",
      en: "LAC GROUP corporate website homepage preview",
    },
    title: {
      es: "LAC GROUP — Plataforma Corporativa",
      en: "LAC GROUP — Corporate Platform",
    },
    summary: {
      es: "Sitio web corporativo desarrollado y desplegado en producción sobre el hosting y dominio del cliente (LAC GROUP) para sus áreas de logística, contabilidad y consultoría, con soporte bilingüe.",
      en: "Corporate website built and deployed to production on the client's hosting and domain (LAC GROUP) for logistics, accounting, and consulting divisions, featuring i18n.",
    },
    tags: ["HTML5", "Tailwind CSS", "JavaScript", "i18n", "Despliegue Web"],
    liveUrl: "https://lacgroup.com.pe/Home.html",
  },
  {
    id: "alimenta",
    category: "fullstack",
    featuredLabel: { es: "Proyecto en Equipo · Fullstack", en: "Team Project · Fullstack" },
    imageSrc: "/projects/alimenta.jpg",
    imageAlt: {
      es: "Pantalla de inicio de la plataforma de recetas saludables Alimenta",
      en: "Alimenta healthy recipe platform landing page",
    },
    title: {
      es: "Alimenta — Plataforma de Recetas",
      en: "Alimenta — Recipe & Nutrition App",
    },
    summary: {
      es: "Aplicación web fullstack desarrollada en equipo con Next.js, TypeScript, Express, PostgreSQL y Cloudinary para explorar, crear y guardar recetas por ingredientes, etiquetas y favoritos.",
      en: "Collaborative team web platform built with Next.js, TypeScript, Express, PostgreSQL, and Cloudinary to browse, publish, and save recipes by ingredients and tags.",
    },
    tags: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Cloudinary"],
    liveUrl: "https://alimenta.vercel.app",
    repoUrl: "https://github.com/FernandoSotelo06/Alimenta",
  },
  {
    id: "foro-ia-firebase",
    category: "realtime",
    featuredLabel: { es: "Tiempo Real · Firebase", en: "Real-Time · Firebase" },
    imageSrc: "/projects/ia-foro-firebase.jpg",
    imageAlt: {
      es: "Portal informativo sobre Inteligencia Artificial con foro en tiempo real conectado a Firebase",
      en: "Artificial Intelligence portal with a real-time forum powered by Firebase",
    },
    title: {
      es: "Portal de IA & Foro en Tiempo Real",
      en: "AI Portal & Real-Time Forum",
    },
    summary: {
      es: "Aplicación web interactiva con React, Vite y Firebase para divulgar fundamentos de Inteligencia Artificial junto a un foro de comentarios en tiempo real.",
      en: "Interactive web app built with React, Vite, and Firebase presenting Artificial Intelligence concepts paired with a real-time comment forum.",
    },
    tags: ["React", "Vite", "Firebase", "JavaScript", "EmailJS"],
    repoUrl: "https://github.com/FernandoSotelo06/Proyecto-js-firebase",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "zeytol",
    period: { es: "Jul 2025 — Oct 2025", en: "Jul 2025 — Oct 2025" },
    role: {
      es: "Practicante de UX/UI — Área de Diseño y Desarrollo de Software",
      en: "UX/UI Intern — Software Design & Development",
    },
    organization: "Zeytol Consultoría en Tecnología y Transformación Digital S.A.C.",
    bullets: [
      {
        es: "Diseñé flujos de usuario, wireframes y prototipos interactivos en Figma para productos digitales.",
        en: "Designed user flows, wireframes, and interactive prototypes in Figma for digital products.",
      },
      {
        es: "Coordiné entregas bajo marcos Scrum y tableros Kanban, alineando requerimientos entre diseño y desarrollo frontend.",
        en: "Coordinated deliverables under Scrum and Kanban boards, aligning design and frontend requirements.",
      },
      {
        es: "Construí y mantuve librerías de componentes y guías de estilo reutilizables; realicé pruebas de usabilidad básicas.",
        en: "Built and maintained reusable component libraries and style guides; ran usability testing and UI adjustments.",
      },
    ],
  },
  {
    id: "bilingual",
    period: { es: "Ene 2025 — Jun 2025", en: "Jan 2025 — Jun 2025" },
    role: {
      es: "Intérprete Médico de Inglés (Remoto)",
      en: "English Medical Interpreter (Remote)",
    },
    organization: "Bilingual",
    bullets: [
      {
        es: "Interpretación consecutiva remota (inglés — español) en tiempo real entre personal médico y pacientes.",
        en: "Real-time remote consecutive interpretation (English — Spanish) between healthcare providers and patients.",
      },
      {
        es: "Manejo riguroso de terminología técnica en salud y cumplimiento estricto de confidencialidad (HIPAA).",
        en: "Rigorous handling of medical terminology and strict adherence to HIPAA data confidentiality.",
      },
    ],
  },
  {
    id: "utp",
    period: { es: "2022 — En curso", en: "2022 — Present" },
    role: {
      es: "Estudiante de Ingeniería de Software — 10.º ciclo",
      en: "B.S. in Software Engineering — 10th cycle",
    },
    organization: "Universidad Tecnológica del Perú (UTP)",
    bullets: [
      {
        es: "Formación en ingeniería de software, algoritmia, bases de datos SQL, desarrollo web y metodologías ágiles.",
        en: "Coursework in software architecture, algorithms, SQL databases, web engineering, and agile methodologies.",
      },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "ibm",
    icon: "award",
    title: { es: "IBM Enterprise Design Thinking", en: "IBM Enterprise Design Thinking" },
    description: {
      es: "Co-Creator · Metodología centrada en el usuario para equipos ágiles.",
      en: "Co-Creator · User-centered methodology for agile product teams.",
    },
  },
  {
    id: "stem",
    icon: "book",
    title: { es: "Tutor STEM en Algorítmica", en: "STEM Algorithms Tutor" },
    description: {
      es: "Asesoría académica en programación a estudiantes universitarios y soporte técnico.",
      en: "Academic mentoring in programming logic for university students plus technical support.",
    },
  },
  {
    id: "english",
    icon: "languages",
    title: { es: "Inglés Nivel C1 (Avanzado)", en: "English Level C1 (Advanced)" },
    description: {
      es: "Comunicación técnica y profesional validada en interpretación médica bilingüe.",
      en: "Technical and professional fluency validated in bilingual medical interpretation.",
    },
  },
];
