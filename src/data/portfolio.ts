export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  layout: "left-split" | "right-split" | "wide-top";
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface SkillGroup {
  id: "all" | "frontend" | "backend" | "workflow";
  label: string;
}

export interface SkillItem {
  name: string;
  group: Exclude<SkillGroup["id"], "all">;
  context: string;
  level: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "competition" | "experience" | "bootcamp" | "ai-lab";
  categoryLabel: string;
  serial?: string;
  durationOrRank: string;
  description: string;
  fileType: "image" | "pdf" | "none";
  fileSrc?: string;
  width?: number;
  height?: number;
  featured?: boolean;
  rankLabel?: string;
  team?: string;
}

export const PROFILE = {
  name: "Fajar Nugroho",
  initials: "FN",
  university: "Universitas Sultan Ageng Tirtayasa",
  program: "Informatika 2024",
  location: "Serang, Banten, Indonesia",
  focus: "Fullstack Web Development",
  organization: "Himpunan Mahasiswa Informatika (HMIF)",
  linkedinUrl: "https://www.linkedin.com/in/fajar-nugroho-a41a23373",
  instagramUrl: "https://www.instagram.com/fajr_nr4/",
  githubUrl: "https://github.com/limingerr",
  contactScriptUrl:
    "https://script.google.com/macros/s/AKfycbz_1BVNT0mJFHZXymch-W8zethX--bctzZx-JCb6LpPe_7GBcKwOXDm3cyzo0WIps67Hg/exec",
  portrait: {
    src: "/images/profile/fajar-trophy.png",
    alt: "Fajar Nugroho mengenakan almamater Universitas Sultan Ageng Tirtayasa sambil memegang piala juara",
    width: 394,
    height: 760,
  },
  processVisual: {
    src: "/images/process/uiux-flow.jpg",
    alt: "Arsitektur alur prototipe UI/UX dan palet warna di Figma sebelum implementasi kode",
    width: 1024,
    height: 662,
  },
};

export const PROFILE_LEDGER = [
  {
    label: "Pendidikan",
    value: "S1 Informatika, Angkatan 2024",
    detail: "Universitas Sultan Ageng Tirtayasa",
  },
  {
    label: "Studi Independen",
    value: "VINIX7 (Batch 5, 4 Bulan)",
    detail:
      "Rancang bangun platform pencarian dan pengelolaan peluang mahasiswa (NAVIKA)",
  },
  {
    label: "Fokus Utama",
    value: "Fullstack Web Development",
    detail: "Next.js, React, JavaScript, Tailwind CSS, dan integrasi API",
  },
  {
    label: "Organisasi",
    value: "Himpunan Informatika",
    detail: "Aktif berkolaborasi dalam kegiatan kampus dan kepanitiaan",
  },
  {
    label: "Kompetisi",
    value: "Juara 1 dan Juara 3 Nasional",
    detail: "IT-CAS AMIKOM Surakarta 2026 dan Universitas Teknokrat Indonesia 2026",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "navika",
    index: "01",
    title: "NAVIKA",
    subtitle: "Platform pencocokan peluang mahasiswa",
    year: "2026",
    category: "Fullstack Web App",
    layout: "left-split",
    summary:
      "Aplikasi web yang dirancang dalam Studi Independen Mandiri VINIX7 (Batch 5, 4 bulan) untuk membantu mahasiswa menemukan beasiswa, magang, bootcamp, dan kompetisi yang sesuai dengan jurusan, semester, dan IPK.",
    highlights: [
      "Match engine deterministik yang menghitung alasan kecocokan profil",
      "Katalog peluang terkurasi lengkap dengan filter dan mode tema gelap",
      "Alur registrasi dan profil terstruktur untuk personalisasi hasil",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://navika-pi.vercel.app/",
    repoUrl: "https://github.com/limingerr/Navika",
    image: {
      src: "/images/projects/navika.jpg",
      alt: "Tampilan halaman utama aplikasi web NAVIKA dengan judul Peluang yang cocok, bukan sekadar yang ramai",
      width: 1024,
      height: 495,
    },
  },
  {
    id: "salur-ai",
    index: "02",
    title: "SALUR.AI",
    subtitle: "Koordinasi logistik dan bantuan posko 3D",
    year: "2026",
    category: "Web App & Visualisasi 3D",
    layout: "right-split",
    summary:
      "Platform pemantauan kebutuhan posko secara langsung untuk memprioritaskan redistribusi barang berlebih dengan simulasi rute 3D dan keputusan tetap melalui persetujuan manusia (human-in-the-loop).",
    highlights: [
      "Tampilan simulasi rute aktif 3D dan status stok tiap posko",
      "Skema prioritas posko kritis dengan kontrol persetujuan manusia",
      "Antarmuka dashboard operasional yang bersih dan mudah dipindai",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Visualisasi 3D"],
    liveUrl: "https://salur-ai.vercel.app/",
    repoUrl: "https://github.com/haziq2143/SALUR.AI",
    image: {
      src: "/images/projects/salur-ai.jpg",
      alt: "Tampilan antarmuka SALUR.AI dengan simulasi peta rute logistik 3D dan status stok posko",
      width: 1024,
      height: 554,
    },
  },
  {
    id: "evacu8",
    index: "03",
    title: "Evacu8 (AI-Disaster)",
    subtitle: "Sistem tanggap bencana satu langkah",
    year: "2026",
    category: "Emergency Response Web",
    layout: "wide-top",
    summary:
      "Aplikasi panduan penyelamatan satu langkah yang membantu warga mengambil tindakan tanpa panik, menjaga koordinasi keluarga saat sinyal lemah, dan menghubungkan titik korban ke posko SAR.",
    highlights: [
      "Alur instruksi bertahap (Step 1 of 4) agar tetap fokus saat kondisi darurat",
      "Mode Tamu untuk akses evakuasi cepat tanpa hambatan registrasi",
      "Fitur beacon peluit 3.000 Hz dan jalur akses cepat tim SAR",
    ],
    stack: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
    liveUrl: "https://ai-evacu.vercel.app/",
    repoUrl: "https://github.com/haziq2143/AI-Disaster",
    image: {
      src: "/images/projects/evacu8.jpg",
      alt: "Tampilan halaman depan Evacu8 dengan kartu panduan tindakan darurat bertahap",
      width: 1024,
      height: 539,
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  { id: "all", label: "Semua" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Fullstack & Data" },
  { id: "workflow", label: "UI/UX & Workflow" },
];

export const SKILLS: SkillItem[] = [
  {
    name: "Next.js",
    group: "frontend",
    context: "App Router, layout modular, routing dinamis, dan optimasi deploy Vercel.",
    level: "Utama",
  },
  {
    name: "React",
    group: "frontend",
    context: "Arsitektur komponen reusable, state management, dan interaksi UI kompleks.",
    level: "Utama",
  },
  {
    name: "JavaScript",
    group: "frontend",
    context: "Logika aplikasi modern ES2022, manipulasi DOM, async fetch, dan integrasi API.",
    level: "Utama",
  },
  {
    name: "Tailwind CSS",
    group: "frontend",
    context: "Sistem desain berbasis token warna, tipografi responsif, dan tata letak adaptif.",
    level: "Utama",
  },
  {
    name: "HTML5",
    group: "frontend",
    context: "Struktur semantik, aksesibilitas keyboard, label formulir, dan SEO dasar.",
    level: "Utama",
  },
  {
    name: "Fullstack Web Architecture",
    group: "backend",
    context: "Alur client ke server, validasi form, route handler, dan pengelolaan data terstruktur.",
    level: "Fokus",
  },
  {
    name: "SQL & Data Analysis",
    group: "backend",
    context: "BigQuery, SQL, Python dasar, serta pembersihan data (Bootcamp Karirnex Expert).",
    level: "Pendukung",
  },
  {
    name: "AI Agent Integration",
    group: "backend",
    context: "Dasar LLM dan perancangan agen pemrograman (Hacktiv8 & IBM SkillsBuild).",
    level: "Eksplorasi",
  },
  {
    name: "UI/UX Prototyping (Figma)",
    group: "workflow",
    context: "Wireflow multi-layar, palet warna, dan handoff desain (Juara 1 IT-CAS 2026).",
    level: "Utama",
  },
  {
    name: "GSAP & Interaksi 3D CSS",
    group: "workflow",
    context: "ScrollTrigger parallax, transisi komponen, dan perspektif 3D ringan di browser.",
    level: "Aktif",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "itcas-juara-1",
    title: "Juara 1 Kategori UI/UX Design",
    issuer: "STMIK AMIKOM Surakarta (IT-CAS 2026)",
    date: "12 Desember 2026",
    category: "competition",
    categoryLabel: "Lomba Nasional",
    rankLabel: "Juara 1",
    serial: "0010/SERT.ITCAS/AMIKOMSKA/XI/2026",
    durationOrRank: "Peringkat 1 Nasional",
    team: "Muhammad Haziq Firdaus, Fajar Nugroho, Muhamad Ayip Priyatna",
    description:
      "Kompetisi Nasional IT-Competition AMIKOM Surakarta dengan tema Inovasi Cerdas untuk Indonesia Emas.",
    fileType: "image",
    fileSrc: "/images/certs/juara-1-itcas.png",
    width: 3508,
    height: 2480,
    featured: true,
  },
  {
    id: "uti-juara-3",
    title: "Juara 3 Lomba Web Design",
    issuer: "Universitas Teknokrat Indonesia",
    date: "28 November 2026",
    category: "competition",
    categoryLabel: "Lomba Nasional",
    rankLabel: "Juara 3",
    serial: "500/UTI/FTIK/B.1.2/XI/2026",
    durationOrRank: "Peringkat 3 Nasional",
    description:
      "Gebyar Mahasiswa Fakultas Teknik dan Ilmu Komputer Universitas Teknokrat Indonesia 2026 tingkat nasional.",
    fileType: "image",
    fileSrc: "/images/certs/juara-3-teknokrat.jpg",
    width: 1024,
    height: 720,
    featured: true,
  },
  {
    id: "vinix7-msib",
    title: "Studi Independen Mandiri VINIX7 (Batch 5)",
    issuer: "VINIX7",
    date: "4 Bulan (2026)",
    category: "experience",
    categoryLabel: "Studi Independen",
    durationOrRank: "4 Bulan · Batch 5",
    description:
      "Program studi independen selama 4 bulan dengan proyek akhir Rancang Bangun Platform Pencarian dan Pengelolaan Peluang Mahasiswa (NAVIKA).",
    fileType: "none",
  },
  {
    id: "dibimbing-dsf54",
    title: "DSF 54.0: FWD, FE & BE",
    issuer: "Dibimbing",
    date: "14 - 18 September 2026",
    category: "bootcamp",
    categoryLabel: "Bootcamp & Kursus",
    durationOrRank: "Partisipasi Aktif",
    description:
      "Program pembelajaran intensif pengembangan web meliputi fondasi frontend dan backend.",
    fileType: "pdf",
    fileSrc: "/docs/dibimbing-dsf54.pdf",
  },
  {
    id: "karirnex-da",
    title: "Bootcamp Data Analyst (Predikat Expert)",
    issuer: "Karirnex by PT Ebiz Karisma Internasional",
    date: "2 - 9 September 2026",
    category: "bootcamp",
    categoryLabel: "Bootcamp & Kursus",
    serial: "1019/B-7/26DA7/KRX/IX/2026",
    durationOrRank: "15 JP · Expert",
    description:
      "Mencakup pembersihan data, Google BigQuery, SQL, Python di Colab, Power BI, dan mini project.",
    fileType: "pdf",
    fileSrc: "/docs/karirnex-data-analyst.pdf",
  },
  {
    id: "revou-se",
    title: "Intro to Software Engineering",
    issuer: "RevoU Coding Camp",
    date: "14 Agustus 2026",
    category: "bootcamp",
    categoryLabel: "Bootcamp & Kursus",
    serial: "CCSE-100826-01-1-00094",
    durationOrRank: "1 Minggu",
    description:
      "Kursus daring bersertifikat mengenai alur kerja dasar rekayasa perangkat lunak dan web.",
    fileType: "image",
    fileSrc: "/images/certs/revou-se.png",
    width: 1164,
    height: 825,
  },
  {
    id: "hacktiv8-ibm-agent",
    title: "IT - AI Agent for Programming",
    issuer: "Hacktiv8 Indonesia & IBM SkillsBuild",
    date: "25 - 28 Juli 2026",
    category: "ai-lab",
    categoryLabel: "AI & Lab",
    serial: "02703/H8/CSR/ISUE/V/2026",
    durationOrRank: "9 Jam",
    description:
      "Program edukasi universitas dengan pengerjaan proyek akhir pemanfaatan agen AI untuk pemrograman.",
    fileType: "image",
    fileSrc: "/images/certs/hacktiv8-ai-agent.png",
    width: 2339,
    height: 1654,
  },
  {
    id: "ibm-build-agent",
    title: "Intelligent by Design: Build an AI Agent",
    issuer: "IBM SkillsBuild",
    date: "24 Juli 2026",
    category: "ai-lab",
    categoryLabel: "AI & Lab",
    serial: "ALM-COURSE_3946359",
    durationOrRank: "3 Jam 30 Menit",
    description: "Perancangan alur dan logika dasar dalam membangun agen AI.",
    fileType: "image",
    fileSrc: "/images/certs/ibm-build-agent.png",
    width: 1684,
    height: 1190,
  },
  {
    id: "ibm-llm",
    title: "Introduction to Large Language Models",
    issuer: "IBM SkillsBuild",
    date: "22 Juli 2026",
    category: "ai-lab",
    categoryLabel: "AI & Lab",
    serial: "ALM-COURSE_4058915",
    durationOrRank: "1 Jam 30 Menit",
    description: "Pemahaman konsep dasar, arsitektur, dan batasan Large Language Models.",
    fileType: "image",
    fileSrc: "/images/certs/ibm-llm.png",
    width: 2105,
    height: 1488,
  },
  {
    id: "ibm-bob-lab",
    title: "Lab: Troubleshoot Your Code Using IBM Bob",
    issuer: "IBM SkillsBuild",
    date: "22 Juli 2026",
    category: "ai-lab",
    categoryLabel: "AI & Lab",
    serial: "ALM-COURSE_4071307",
    durationOrRank: "30 Menit",
    description: "Praktikum debugging dan analisis masalah kode menggunakan IBM Bob.",
    fileType: "image",
    fileSrc: "/images/certs/ibm-bob-lab.png",
    width: 2105,
    height: 1488,
  },
  {
    id: "itcas-peserta",
    title: "Peserta Webinar / Zoom IT-CAS 2026",
    issuer: "STMIK AMIKOM Surakarta",
    date: "12 Desember 2026",
    category: "competition",
    categoryLabel: "Lomba Nasional",
    serial: "0084/SERT.ITCAS/AMIKOMSKA/XI/2026",
    durationOrRank: "Peserta Nasional",
    description:
      "Sertifikat apresiasi keikutsertaan sesi Zoom pada Kompetisi Nasional IT-CAS 2026.",
    fileType: "pdf",
    fileSrc: "/docs/itcas-peserta.pdf",
  },
];

export const NAV_ITEMS = [
  { href: "#profil", label: "Profil" },
  { href: "#proyek", label: "Proyek" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#prestasi", label: "Prestasi" },
  { href: "#kontak", label: "Kontak" },
];
