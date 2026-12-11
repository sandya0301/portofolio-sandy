export type ExposureLabel =
  | "Used in Projects"
  | "Familiar With"
  | "Explored";

export interface SkillGroup {
  id: string;
  title: string;
  exposure: ExposureLabel;
  summary: string;
  note?: string;
  items: string[];
}

export const skillsSectionCopy = {
  sectionLabel: "03 / TOOLKIT",
  heading: "Tools I work with.",
  description:
    "A collection of tools and technologies I use or explore across design, web development, and technical projects.",
} as const;

export const skillGroups: SkillGroup[] = [
  {
    id: "design-product",
    title: "Design & Product",
    exposure: "Used in Projects",
    summary:
      "Structuring user flows, organizing information architecture, and crafting interactive interface prototypes.",
    items: [
      "UI/UX Design",
      "Wireframing",
      "Prototyping",
      "User Flow",
      "Information Architecture",
      "Figma",
      "FigCraft",
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    exposure: "Used in Projects",
    summary:
      "Translating digital layouts into structured, responsive web pages and exploring web application frameworks.",
    items: ["HTML", "CSS", "JavaScript", "Laravel"],
  },
  {
    id: "systems-infrastructure",
    title: "Systems & Infrastructure",
    exposure: "Familiar With",
    summary:
      "Hands-on technical exploration through SIJA coursework covering operating systems, networking, and microcontrollers.",
    items: ["Linux", "Network Configuration", "ESP32", "MicroPython"],
  },
  {
    id: "cloud-database",
    title: "Cloud & Database Exploration",
    exposure: "Explored",
    summary:
      "Services studied and mapped during website architecture planning and cloud deployment labs.",
    note: "Explored through system architecture planning and technical coursework rather than production administration.",
    items: ["Supabase", "PostgreSQL", "Cloudinary", "Cloudflare"],
  },
];
