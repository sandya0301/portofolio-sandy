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
  heading: "Tools & teknologi.",
  description:
    "Kumpulan tools dan teknologi yang saya gunakan serta eksplorasi di bidang UI/UX Design, Web Development, hingga sistem jaringan.",
} as const;

export const skillGroups: SkillGroup[] = [
  {
    id: "design-product",
    title: "Design & Product",
    exposure: "Used in Projects",
    summary:
      "Menyusun user flow, information architecture, wireframe, dan prototype antarmuka interaktif.",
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
      "Menerjemahkan rancangan desain menjadi halaman web yang terstruktur, responsif, dan fungsional.",
    items: ["HTML", "CSS", "JavaScript", "Laravel"],
  },
  {
    id: "systems-infrastructure",
    title: "Systems & Infrastructure",
    exposure: "Familiar With",
    summary:
      "Eksplorasi teknis melalui pembelajaran SIJA meliputi sistem operasi Linux, jaringan, dan mikrokontroler.",
    items: ["Linux", "Network Configuration", "ESP32", "MicroPython"],
  },
  {
    id: "cloud-database",
    title: "Cloud & Database Exploration",
    exposure: "Explored",
    summary:
      "Layanan cloud & database yang dipelajari dan dipetakan dalam perencanaan arsitektur website.",
    note: "Dieksplorasi dalam perencanaan arsitektur sistem dan praktikum, bukan klaim administrasi produksi tingkat lanjut.",
    items: ["Supabase", "PostgreSQL", "Cloudinary", "Cloudflare"],
  },
];
