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
    fullTitle: "SafetyLog — Industrial Safety & Machine Reliability Concept",
    category: "Digital Product Design / Industrial Safety",
    shortDescription:
      "A digital platform concept designed to support workplace safety and machine reliability in manufacturing environments.",
    detailedDescription:
      "SafetyLog merupakan konsep platform digital yang dirancang untuk mendukung keselamatan kerja dan keandalan mesin di industri manufaktur. Proses perancangan berfokus pada kebutuhan pengguna manajemen, struktur informasi, rancangan fitur, dan antarmuka aplikasi mobile.",
    status: "Concept / Prototype",
    previewLabel: "Concept Preview",
    toolsLabel: "Tools",
    tools: ["Figma", "FigCraft"],
    liveUrl: "https://safetylog.up.railway.app/login",
    liveLabel: "Open SafetyLog",
    imagePath: "/images/projects/safetylog-login.jpg",
    imagePresentation: "mobile-frame",
    contributions: [
      "Product concept planning",
      "Feature planning",
      "Information structure",
      "Mobile UI design",
      "Prototype development",
    ],
    caseStudy: {
      overview:
        "SafetyLog adalah eksplorasi konsep produk digital berbentuk prototipe aplikasi mobile yang dirancang untuk membantu pencatatan keselamatan kerja (K3) serta pemantauan keandalan mesin pada lingkungan manufaktur.",
      background:
        "Lingkungan industri manufaktur membutuhkan alur pelaporan kondisi mesin dan insiden keselamatan yang cepat, terstruktur, serta mudah dipantau oleh pihak manajemen. Proyek ini dimulai sebagai eksplorasi perancangan produk untuk menyatukan pencatatan inspeksi lapangan dan visibilitas manajemen dalam satu antarmuka mobile yang ringkas.",
      problemContext:
        "Pencatatan kondisi mesin dan laporan keselamatan yang tersebar atau tidak memiliki hierarki informasi yang jelas dapat memperlambat tindak lanjut manajemen. Tantangan utama dalam perancangan ini adalah menyusun struktur informasi yang tidak membebani pengguna di lapangan namun tetap menyajikan ringkasan status yang jelas bagi pengawas dan manajemen.",
      goals: [
        "Menyusun struktur informasi yang memisahkan pelaporan insiden, inspeksi mesin, dan ringkasan status secara jelas.",
        "Merancang antarmuka aplikasi mobile dengan hierarki visual yang mudah dipindai dalam situasi kerja operasional.",
        "Membangun prototipe interaktif untuk memvalidasi alur navigasi utama dari pencatatan hingga pemantauan.",
      ],
      roleSummary:
        "Berperan dalam perencanaan konsep produk, pemetaan fitur utama, penyusunan struktur informasi, perancangan antarmuka mobile, hingga pembuatan prototipe interaktif menggunakan Figma dan FigCraft.",
      process: [
        {
          phase: "01",
          title: "Concept & User Need Framing",
          description:
            "Mengidentifikasi kebutuhan informasi utama bagi sisi manajemen dan operasional terkait keselamatan kerja serta kondisi keandalan mesin.",
        },
        {
          phase: "02",
          title: "Feature & Information Structure",
          description:
            "Mengelompokkan modul fitur ke dalam alur pelaporan, daftar status mesin, riwayat pengecekan, dan ringkasan prioritas tindak lanjut.",
        },
        {
          phase: "03",
          title: "Mobile Interface & Prototype Design",
          description:
            "Merancang komponen UI mobile dengan penekanan kontras status, keterbacaan label, serta alur klik prototipe yang konsisten di Figma dan FigCraft.",
        },
      ],
      decisions: [
        {
          title: "Clear Status Signaling Without Visual Clutter",
          detail:
            "Menggunakan indikator teks eksplisit berdampingan dengan aksen warna terstruktur agar status mesin atau laporan keselamatan langsung dikenali tanpa bergantung pada warna semata.",
        },
        {
          title: "Action-First Mobile Hierarchy",
          detail:
            "Menempatkan ringkasan kondisi kritis dan akses pelaporan cepat pada area jangkauan utama layar mobile untuk meminimalkan langkah navigasi.",
        },
        {
          title: "Management-Oriented Information Grouping",
          detail:
            "Menyusun kartu informasi agar pengawas atau manajemen dapat langsung melihat keterkaitan antara riwayat pengecekan mesin dan catatan keselamatan kerja.",
        },
      ],
      statusNote:
        "Status saat ini: Concept / Prototype. SafetyLog merupakan konsep produk dan prototipe desain antarmuka mobile, bukan aplikasi production yang telah diimplementasikan di perusahaan.",
      reflection:
        "Proyek ini memperkuat pemahaman saya dalam menerjemahkan konteks operasional yang kompleks menjadi struktur informasi mobile yang rapi, terarah, dan berfokus pada kejelasan keputusan pengguna.",
    },
  },
  {
    slug: "jhic",
    number: "02",
    name: "JHIC",
    fullTitle: "JHIC — Digital School Ecosystem Website Redesign",
    category: "UI/UX Design / Education Platform",
    shortDescription:
      "A digital school ecosystem redesign focused on connecting students, parents, prospective students, and industry partners.",
    detailedDescription:
      "JHIC merupakan perancangan ulang ekosistem digital sekolah berbasis website. Pekerjaan mencakup penyusunan sitemap, struktur navigasi, dan arsitektur informasi untuk menghubungkan kebutuhan siswa, orang tua, calon siswa, serta mitra industri dalam satu platform digital.",
    status: "Design / Redesign",
    previewLabel: "Redesign Preview",
    toolsLabel: "Tools",
    tools: ["Figma"],
    imagePath: "/images/projects/JHIC.png",
    imagePresentation: "landscape",
    imagePosition: "top",
    contributions: [
      "Website redesign",
      "Sitemap",
      "Navigation structure",
      "Information architecture",
      "User journey exploration",
    ],
    caseStudy: {
      overview:
        "JHIC adalah proyek perancangan ulang (redesign) ekosistem website sekolah yang berfokus pada penataan ulang arsitektur informasi, sitemap, dan alur navigasi agar mampu melayani empat kelompok pengguna berbeda secara selaras.",
      background:
        "Website ekosistem sekolah tidak hanya berfungsi sebagai halaman profil, tetapi juga menjadi titik temu informasi bagi siswa aktif, orang tua, calon siswa baru, dan mitra industri. Redesign ini tetap mempertahankan identitas sekolah yang sudah ada sambil memperbarui struktur penyajian kontennya agar lebih terorganisir.",
      problemContext:
        "Ketika satu platform pendidikan harus melayani banyak audiens sekaligus, navigasi sering menjadi terlalu padat dan membingungkan. Tanpa arsitektur informasi yang tegas, calon siswa kesulitan menemukan informasi pendaftaran, orang tua kesulitan mencari pembaruan akademik, dan mitra industri tidak langsung melihat peluang kolaborasi.",
      goals: [
        "Menyusun ulang sitemap dan arsitektur informasi berdasarkan kebutuhan spesifik tiap kelompok pengunjung.",
        "Menciptakan struktur navigasi website yang intuitif tanpa menghilangkan karakter dan identitas asli sekolah.",
        "Memetakan user journey yang jelas bagi siswa, orang tua, calon siswa, dan mitra industri.",
      ],
      roleSummary:
        "Bertanggung jawab pada eksplorasi user journey lintas audiens, penyusunan sitemap, penataan struktur navigasi, arsitektur informasi, serta perancangan ulang tampilan halaman website di Figma.",
      process: [
        {
          phase: "01",
          title: "Audience & Journey Mapping",
          description:
            "Memetakan tujuan kunjungan utama dari empat kelompok pengguna: siswa, orang tua, calon siswa, dan mitra industri.",
        },
        {
          phase: "02",
          title: "Sitemap & Navigation Restructuring",
          description:
            "Menyederhanakan kategori menu utama dan mengelompokkan halaman pendukung ke dalam hierarki sitemap yang logis.",
        },
        {
          phase: "03",
          title: "Editorial Web Interface Redesign",
          description:
            "Merancang tata letak halaman berbasis web yang bersih di Figma dengan tetap menjaga identitas brand sekolah yang menjadi bagian dari ekosistem proyek.",
        },
      ],
      decisions: [
        {
          title: "Role-Aware Entry Points",
          detail:
            "Menyediakan jalur navigasi dan pengelompokan konten yang relevan sehingga calon siswa maupun mitra industri dapat langsung menuju informasi yang mereka butuhkan.",
        },
        {
          title: "Preserving Institutional Identity",
          detail:
            "Memperlakukan JHIC sebagai pembaruan pengalaman digital dari identitas sekolah yang sudah ada, bukan menggantinya menjadi brand fiktif baru.",
        },
        {
          title: "Scannable Content Blocks",
          detail:
            "Mengatur ritme tipografi, label kategori, dan jarak antar-seksi agar halaman informasi yang padat tetap nyaman dibaca di layar desktop maupun perangkat mobile.",
        },
      ],
      statusNote:
        "Status saat ini: Design / Redesign. Lingkup pekerjaan pada proyek ini adalah perancangan UI/UX, penyusunan sitemap, dan arsitektur informasi website, bukan klaim implementasi seluruh sistem ke lingkungan production.",
      reflection:
        "Melalui JHIC, saya belajar bahwa redesign website yang efektif berawal dari ketepatan arsitektur informasi dan struktur navigasi sebelum melangkah ke penyempurnaan visual.",
    },
  },
  {
    slug: "skomda",
    number: "03",
    name: "Skomda",
    fullTitle: "Skomda — Website Infrastructure Architecture Planning",
    category: "Website Infrastructure / System Architecture",
    shortDescription:
      "Exploring a scalable infrastructure architecture for a modern school website.",
    detailedDescription:
      "Skomda merupakan eksplorasi perencanaan arsitektur infrastruktur website dengan mempertimbangkan kebutuhan database, penyimpanan media, deployment, keamanan, dan layanan pendukung. Perancangan mengeksplorasi integrasi Supabase/PostgreSQL, Cloudinary, Cloudflare, serta layanan eksternal.",
    status: "Architecture Planning",
    previewLabel: "Architecture Concept",
    toolsLabel: "Technologies",
    tools: ["Supabase", "PostgreSQL", "Cloudinary", "Cloudflare"],
    imagePath: "/images/projects/skomda-architecture.png",
    imagePresentation: "landscape",
    imagePosition: "center",
    contributions: [
      "Infrastructure planning",
      "Architecture documentation",
      "Technology evaluation",
      "System architecture exploration",
    ],
    caseStudy: {
      overview:
        "Skomda merupakan eksplorasi perencanaan dan dokumentasi arsitektur infrastruktur untuk website sekolah modern, dengan memetakan bagaimana layanan database, media delivery, keamanan jaringan, dan deployment saling terhubung.",
      background:
        "Website institusi pendidikan modern kerap menghadapi lonjakan akses pada momen tertentu serta mengelola banyak aset media seperti dokumentasi kegiatan dan publikasi. Proyek ini mengeksplorasi bagaimana arsitektur layanan terpisah dapat direncanakan agar beban kerja website lebih terstruktur dan terkelola.",
      problemContext:
        "Menempatkan database, penyimpanan gambar berukuran besar, serta lapisan aplikasi dalam satu titik tanpa pemisahan peran dapat menyulitkan pengelolaan performa dan keamanan. Diperlukan perencanaan arsitektur yang memetakan pembagian tanggung jawab antar-layanan secara jelas sebelum tahap implementasi.",
      goals: [
        "Mengevaluasi kombinasi layanan cloud untuk kebutuhan database relasional, manajemen aset media, dan lapisan perlindungan trafik.",
        "Menyusun dokumentasi alur arsitektur sistem yang memisahkan lapisan edge/CDN, aplikasi web, penyimpanan media, dan database.",
        "Memahami pertimbangan teknis dalam merancang infrastruktur website yang siap berkembang.",
      ],
      roleSummary:
        "Melakukan eksplorasi arsitektur sistem, evaluasi peran masing-masing layanan teknologi (Cloudflare, Cloudinary, Supabase/PostgreSQL), serta penyusunan dokumentasi perencanaan infrastruktur.",
      process: [
        {
          phase: "01",
          title: "System Requirement Identification",
          description:
            "Memetakan kebutuhan teknis utama website sekolah: pengelolaan data terstruktur, distribusi aset visual, keamanan akses, dan kemudahan deployment.",
        },
        {
          phase: "02",
          title: "Service & Layer Evaluation",
          description:
            "Mengevaluasi pembagian peran antara Cloudflare pada lapisan DNS/edge security, Cloudinary untuk optimasi dan penyimpanan media, serta Supabase berbasis PostgreSQL untuk pengelolaan data.",
        },
        {
          phase: "03",
          title: "Architecture Mapping & Documentation",
          description:
            "Mendokumentasikan topologi hubungan antar-layanan dan alur permintaan data sebagai cetak biru perencanaan teknis.",
        },
      ],
      decisions: [
        {
          title: "Decoupled Media Storage with Cloudinary",
          detail:
            "Merencanakan pemisahan aset gambar dan media dari penyimpanan utama aplikasi agar pengiriman gambar dapat dioptimalkan secara terpisah.",
        },
        {
          title: "Managed Relational Data via Supabase & PostgreSQL",
          detail:
            "Mengeksplorasi penggunaan PostgreSQL pada ekosistem Supabase untuk struktur data konten sekolah yang membutuhkan konsistensi relasional.",
        },
        {
          title: "Edge Protection & Caching Layer via Cloudflare",
          detail:
            "Memosisikan Cloudflare di depan lapisan aplikasi dalam rancangan arsitektur untuk membantu pengelolaan DNS, caching aset statis, dan keamanan dasar trafik.",
        },
      ],
      statusNote:
        "Status saat ini: Architecture Planning. Proyek ini merupakan eksplorasi perencanaan serta dokumentasi arsitektur sistem, bukan klaim bahwa seluruh infrastruktur layanan tersebut telah dioperasikan secara penuh di lingkungan production.",
      reflection:
        "Eksplorasi ini memperluas cara pandang saya sebagai desainer dan pengembang web pemula untuk memahami bagaimana keputusan infrastruktur di balik layar memengaruhi kecepatan, keandalan, dan pengalaman pengguna akhir.",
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
