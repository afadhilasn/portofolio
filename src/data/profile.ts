export interface Profile {
  fullName: string;
  professionalTitle: string;
  summary: string;
  aboutDescription: string;
  photoUrl: string;
  photoAlt: string;
  achievements: string[];
  socialLinks: {
    github: string;
    linkedin: string;
  };
  contactInfo: {
    email: string;
    phone: string;
  };
}

export const profile: Profile = {
  fullName: "Arif Fadhila Sastra Negara",
  professionalTitle: "Full-Stack Developer | Backend Specialist",
  summary:
    "Full-stack developer dengan fokus di Laravel dan Go, berpengalaman 5 tahun membangun aplikasi web yang scalable dan reliable.",
  aboutDescription:
    "Seorang full-stack developer dengan spesialisasi backend yang telah menghabiskan 5 tahun terakhir merancang dan membangun aplikasi web berskala besar. Keahlian utama mencakup pengembangan API dan arsitektur backend menggunakan Laravel dan Go, didukung oleh pemahaman mendalam tentang PostgreSQL, caching, dan message queues. Selain backend, juga berpengalaman dalam membangun antarmuka pengguna yang responsif menggunakan Tailwind CSS dan framework JavaScript modern. Berkomitmen untuk menulis kode yang bersih, teruji, dan mudah dipelihara, serta selalu mengikuti praktik terbaik dalam pengembangan perangkat lunak.",
  photoUrl: "/images/profile.webp",
  photoAlt: "Foto profesional Arif Fadhila Sastra Negara",
  achievements: [
    "5 tahun pengalaman di full-stack development",
    "Membangun lebih dari 20 aplikasi web production-ready",
    "Mengoptimalkan performa API hingga 3x lebih cepat",
    "Mengelola arsitektur microservices untuk platform dengan 100k+ pengguna",
    "Kontributor aktif di komunitas open-source Laravel dan Go",
  ],
  socialLinks: {
    github: "https://github.com/afadhilasn",
    linkedin: "https://www.linkedin.com/in/afadhilasn/",
  },
  contactInfo: {
    email: "work.afadhilasn@gmail.com",
    phone: "085156897213",
  },
};
