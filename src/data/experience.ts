export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string | null;
  description: string;
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: "exp-1",
    company: "PT Sentral Tehnologi Managemen",
    position: "Full-Stack Developer",
    startDate: "2026-01",
    endDate: null,
    description:
      "Mengembangkan dan memelihara aplikasi web menggunakan CodeIgniter dan Laravel sebagai framework utama, didukung oleh AI untuk mempercepat proses development. Mengelola database MySQL dan PostgreSQL, serta membangun antarmuka pengguna yang responsif dengan Tailwind CSS dan Bootstrap.",
    technologies: ["CodeIgniter", "Laravel", "MySQL", "PostgreSQL", "Bootstrap", "Tailwind CSS", "AI"],
  },
  {
    id: "exp-2",
    company: "PT. Surya Manggla Informatika",
    position: "Full-Stack Developer",
    startDate: "2022-12",
    endDate: "2025-12",
    description:
      "Mengembangkan dan memelihara aplikasi web berskala besar sebagai full-stack developer. Bertanggung jawab atas pengembangan fitur backend menggunakan Laravel, desain database PostgreSQL, serta implementasi antarmuka pengguna yang responsif dengan Tailwind CSS.",
    technologies: ["Laravel", "PostgreSQL", "Tailwind CSS"],
  },
  {
    id: "exp-3",
    company: "PT. Areta Cipta Ananta",
    position: "Backend Developer (Magang)",
    startDate: "2022-02",
    endDate: "2022-05",
    description:
      "Magang sebagai backend developer, mengembangkan dan memelihara API serta fitur backend menggunakan Laravel dan PostgreSQL. Belajar best practices dalam pengembangan backend, desain database relasional, dan kolaborasi tim menggunakan Git.",
    technologies: ["Laravel", "PostgreSQL"],
  },
  {
    id: "exp-4",
    company: "Stevsoft",
    position: "Full-Stack Developer",
    startDate: "2020-02",
    endDate: "2022-01",
    description:
      "Memulai karir sebagai full-stack developer, membangun dan memelihara aplikasi web menggunakan PHP native dengan Bootstrap untuk antarmuka pengguna. Bertanggung jawab atas pengembangan fitur frontend dan backend, desain database MySQL, serta implementasi logika bisnis menggunakan JavaScript.",
    technologies: ["PHP Native", "Bootstrap", "MySQL", "JavaScript"],
  },
];
