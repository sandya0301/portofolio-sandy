export type FeaturedProjectSlug = "safetylog" | "jhic" | "skomda";

export interface CaseStudyDecision {
  title: string;
  detail: string;
}

export interface CaseStudyStep {
  phase: string;
  title: string;
  description: string;
}

export interface ProjectGalleryItem {
  src: string;
  role: string;
  title: string;
  caption: string;
  orientation: "landscape" | "portrait";
}

export interface FeaturedProject {
  slug: FeaturedProjectSlug;
  number: string;
  name: string;
  fullTitle: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  status: "Concept / Prototype" | "Design / Redesign" | "Architecture Planning";
  previewLabel: "Concept Preview" | "Redesign Preview" | "Architecture Concept";
  toolsLabel: "Tools" | "Technologies";
  tools: string[];
  contributions: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  imagePath?: string;
  imagePresentation?: "landscape" | "mobile-frame";
  imagePosition?: "top" | "center";
  gallery?: ProjectGalleryItem[];
  caseStudy: {
    overview: string;
    background: string;
    problemContext: string;
    goals: string[];
    roleSummary: string;
    process: CaseStudyStep[];
    decisions: CaseStudyDecision[];
    statusNote: string;
    reflection: string;
  };
}

export interface AdditionalExploration {
  name: string;
  repoName: string;
  category: string;
  status: string;
  shortDescription: string;
  description: string;
  contributions: string[];
  technologies: string[];
  githubUrl: string;
  imagePath?: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "safetylog",
    number: "01",
    name: "SafetyLog",
    fullTitle: "SafetyLog — Platform Digital K3 & Keandalan Mesin Industri",
    category: "Digital Product Design / Industrial Safety",
    shortDescription:
      "Konsep platform digital K3 & keandalan mesin industri dengan Dashboard Supervisor, Ruang Kerja Pelapor, serta fitur Pindai QR Mesin.",
    detailedDescription:
      "SafetyLog merupakan konsep platform digital yang dirancang untuk mendukung keselamatan kerja (K3) dan keandalan mesin di lingkungan manufaktur. Perancangan mencakup alur pelaporan cepat berbasis scan QR untuk operator lapangan hingga dashboard monitoring untuk supervisor dan manajemen.",
    status: "Concept / Prototype",
    previewLabel: "Concept Preview",
    toolsLabel: "Tools",
    tools: ["Figma", "FigCraft"],
    liveUrl: "https://safetylog.up.railway.app/login",
    liveLabel: "Buka SafetyLog",
    imagePath: "/images/projects/safetylog-supervisor.png",
    imagePresentation: "landscape",
    imagePosition: "top",
    gallery: [
      {
        src: "/images/projects/safetylog-supervisor.png",
        role: "Supervisor View • Desktop",
        title: "Dashboard Keandalan & K3",
        caption:
          "Menyajikan ringkasan kasus terbuka, tindakan terlambat, deteksi mesin berulang dalam 90 hari, tombol Ringkasan AI, serta grafik distribusi kasus per mesin dan kategori.",
        orientation: "landscape",
      },
      {
        src: "/images/projects/safetylog-pelapor.png",
        role: "Pelapor View • Mobile",
        title: "Ruang Kerja Pelapor",
        caption:
          "Antarmuka mobile-first bagi pekerja lapangan untuk langsung mengakses tombol + Lapor Masalah Baru, memantau laporan aktif, tindakan PIC, dan riwayat laporan terbaru.",
        orientation: "portrait",
      },
      {
        src: "/images/projects/safetylog-qr.jpg",
        role: "Field Input • Mobile",
        title: "Pindai QR Mesin",
        caption:
          "Fitur auto-scan kamera ke stiker QR mesin agar identifikasi aset lebih cepat dan akurat, dilengkapi opsi unggah foto QR serta fallback Pilih Mesin Manual bila stiker rusak.",
        orientation: "portrait",
      },
    ],
    contributions: [
      "Perencanaan konsep produk & alur multi-role (Pelapor & Supervisor)",
      "Perancangan fitur inti (Pindai QR Mesin, Ruang Kerja Pelapor, Dashboard K3)",
      "Penyusunan information architecture & struktur navigasi",
      "Perancangan UI desktop & mobile yang responsif",
      "Pengembangan prototype interaktif menggunakan Figma & FigCraft",
    ],
    caseStudy: {
      overview:
        "SafetyLog adalah konsep platform digital untuk membantu pelaporan keselamatan kerja (K3) dan pemantauan keandalan mesin di industri manufaktur—menghubungkan operator lapangan (Pelapor) melalui alur Pindai QR Mesin dengan pihak Supervisor melalui Dashboard K3.",
      background:
        "Lingkungan manufaktur membutuhkan alur pelaporan kondisi mesin dan potensi bahaya K3 yang cepat di lapangan sekaligus mudah dipantau oleh supervisor. Proyek ini dirancang untuk menyatukan kebutuhan pencatatan lapangan yang ringkas (mobile) dengan visibilitas pemantauan kasus berulang di level manajemen (desktop).",
      problemContext:
        "Pencatatan insiden atau abnormalitas mesin secara manual sering membuat kode mesin keliru dicatat, tindak lanjut terlambat, dan pola kerusakan berulang sulit terlihat. Tantangan utamanya adalah menjaga proses lapor tetap cepat dalam beberapa ketukan sambil menyajikan ringkasan prioritas yang jelas bagi supervisor.",
      goals: [
        "Memisahkan ruang kerja Pelapor (mobile, aksi cepat + Pindai QR Mesin) dan Supervisor (dashboard monitoring & audit) secara tegas.",
        "Mengurangi kesalahan identifikasi mesin melalui auto-scan QR dengan fallback manual bila stiker QR rusak.",
        "Menyajikan ringkasan kasus terbuka, tindakan terlambat, dan mesin dengan masalah berulang agar mudah dipindai supervisor.",
      ],
      roleSummary:
        "Berperan dalam perencanaan konsep produk, pemetaan fitur multi-peran, penyusunan information architecture, perancangan UI untuk tampilan Pelapor (mobile) dan Supervisor (desktop), serta pembuatan prototype interaktif di Figma dan FigCraft.",
      process: [
        {
          phase: "01",
          title: "Concept & Role Framing",
          description:
            "Memetakan perbedaan kebutuhan informasi antara operator lapangan (Pelapor) yang butuh input cepat dan Supervisor yang butuh pantauan status menyeluruh.",
        },
        {
          phase: "02",
          title: "Feature & Information Structure",
          description:
            "Menyusun alur Pindai QR Mesin → formulir laporan → antrean kasus → Dashboard K3 dengan indikator mesin berulang dan log audit.",
        },
        {
          phase: "03",
          title: "UI Design & Interactive Prototype",
          description:
            "Merancang komponen UI ber-kontras tinggi untuk lingkungan kerja operasional (aksen oranye-amber untuk aksi kritis, badge status jelas) di Figma dan FigCraft.",
        },
      ],
      decisions: [
        {
          title: "QR Auto-Scan dengan Fallback Manual",
          detail:
            "Di layar Pindai QR Mesin, kamera langsung memindai otomatis agar operator tidak perlu mengetik kode mesin, namun tetap disediakan opsi Unggah QR dan Pilih Mesin Manual untuk kondisi stiker rusak di pabrik.",
        },
        {
          title: "Action-First di Ruang Kerja Pelapor",
          detail:
            "Menempatkan tombol utama '+ Lapor Masalah Baru' tepat di bagian atas layar mobile diikuti ringkasan laporan aktif dan status kasus terbaru.",
        },
        {
          title: "Visualisasi Pola Kerusakan di Dashboard Supervisor",
          detail:
            "Menampilkan indikator Kasus per Mesin (dengan penanda 'Berulang' untuk ambang ≥ 3 kasus/90 hari) dan Kasus per Kategori agar supervisor cepat menentukan prioritas perbaikan.",
        },
      ],
      statusNote:
        "Status saat ini: Concept / Prototype (dengan tautan preview aplikasi uji coba di Railway). SafetyLog merupakan konsep produk dan prototype yang dikembangkan untuk eksplorasi desain, bukan klaim implementasi produksi massal di pabrik.",
      reflection:
        "Melalui SafetyLog, saya belajar merancang dua antarmuka yang saling terhubung namun memiliki konteks penggunaan berbeda: kecepatan input di perangkat mobile untuk pelapor, dan kejelasan analisis data di desktop untuk supervisor.",
    },
  },
  {
    slug: "jhic",
    number: "02",
    name: "JHIC",
    fullTitle: "JHIC — Redesign Website Resmi SMK Telkom Sidoarjo",
    category: "UI/UX Design / Education Platform",
    shortDescription:
      "Proyek redesign website resmi SMK Telkom Sidoarjo untuk merapikan beranda, navigasi, dan arsitektur informasi bagi 4 audiens utama.",
    detailedDescription:
      "JHIC merupakan proyek perancangan ulang (redesign) website resmi SMK Telkom Sidoarjo untuk ajang Jagoan Hosting Innovation Competition (JHIC). Pekerjaan berfokus pada penataan ulang tampilan beranda, sitemap, struktur navigasi, dan information architecture agar kebutuhan siswa, orang tua, calon siswa PPDB, dan mitra industri tersaji lebih rapi.",
    status: "Design / Redesign",
    previewLabel: "Redesign Preview",
    toolsLabel: "Tools",
    tools: ["Figma"],
    imagePath: "/images/projects/JHIC.png",
    imagePresentation: "landscape",
    imagePosition: "top",
    contributions: [
      "Redesign tampilan website resmi SMK Telkom Sidoarjo",
      "Penyusunan sitemap & struktur navigasi multi-audiens",
      "Penataan ulang information architecture halaman beranda",
      "Eksplorasi user journey untuk siswa, orang tua, PPDB & mitra industri",
    ],
    caseStudy: {
      overview:
        "JHIC adalah proyek redesign website resmi SMK Telkom Sidoarjo yang dirancang untuk menyegarkan tampilan beranda sekaligus menata ulang sitemap, struktur navigasi, dan information architecture agar mampu melayani empat kelompok audiens sekolah secara jelas.",
      background:
        "Website resmi SMK Telkom Sidoarjo berperan penting sebagai gerbang informasi digital sekolah bagi siswa aktif, orang tua, calon siswa baru (PPDB), serta mitra industri (TeFa & kerja sama). Redesign ini dilakukan dengan tetap menjaga identitas visual khas Telkom Schools (merah-putih dan karakter sekolah digital) agar tetap autentik sebagai pembaruan website sekolah, bukan brand baru.",
      problemContext:
        "Karena satu website sekolah harus melayani banyak kelompok pengunjung dengan tujuan berbeda, menu navigasi dan konten beranda mudah terasa padat. Tanpa hierarki visual dan arsitektur informasi yang rapi, calon siswa kesulitan mencari info PPDB atau Trial Class, sementara orang tua dan mitra industri membutuhkan jalur informasi yang langsung mudah ditemukan.",
      goals: [
        "Merancang ulang beranda website SMK Telkom Sidoarjo agar langsung menyampaikan profil unggulan sekolah (tagline, statistik jurusan, siswa aktif, alumni, dan CTA utama).",
        "Menyusun sitemap dan menu navigasi (Beranda, Tentang Kami, Program, Informasi, TeFa, Trial Class, PPDB) yang terstruktur dan mudah dipindai.",
        "Memetakan user journey yang jelas bagi siswa, orang tua, calon siswa baru, dan mitra industri tanpa menghilangkan identitas asli sekolah.",
      ],
      roleSummary:
        "Bertanggung jawab pada eksplorasi user journey lintas audiens, penyusunan sitemap, penataan struktur navigasi, information architecture, serta perancangan ulang tampilan website SMK Telkom Sidoarjo menggunakan Figma.",
      process: [
        {
          phase: "01",
          title: "Audience & Journey Mapping",
          description:
            "Mengidentifikasi kebutuhan utama empat pengunjung website SMK Telkom Sidoarjo: siswa aktif, orang tua, calon siswa PPDB, dan mitra industri.",
        },
        {
          phase: "02",
          title: "Sitemap & Navigation Restructuring",
          description:
            "Merapikan kategori menu utama pada navbar floating serta menyusun prioritas informasi dari atas ke bawah (hero, profil, program keahlian, berita).",
        },
        {
          phase: "03",
          title: "Homepage Visual Redesign",
          description:
            "Mendesain ulang tampilan beranda di Figma dengan mempertahankan identitas warna merah khas SMK Telkom Sidoarjo, tipografi bersih, dan CTA 'Jelajahi Lebih Lanjut' serta 'Unduh Informasi'.",
        },
      ],
      decisions: [
        {
          title: "Mempertahankan Identitas Resmi SMK Telkom Sidoarjo",
          detail:
            "Redesign tetap menghormati warna korporat merah-putih dan citra siswa SMK Telkom Sidoarjo sehingga hasil rancangan terasa langsung relevan untuk website institusi aslinya.",
        },
        {
          title: "Hero Beranda yang Informatif di Layar Pertama",
          detail:
            "Menggabungkan headline utama 'Sekolah Tangguh, Berakhlak, & Berwawasan Digital', tombol aksi jelas, serta blok angka kunci (2 Jurusan, 840+ Siswa Aktif, 1372+ Alumni) agar kredibilitas sekolah langsung terbaca.",
        },
        {
          title: "Navigasi Ringkas untuk Akses Cepat",
          detail:
            "Menempatkan jalur penting seperti TeFa, Trial Class, PPDB, switcher bahasa ID/EN, dan tombol Unduh Informasi dalam satu navbar atas yang rapi.",
        },
      ],
      statusNote:
        "Status saat ini: Design / Redesign (Quarter Finalist Web Development — JHIC 2026). Fokus pekerjaan adalah perancangan ulang UI/UX, sitemap, dan information architecture website SMK Telkom Sidoarjo, bukan klaim bahwa seluruh fitur backend sudah berjalan di production.",
      reflection:
        "Melalui proyek redesign website SMK Telkom Sidoarjo ini, saya belajar bahwa desain ulang yang baik tidak sekadar mengganti tampilan, melainkan membenahi struktur navigasi dan alur informasi agar setiap pengunjung cepat menemukan apa yang mereka cari.",
    },
  },
  {
    slug: "skomda",
    number: "03",
    name: "Skomda",
    fullTitle: "Skomda — Perencanaan Arsitektur Infrastruktur Website",
    category: "Website Infrastructure / System Architecture",
    shortDescription:
      "Eksplorasi perencanaan arsitektur infrastruktur website sekolah modern menggunakan Cloudflare, Cloudinary, dan Supabase/PostgreSQL.",
    detailedDescription:
      "Skomda merupakan eksplorasi perencanaan arsitektur infrastruktur website sekolah dengan mempertimbangkan kebutuhan database, penyimpanan media, deployment, keamanan, dan skalabilitas layanan pendukung melalui Cloudflare, Cloudinary, serta Supabase/PostgreSQL.",
    status: "Architecture Planning",
    previewLabel: "Architecture Concept",
    toolsLabel: "Technologies",
    tools: ["Supabase", "PostgreSQL", "Cloudinary", "Cloudflare"],
    imagePath: "/images/projects/skomda-architecture.png",
    imagePresentation: "landscape",
    imagePosition: "center",
    contributions: [
      "Perencanaan arsitektur infrastruktur website",
      "Dokumentasi alur layanan & pembagian layer sistem",
      "Evaluasi teknologi (Cloudflare, Cloudinary, Supabase/PostgreSQL)",
      "Eksplorasi arsitektur pendukung ekosistem digital sekolah",
    ],
    caseStudy: {
      overview:
        "Skomda adalah eksplorasi perencanaan dan dokumentasi arsitektur infrastruktur untuk mendukung ekosistem website sekolah modern (termasuk konten interaktif & media berat seperti ruang pameran virtual TelkomVerse), dengan memetakan integrasi Cloudflare, Cloudinary, dan Supabase/PostgreSQL.",
      background:
        "Website institusi pendidikan modern semakin kaya akan aset visual, dokumentasi kegiatan, hingga konten interaktif. Proyek ini mengeksplorasi bagaimana pemisahan peran antar-layanan cloud dapat direncanakan sejak awal agar website tetap cepat, aman, dan mudah dikelola.",
      problemContext:
        "Menempatkan database, penyimpanan file media berukuran besar, dan lapisan aplikasi tanpa pemisahan tanggung jawab berisiko membuat beban server tinggi saat trafik melonjak (misalnya saat masa PPDB atau pameran karya). Diperlukan pemetaan arsitektur yang jelas sebelum masuk tahap pengembangan penuh.",
      goals: [
        "Mengevaluasi kombinasi layanan modern untuk kebutuhan relational database, media delivery, dan lapisan edge security.",
        "Menyusun dokumentasi pemisahan layer antara edge/CDN (Cloudflare), aplikasi web, penyimpanan media (Cloudinary), dan database (Supabase/PostgreSQL).",
        "Memahami bagaimana keputusan infrastruktur di balik layar berdampak langsung pada kecepatan dan pengalaman pengguna akhir.",
      ],
      roleSummary:
        "Melakukan eksplorasi system architecture, evaluasi peran teknologi (Cloudflare, Cloudinary, Supabase/PostgreSQL), serta penyusunan dokumentasi perencanaan infrastruktur website.",
      process: [
        {
          phase: "01",
          title: "Identifikasi Kebutuhan Sistem",
          description:
            "Memetakan kebutuhan teknis utama website sekolah: data akademik/konten terstruktur, distribusi aset visual & media interaktif, serta perlindungan trafik.",
        },
        {
          phase: "02",
          title: "Evaluasi Layer & Layanan",
          description:
            "Mengevaluasi peran Cloudflare untuk DNS/edge caching, Cloudinary untuk optimasi & delivery media, serta Supabase berbasis PostgreSQL untuk data relasional.",
        },
        {
          phase: "03",
          title: "Pemetaan & Dokumentasi Arsitektur",
          description:
            "Mendokumentasikan relasi antar-layanan sebagai referensi perencanaan teknis sebelum implementasi produksi.",
        },
      ],
      decisions: [
        {
          title: "Pemisahan Penyimpanan Media via Cloudinary",
          detail:
            "Memisahkan aset gambar dan media dari penyimpanan utama aplikasi agar pengiriman aset visual lebih ringan dan teroptimasi otomatis.",
        },
        {
          title: "Data Relasional Terkelola via Supabase & PostgreSQL",
          detail:
            "Mengeksplorasi PostgreSQL pada ekosistem Supabase untuk menjaga konsistensi struktur data konten website sekolah.",
        },
        {
          title: "Lapisan Edge & Keamanan Dasar via Cloudflare",
          detail:
            "Memosisikan Cloudflare di depan aplikasi untuk membantu pengelolaan DNS, caching konten statis, dan mitigasi dasar trafik.",
        },
      ],
      statusNote:
        "Status saat ini: Architecture Planning. Visual ruang pameran virtual 3D (TelkomVerse) menampilkan konteks eksplorasi ekosistem digital sekolah, sementara studi kasus ini berfokus pada perencanaan dan dokumentasi arsitektur infrastrukturnya—bukan klaim seluruh infrastruktur telah berjalan penuh di production.",
      reflection:
        "Eksplorasi ini melatih saya untuk tidak hanya melihat website dari sisi tampilan antarmuka, tetapi juga memahami arsitektur sistem di balik layar yang menjaga performa dan pengalaman pengguna.",
    },
  },
];

export const moreExplorations: AdditionalExploration[] = [
  {
    name: "Siaga Bencana",
    repoName: "sandya0301/siaga-bencana",
    category: "Web Application Exploration",
    status: "GitHub Repository",
    shortDescription:
      "Platform monitoring & pelaporan bencana Indonesia berbasis Laravel dengan peta interaktif Leaflet.js.",
    description:
      "Eksplorasi aplikasi web pemantauan dan pelaporan kejadian bencana berbasis Laravel dengan visualisasi peta interaktif menggunakan Leaflet.js dan OpenStreetMap, dilengkapi modul laporan warga, halaman edukasi, serta pengelolaan data melalui SQLite.",
    contributions: [
      "Perancangan antarmuka halaman utama & alur pelaporan",
      "Implementasi tampilan Blade & Tailwind CSS",
      "Eksplorasi integrasi peta interaktif Leaflet.js & OpenStreetMap",
    ],
    technologies: [
      "Laravel",
      "PHP",
      "Blade",
      "Tailwind CSS",
      "SQLite",
      "Leaflet.js",
      "OpenStreetMap",
    ],
    githubUrl: "https://github.com/sandya0301/siaga-bencana",
    imagePath: "/images/projects/Siaga-Bencana.jpeg",
  },
  {
    name: "TaniPintar — UKL Web Project",
    repoName: "sandya0301/projek_ukl",
    category: "School Competency Project",
    status: "Coursework Implementation",
    shortDescription:
      "Website informasi pertanian digital, panduan musim tanam, dan konsultasi berbasis peran.",
    description:
      "Proyek evaluasi kompetensi sekolah (UKL) berupa website informasi pertanian digital yang mencakup panduan tanam, manajemen data pengguna (CRUD admin), serta halaman konsultasi antara pengguna dan konsultan pertanian.",
    contributions: [
      "Perancangan layout halaman web informasi & panduan tanam",
      "Implementasi halaman multi-role (user, konsultan, admin CRUD)",
      "Styling antarmuka responsif menggunakan HTML & CSS",
    ],
    technologies: ["PHP", "HTML", "CSS"],
    githubUrl: "https://github.com/sandya0301/projek_ukl",
  },
];

export function getFeaturedProjectBySlug(
  slug: string
): FeaturedProject | undefined {
  return featuredProjects.find((project) => project.slug === slug);
}

export function getNextFeaturedProject(
  currentSlug: FeaturedProjectSlug
): FeaturedProject {
  const index = featuredProjects.findIndex(
    (project) => project.slug === currentSlug
  );
  const nextIndex = (index + 1) % featuredProjects.length;
  return featuredProjects[nextIndex];
}
