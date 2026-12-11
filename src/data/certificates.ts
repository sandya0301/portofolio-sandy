export interface CertificateItem {
  id: string;
  title: string;
  credential: string;
  issuer: string;
  date: string;
  category: string;
  imagePath: string;
  orientation: "landscape" | "portrait";
}

export const certificates: CertificateItem[] = [
  {
    id: "jhic-2026",
    title: "Jagoan Hosting Innovation Competition (JHIC) 2026",
    credential: "Quarter Finalist — Web Development",
    issuer: "Jagoan Hosting & Komdigi",
    date: "2026",
    category: "Web Competition",
    imagePath: "/images/sertif/JHIC.jpg",
    orientation: "landscape",
  },
  {
    id: "azure-ai-900",
    title: "Preparation Course for Azure AI Fundamentals (AI-900)",
    credential: "Certificate of Completion",
    issuer: "Microsoft elevAIte & Komdigi",
    date: "Sep 2025",
    category: "Cloud & AI",
    imagePath: "/images/sertif/Azure-Ai.jpeg",
    orientation: "landscape",
  },
  {
    id: "polri-ctf-2026",
    title: "Polri CTF — Kapolri Cup 2026",
    credential: "Participant — Capture The Flag",
    issuer: "Polri CTF 2026",
    date: "Aug 2026",
    category: "Cyber Security",
    imagePath: "/images/sertif/Polri-CTF.jpg",
    orientation: "portrait",
  },
  {
    id: "isqo-2025",
    title: "International Science Qualification Olympiad (ISQO) 2025",
    credential: "Finalist — Top 100 Nilai Tertinggi (Matematika)",
    issuer: "EduExpo & ILTI",
    date: "Sep 2025",
    category: "Academic Olympiad",
    imagePath: "/images/sertif/Olimpiade.jpeg",
    orientation: "portrait",
  },
  {
    id: "ejsls-2026",
    title: "East Java Student Leader Summit 2026",
    credential: "Participant — Student Leadership",
    issuer: "Telkom University Surabaya",
    date: "May 2026",
    category: "Leadership",
    imagePath: "/images/sertif/EJSLS.jpg",
    orientation: "landscape",
  },
  {
    id: "syc-2025",
    title: "SYC (Skomda Youth Collaboration)",
    credential: "Piagam Penghargaan — Peserta",
    issuer: "SMK Telkom Sidoarjo",
    date: "Mar 2025",
    category: "Collaboration",
    imagePath: "/images/sertif/SYC.jpeg",
    orientation: "landscape",
  },
  {
    id: "cyber-security-2024",
    title: "Pelatihan Cyber Security Awareness",
    credential: "Sertifikat Kelulusan",
    issuer: "Yayasan Pendidikan Telkom & Telkom Indonesia",
    date: "Jul 2024",
    category: "Cyber Security",
    imagePath: "/images/sertif/Cyber Security.jpeg",
    orientation: "landscape",
  },
];
