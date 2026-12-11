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
  academicPeriod: "2024–Sekarang",
  location: "Sidoarjo, Jawa Timur, Indonesia",
  locationShort: "Sidoarjo, Indonesia",
  email: "sandyahafiduddin03@gmail.com",
  githubUrl: "https://github.com/sandya0301",
  githubHandle: "@sandya0301",
  cvPath: "/CV-Sandya-Hafiduddin-Faristyo.pdf",
  tagline: "Designing meaningful experiences. Building digital solutions.",
  availabilityLabel: "Terbuka untuk peluang magang",
  hero: {
    eyebrow: "UI/UX DESIGN • WEB DEVELOPMENT",
    greetingPrefix: "Halo, saya",
    greetingName: "Sandya",
    subheadline:
      "Merancang antarmuka digital yang jelas dan mewujudkannya ke web.",
    description:
      "Siswa kelas XII SIJA di SMK Telkom Sidoarjo dengan ketertarikan pada UI/UX Design dan Front-End Web Development. Saya senang mengubah kebutuhan pengguna menjadi user flow yang terstruktur, prototype interaktif, dan tampilan web yang responsif.",
    primaryCta: {
      label: "Lihat Proyek",
      href: "#projects",
    },
    secondaryCta: {
      label: "Download CV",
      href: "/CV-Sandya-Hafiduddin-Faristyo.pdf",
    },
    metadata: [
      "Sidoarjo, Indonesia",
      "UI/UX Design & Web Development",
      "SMK Telkom Sidoarjo",
    ],
  },
  about: {
    sectionLabel: "01 / ABOUT",
    heading: "Tentang saya.",
    paragraphs: [
      "Saya adalah siswa kelas XII jurusan Sistem Informasi Jaringan dan Aplikasi (SIJA) di SMK Telkom Sidoarjo. Fokus utama saya berada di persimpangan UI/UX Design dan Web Development—mulai dari menyusun information architecture, merancang user flow, membuat wireframe & prototype, hingga memahami proses implementasinya ke website.",
      "Saya menikmati proses belajar melalui proyek nyata: membedah masalah pengguna, menyusun solusi yang terarah, merancang antarmuka yang nyaman dipakai, serta mengeksplorasi teknologi pendukung di balik sebuah produk digital.",
    ],
    facts: [
      {
        label: "Pendidikan",
        value: "SMK Telkom Sidoarjo — SIJA",
      },
      {
        label: "Domisili",
        value: "Sidoarjo, Indonesia",
      },
      {
        label: "Fokus Utama",
        value: "UI/UX Design & Front-End Development",
      },
    ] satisfies QuickFact[],
  },
  highlights: {
    sectionLabel: "04 / HIGHLIGHTS",
    heading: "Di luar layar.",
    description:
      "Pengalaman organisasi, kompetisi, dan sertifikasi yang melatih kedisiplinan, komunikasi, serta cara saya berkolaborasi dalam tim.",
    organizations: [
      {
        role: "Wakil Ketua Paskibra",
        organization: "SMK Telkom Sidoarjo",
        period: "2025–2026",
        summary:
          "Mendukung koordinasi organisasi, kedisiplinan tim, serta pelaksanaan latihan untuk kegiatan upacara sekolah maupun perlombaan.",
      },
    ] satisfies OrganizationItem[],
    achievements: [
      {
        title: "Finalis Web Development",
        event: "JYCC Jawa Timur",
        category: "Kompetisi Web",
      },
      {
        title: "Juara Perintis 1",
        event: "LKBB Pandawa",
        category: "Kompetisi Paskibra",
      },
      {
        title: "Juara Bina 2",
        event: "LKBB Sejati",
        category: "Kompetisi Paskibra",
      },
    ] satisfies AchievementItem[],
  },
  contact: {
    sectionLabel: "05 / CONTACT",
    heading: "Punya ide? Mari wujudkan bersama.",
    description:
      "Saya selalu terbuka untuk belajar, berkolaborasi, dan mengeksplorasi peluang magang di bidang UI/UX Design maupun Front-End Web Development.",
    ctaLabel: "Kirim Email",
  },
  navigation: [
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
} as const;
