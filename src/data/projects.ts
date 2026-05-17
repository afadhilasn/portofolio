export type ProjectRole = "Backend" | "Full-Stack";
export type ProjectTech = "Laravel" | "Go" | "Full-Stack" | string;

export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
  liveUrl: string;
  technologies: ProjectTech[];
  role: ProjectRole;
}

export const projects: Project[] = [
  {
    id: "tokoline",
    title: "TokoLine - E-Commerce Platform",
    description:
      "Platform e-commerce multi-vendor dengan sistem pembayaran terintegrasi, manajemen inventori real-time, dan dashboard analytics untuk penjual.",
    thumbnailUrl: "/images/projects/tokoline.webp",
    thumbnailAlt: "Screenshot halaman utama TokoLine e-commerce platform",
    liveUrl: "https://tokoline.example.com",
    technologies: ["Laravel", "PostgreSQL", "Redis", "Tailwind CSS"],
    role: "Full-Stack",
  },
  {
    id: "logistik-api",
    title: "LogistikCepat - Shipping API",
    description:
      "RESTful API untuk layanan logistik dengan fitur tracking real-time, kalkulasi ongkir otomatis, dan integrasi dengan multiple kurir.",
    thumbnailUrl: "/images/projects/logistik-api.webp",
    thumbnailAlt: "Dokumentasi API LogistikCepat shipping service",
    liveUrl: "https://logistikcepat.example.com",
    technologies: ["Go", "PostgreSQL", "Docker", "Redis"],
    role: "Backend",
  },
  {
    id: "sekolahku",
    title: "SekolahKu - School Management System",
    description:
      "Sistem manajemen sekolah lengkap dengan modul absensi, penilaian, jadwal pelajaran, dan portal orang tua untuk monitoring siswa.",
    thumbnailUrl: "/images/projects/sekolahku.webp",
    thumbnailAlt: "Dashboard utama SekolahKu school management system",
    liveUrl: "https://sekolahku.example.com",
    technologies: ["Laravel", "PostgreSQL", "Tailwind CSS", "Node.js"],
    role: "Full-Stack",
  },
  {
    id: "healthtrack",
    title: "HealthTrack - Clinic Booking API",
    description:
      "Backend API untuk aplikasi booking klinik dengan fitur antrian pasien, rekam medis digital, dan notifikasi jadwal konsultasi.",
    thumbnailUrl: "/images/projects/healthtrack.webp",
    thumbnailAlt: "Arsitektur API HealthTrack clinic booking system",
    liveUrl: "https://healthtrack.example.com",
    technologies: ["Go", "PostgreSQL", "Docker"],
    role: "Backend",
  },
];
