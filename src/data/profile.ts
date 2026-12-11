export interface NavItem {
  label: string;
  href: string;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface OrganizationItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface AchievementItem {
  title: string;
  event: string;
  category: string;
}

export const profileData = {
  fullName: "Sandya Hafifuddin Faristyo",
  shortName: "Sandya",
  wordmark: "sandya",
  initials: "SF",
  professionalTitle: "UI/UX Designer & Web Development Enthusiast",
  school: "SMK Telkom Sidoarjo",
  program: "Sistem Informasi Jaringan dan Aplikasi (SIJA)",
  programShort: "SIJA",
  academicPeriod: "2024–Present",
  location: "Sidoarjo, East Java, Indonesia",
  locationShort: "Sidoarjo, Indonesia",
  email: "sandyahafiduddin03@gmail.com",
  githubUrl: "https://github.com/sandya0301",
  githubHandle: "@sandya0301",
  tagline: "Designing meaningful experiences. Building digital solutions.",
  availabilityLabel: "Open to internship opportunities",
  hero: {
    eyebrow: "UI/UX DESIGN • WEB DEVELOPMENT",
    greeting: "Hi, I'm Sandya.",
    subheadline: "I build thoughtful digital experiences.",
    description:
      "I'm an SIJA student at SMK Telkom Sidoarjo with an interest in UI/UX design and web development. I enjoy turning ideas and user needs into clear interfaces and meaningful digital solutions.",
    primaryCta: {
      label: "Explore Projects",
      href: "#projects",
    },
    secondaryCta: {
      label: "Get in Touch",
      href: "#contact",
    },
    metadata: [
      "Based in Sidoarjo, Indonesia",
      "UI/UX Design & Web Development",
      "SMK Telkom Sidoarjo",
    ],
  },
  about: {
    sectionLabel: "01 / ABOUT",
    heading: "A little about me.",
    paragraphs: [
      "Saya adalah siswa kelas XII jurusan Sistem Informasi Jaringan dan Aplikasi (SIJA) di SMK Telkom Sidoarjo. Saya memiliki ketertarikan pada UI/UX Design dan Web Development, terutama dalam merancang struktur informasi, menyusun user flow, membuat prototipe, serta memahami proses implementasinya ke dalam website.",
      "Saya menikmati proses belajar melalui proyek nyata, mulai dari memahami masalah, menyusun solusi, merancang antarmuka, hingga mengeksplorasi teknologi yang mendukung sebuah produk digital.",
    ],
    facts: [
      {
        label: "Education",
        value: "SMK Telkom Sidoarjo — SIJA",
      },
      {
        label: "Location",
        value: "Sidoarjo, Indonesia",
      },
      {
        label: "Focus",
        value: "UI/UX Design & Front-End Development",
      },
    ] satisfies QuickFact[],
  },
  highlights: {
    sectionLabel: "04 / HIGHLIGHTS",
    heading: "Beyond the screen.",
    description:
      "Experiences in student leadership and competitions that shape how I collaborate, communicate, and stay disciplined.",
    organizations: [
      {
        role: "Wakil Ketua Paskibra",
        organization: "SMK Telkom Sidoarjo",
        period: "2025–2026",
        summary:
          "Supporting organizational coordination, team discipline, and training execution across school ceremonial and competition activities.",
      },
    ] satisfies OrganizationItem[],
    achievements: [
      {
        title: "Finalis Web Development",
        event: "JYCC Jawa Timur",
        category: "Web Development Competition",
      },
      {
        title: "Juara Perintis 1",
        event: "LKBB Pandawa",
        category: "Paskibra Competition",
      },
      {
        title: "Juara Bina 2",
        event: "LKBB Sejati",
        category: "Paskibra Competition",
      },
    ] satisfies AchievementItem[],
  },
  contact: {
    sectionLabel: "05 / CONTACT",
    heading: "Have an idea? Let's make it happen.",
    description:
      "I'm always open to learning, collaborating, and exploring new opportunities in UI/UX Design and Web Development.",
    ctaLabel: "Let's Talk",
  },
  navigation: [
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
} as const;
