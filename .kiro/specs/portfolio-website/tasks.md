# Implementation Plan: Portfolio Website

## Overview

Implementasi website portofolio statis menggunakan Astro, Tailwind CSS, dan TypeScript. Setiap task membangun di atas task sebelumnya secara inkremental, dimulai dari setup proyek, data layer, komponen-komponen UI, fitur interaktif, hingga integrasi akhir. Semua kode menggunakan TypeScript, styling dengan Tailwind CSS, dan testing dengan Vitest + fast-check.

## Tasks

- [x] 1. Setup proyek Astro dan konfigurasi dasar
  - [x] 1.1 Inisialisasi proyek Astro dengan TypeScript dan Tailwind CSS
    - Jalankan `npm create astro` untuk membuat proyek baru
    - Install dan konfigurasi Tailwind CSS integration (`@astrojs/tailwind`)
    - Konfigurasi `tsconfig.json` dengan strict mode
    - Konfigurasi `astro.config.mjs` dengan output `'static'`
    - Konfigurasi `tailwind.config.mjs` dengan `darkMode: 'class'`
    - Setup system font stack di `src/styles/global.css`
    - _Requirements: 13.1, 13.2, 13.3, 13.5, 11.4_

  - [x] 1.2 Buat BaseLayout dengan SEO dan dark mode support
    - Buat `src/layouts/BaseLayout.astro` dengan props `title` dan `description`
    - Tambahkan meta tags SEO: title, description, Open Graph tags
    - Tambahkan inline script di `<head>` untuk deteksi dark mode (baca localStorage, fallback ke `prefers-color-scheme`) untuk menghindari FOUC
    - Gunakan semantic HTML tags (`<html>`, `<head>`, `<body>`)
    - Tambahkan `scroll-behavior: smooth` pada CSS global
    - _Requirements: 9.2, 9.3, 11.4_

  - [x] 1.3 Setup Vitest dan fast-check untuk testing
    - Install `vitest` dan `fast-check` sebagai dev dependencies
    - Buat `vitest.config.ts` dengan konfigurasi yang sesuai untuk proyek Astro
    - Buat file test contoh untuk memverifikasi setup berjalan
    - _Requirements: (infrastruktur testing)_

- [x] 2. Implementasi data layer (TypeScript data files)
  - [x] 2.1 Buat data model dan file data statis
    - Buat `src/data/profile.ts` dengan interface `Profile` dan data profil (nama, judul profesional, summary, aboutDescription, foto, achievements, socialLinks, contactInfo)
    - Buat `src/data/skills.ts` dengan interface `Skill`, `CodingApproachItem`, dan data keahlian (Laravel, Go, PostgreSQL, Tailwind CSS, Node.js sebagai primary skills) beserta coding approaches (AI, Manual, Hybrid)
    - Buat `src/data/projects.ts` dengan interface `Project` dan data proyek contoh (minimal 3 proyek dengan thumbnailUrl, liveUrl, technologies, role)
    - Buat `src/data/experience.ts` dengan interface `Experience` dan data pengalaman kerja (urutan terbaru di atas, mencakup 5 tahun)
    - _Requirements: 12.1, 12.3, 2.1, 2.2, 2.3, 4.1, 5.1, 5.3, 6.1, 6.2, 6.4_

  - [x] 2.2 Buat utility validasi formulir kontak
    - Buat `src/utils/validation.ts` dengan interface `ContactFormData`, `ValidationError`, dan `ValidationResult`
    - Implementasi fungsi `validateContactForm(data: ContactFormData): ValidationResult`
    - Validasi: field kosong, format email dengan regex
    - Pesan error spesifik per field dalam Bahasa Indonesia
    - _Requirements: 7.1, 7.3_

  - [x]* 2.3 Tulis property test untuk validasi formulir kontak (invalid input)
    - **Property 5: Contact form validation detects invalid input**
    - Gunakan fast-check untuk generate data formulir dengan minimal satu field kosong atau email tidak valid
    - Verifikasi `isValid: false` dan `errors` array berisi entry untuk setiap field yang invalid
    - Minimum 100 iterasi
    - **Validates: Requirements 7.3**

  - [x]* 2.4 Tulis property test untuk validasi formulir kontak (valid input)
    - **Property 6: Contact form validation accepts valid input**
    - Gunakan fast-check untuk generate data formulir dengan semua field non-empty dan email valid
    - Verifikasi `isValid: true` dan `errors` array kosong
    - Minimum 100 iterasi
    - **Validates: Requirements 7.2**

- [x] 3. Checkpoint - Pastikan data layer dan validasi berfungsi
  - Ensure all tests pass, ask the user if questions arise.

- [x] 4. Implementasi komponen navigasi dan hero
  - [x] 4.1 Buat komponen Navbar
    - Buat `src/components/Navbar.astro` dengan fixed/sticky positioning
    - Tambahkan tautan navigasi ke semua bagian: Hero, Tentang, Keahlian, Proyek, Pengalaman, Kontak
    - Implementasi smooth scroll menggunakan anchor links
    - Implementasi hamburger menu untuk layar < 768px menggunakan client-side JavaScript (Astro island dengan `client:load`)
    - Pastikan navigasi tetap berfungsi tanpa JavaScript (graceful degradation)
    - Tambahkan ARIA labels pada elemen navigasi dan hamburger button
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 10.3, 10.4_

  - [x] 4.2 Buat komponen ThemeToggle
    - Buat `src/components/ThemeToggle.astro` dengan tombol toggle dark/light mode
    - Baca preferensi dari localStorage, fallback ke `prefers-color-scheme`
    - Toggle class `dark` pada elemen `<html>`
    - Simpan preferensi ke localStorage
    - Tambahkan transisi halus untuk perubahan warna (`transition: background-color 0.3s ease, color 0.3s ease`)
    - Tambahkan ARIA label pada tombol toggle
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 10.4_

  - [x]* 4.3 Tulis property test untuk theme preference round-trip
    - **Property 7: Theme preference round-trip**
    - Gunakan fast-check untuk generate nilai tema ("dark" atau "light")
    - Verifikasi bahwa menyimpan dan membaca kembali preferensi menghasilkan nilai yang sama
    - Minimum 100 iterasi
    - **Validates: Requirements 11.3**

  - [x] 4.4 Buat komponen HeroSection
    - Buat `src/components/HeroSection.astro` yang mengambil data dari `src/data/profile.ts`
    - Tampilkan nama lengkap, judul profesional, ringkasan singkat
    - Tambahkan tombol CTA yang scroll ke Bagian Kontak
    - Tambahkan tautan ikon GitHub dan LinkedIn
    - Gunakan Tailwind responsive utilities untuk tipografi (`text-xl md:text-3xl lg:text-5xl`)
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [x] 5. Implementasi komponen About dan Skills
  - [x] 5.1 Buat komponen AboutSection
    - Buat `src/components/AboutSection.astro` yang mengambil data dari `src/data/profile.ts`
    - Tampilkan deskripsi profesional, foto WebP dengan alt text, dan daftar pencapaian
    - Gunakan `loading="lazy"` pada gambar
    - Tambahkan atribut `width` dan `height` eksplisit pada gambar untuk mencegah layout shift
    - Gunakan semantic HTML (`<section>`, heading yang sesuai)
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 9.3, 9.4, 10.2_

  - [x] 5.2 Buat komponen SkillCard dan SkillsSection
    - Buat `src/components/SkillCard.astro` dengan progress bar untuk tingkat kemahiran
    - Buat `src/components/SkillsSection.astro` yang mengambil data dari `src/data/skills.ts`
    - Tampilkan keahlian utama (isPrimary) dengan indikator visual menonjol (highlight warna brand)
    - Tampilkan bagian "Pendekatan Coding" dengan ikon/badge untuk AI, Manual, dan Hybrid
    - Implementasi hover tooltip yang menampilkan tahun pengalaman menggunakan CSS `:hover` dan `title` attribute
    - Animasi progress bar width saat elemen masuk viewport menggunakan Intersection Observer + CSS transition
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

  - [x]* 5.3 Tulis property test untuk proficiency indicator accuracy
    - **Property 1: Proficiency indicator accuracy**
    - Gunakan fast-check untuk generate nilai proficiency antara 0-100
    - Verifikasi bahwa width percentage progress bar sama dengan nilai proficiency
    - Minimum 100 iterasi
    - **Validates: Requirements 4.3**

- [x] 6. Implementasi komponen Projects
  - [x] 6.1 Buat komponen ProjectCard dan ProjectFilter
    - Buat `src/components/ProjectCard.astro` dengan thumbnail, judul, deskripsi, teknologi tags, dan label peran
    - Klik kartu membuka URL website eksternal di tab baru (`target="_blank" rel="noopener noreferrer"`)
    - Tambahkan hover effect CSS (`transform: translateY(-4px) scale(1.02)`, `box-shadow`)
    - Buat `src/components/ProjectFilter.astro` sebagai Astro island (`client:load`) untuk filter berdasarkan teknologi (Laravel, Go, Full-Stack, Semua)
    - Buat `src/components/ProjectsSection.astro` yang mengambil data dari `src/data/projects.ts`
    - Tambahkan alt text pada semua thumbnail images
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 10.2_

  - [x]* 6.2 Tulis property test untuk project card completeness
    - **Property 2: Project card completeness**
    - Gunakan fast-check untuk generate objek project yang valid
    - Verifikasi bahwa rendered card mengandung title, description, thumbnail (dengan alt text), minimal satu technology tag, dan role label
    - Minimum 100 iterasi
    - **Validates: Requirements 5.1, 5.5**

  - [x]* 6.3 Tulis property test untuk project filter correctness
    - **Property 3: Project filter correctness**
    - Gunakan fast-check untuk generate daftar proyek dan filter teknologi yang dipilih
    - Verifikasi bahwa semua proyek yang dikembalikan mengandung teknologi yang dipilih, dan tidak ada proyek yang mengandung teknologi tersebut yang dikecualikan
    - Minimum 100 iterasi
    - **Validates: Requirements 5.4**

- [x] 7. Checkpoint - Pastikan komponen inti berfungsi
  - Ensure all tests pass, ask the user if questions arise.

- [x] 8. Implementasi komponen Experience dan Contact
  - [x] 8.1 Buat komponen TimelineItem dan ExperienceSection
    - Buat `src/components/TimelineItem.astro` dengan nama perusahaan, jabatan, periode kerja, deskripsi, dan technology tags
    - Buat `src/components/ExperienceSection.astro` yang mengambil data dari `src/data/experience.ts`
    - Tampilkan timeline vertikal dengan urutan terbaru di atas (sort by startDate descending)
    - Gunakan CSS untuk styling timeline (garis vertikal, dot indicators)
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

  - [x]* 8.2 Tulis property test untuk experience timeline ordering
    - **Property 4: Experience timeline ordering**
    - Gunakan fast-check untuk generate daftar experience items dengan startDate acak
    - Verifikasi bahwa setelah sorting, items ditampilkan dalam urutan descending berdasarkan startDate
    - Minimum 100 iterasi
    - **Validates: Requirements 6.1**

  - [x] 8.3 Buat komponen ContactForm dan ContactSection
    - Buat `src/components/ContactForm.astro` sebagai Astro island (`client:load`) dengan field: nama, email, subjek, pesan
    - Integrasikan validasi dari `src/utils/validation.ts`
    - Tampilkan pesan error inline spesifik per field
    - Buat `src/utils/emailService.ts` dengan interface `EmailServiceConfig` dan fungsi pengiriman via EmailJS SDK
    - Implementasi rate limiting (disable tombol 30 detik setelah pengiriman berhasil)
    - Tampilkan pesan konfirmasi berhasil atau error umum jika gagal
    - Buat `src/components/ContactSection.astro` yang menampilkan formulir dan informasi kontak (email, telepon, LinkedIn, GitHub)
    - Tambahkan ARIA labels pada semua form fields
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 10.4_

  - [x]* 8.4 Tulis unit tests untuk EmailJS integration
    - Mock EmailJS SDK
    - Test flow pengiriman berhasil dan gagal
    - Test rate limiting behavior
    - _Requirements: 7.2, 7.5_

- [x] 9. Implementasi Footer dan halaman utama
  - [x] 9.1 Buat komponen Footer
    - Buat `src/components/Footer.astro` dengan hak cipta (tahun dinamis) dan tautan sosial (GitHub, LinkedIn)
    - Gunakan semantic HTML (`<footer>`)
    - _Requirements: 9.3_

  - [x] 9.2 Buat halaman utama (index.astro) dan wiring semua komponen
    - Buat `src/pages/index.astro` menggunakan `BaseLayout`
    - Import dan susun semua komponen secara berurutan: Navbar, HeroSection, AboutSection, SkillsSection, ProjectsSection, ExperienceSection, ContactSection, Footer
    - Tambahkan ThemeToggle di dalam Navbar atau layout
    - Pastikan setiap section memiliki `id` yang sesuai untuk anchor navigation
    - Tambahkan CSS fade-in on scroll menggunakan Intersection Observer (< 20 baris JS)
    - _Requirements: 1.1, 1.2, 9.3_

- [x] 10. Implementasi desain responsif dan aksesibilitas
  - [x] 10.1 Terapkan responsive layout pada semua komponen
    - Pastikan layout satu kolom pada mobile (< 768px)
    - Pastikan layout dua kolom pada tablet (768px - 1024px)
    - Pastikan layout optimal pada desktop (hingga 1920px)
    - Verifikasi semua teks dapat dibaca tanpa zoom pada semua ukuran layar
    - Gunakan Tailwind responsive utilities (`sm:`, `md:`, `lg:`, `xl:`)
    - _Requirements: 8.1, 8.2, 8.3, 8.4_

  - [x] 10.2 Terapkan aksesibilitas WCAG 2.1 AA
    - Verifikasi kontras warna minimum 4.5:1 pada teks normal (light dan dark mode)
    - Pastikan semua gambar memiliki alt text deskriptif
    - Pastikan navigasi keyboard berfungsi pada semua elemen interaktif (tab order, focus styles)
    - Tambahkan ARIA labels yang sesuai pada semua elemen interaktif
    - Tambahkan `role` attributes yang diperlukan
    - _Requirements: 10.1, 10.2, 10.3, 10.4_

- [x] 11. Optimasi performa dan build final
  - [x] 11.1 Optimasi gambar dan aset
    - Konfigurasi Astro image optimization untuk output WebP
    - Tambahkan `loading="lazy"` pada gambar di bawah fold
    - Pastikan semua gambar memiliki `width` dan `height` eksplisit
    - Tambahkan `robots.txt` dan `favicon.svg` di folder `public/`
    - _Requirements: 9.4, 9.1_

  - [x] 11.2 Verifikasi build statis dan zero-bloat compliance
    - Jalankan `npm run build` dan verifikasi output berupa file HTML, CSS, JS statis
    - Verifikasi tidak ada panggilan CDN eksternal di output HTML
    - Verifikasi `package.json` tidak mengandung library animasi terlarang (gsap, framer-motion, aos, animate.css, particles.js, swiper, slick)
    - Verifikasi total JS bundle < 50KB gzipped
    - Verifikasi output dapat di-deploy tanpa Node.js runtime
    - _Requirements: 12.2, 12.4, 13.4, 9.1_

- [x] 12. Final checkpoint - Pastikan semua tests pass dan build berhasil
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Task yang ditandai `*` bersifat opsional dan dapat dilewati untuk MVP yang lebih cepat
- Setiap task mereferensikan persyaratan spesifik untuk traceability
- Checkpoint memastikan validasi inkremental di setiap tahap
- Property tests memvalidasi correctness properties universal dari dokumen desain
- Unit tests memvalidasi skenario spesifik dan edge cases
- Semua animasi menggunakan CSS-only (tanpa library JS) sesuai filosofi zero-bloat
- EmailJS memerlukan konfigurasi service ID, template ID, dan public key dari akun EmailJS pengguna
