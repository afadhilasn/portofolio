# Dokumen Desain: Portfolio Website

## Ringkasan Penelitian

### Pemilihan Framework: Astro

Berdasarkan penelitian, **Astro** dipilih sebagai framework frontend untuk proyek ini karena:

- **Zero JavaScript by default**: Astro tidak mengirim JavaScript ke browser kecuali diperlukan secara eksplisit, menghasilkan performa terbaik untuk website statis ([Astro vs Next.js comparison](https://www.contentful.com/blog/astro-next-js-compared/))
- **Dioptimalkan untuk website konten statis**: Astro dirancang khusus untuk website seperti portofolio, blog, dan marketing pages — berbeda dengan Next.js yang lebih cocok untuk web app interaktif ([nray.dev](https://www.nray.dev/blog/astro-vs-nextjs-why-i-prefer-astro-for-most-sites/))
- **Islands Architecture**: Hanya komponen interaktif yang di-hydrate, sisanya tetap HTML statis murni
- **Integrasi Tailwind CSS native**: Astro memiliki integrasi resmi dengan Tailwind CSS
- **Static Site Generation (SSG) built-in**: Output build berupa file HTML/CSS/JS statis yang siap deploy ke GitHub Pages, Netlify, atau Vercel

### Layanan Email Client-Side: EmailJS

**EmailJS** dipilih untuk formulir kontak karena:

- Bekerja sepenuhnya di sisi klien tanpa backend server
- Free tier mencukupi untuk portofolio personal (200 email/bulan)
- SDK JavaScript ringan yang mudah diintegrasikan
- Mendukung template email kustom

### Dark Mode: Tailwind CSS Class Strategy

Menggunakan strategi `darkMode: 'class'` pada Tailwind CSS dengan inline script di `<head>` untuk menghindari flash of unstyled content (FOUC) saat memuat halaman ([tarasov.dev](https://tarasov.dev/blog/how-to-add-dark-theme-in-astro), [astro-tips.dev](https://astro-tips.dev/recipes/dark-mode/)).

---

## Overview

Website portofolio statis untuk seorang full-stack developer dengan spesialisasi backend (Laravel & Go). Website ini dibangun menggunakan **Astro** sebagai framework, **Tailwind CSS** untuk styling, dan **EmailJS** untuk formulir kontak client-side. Seluruh konten disimpan sebagai file statis (JSON/TypeScript) tanpa database.

Website terdiri dari satu halaman utama (single-page) dengan bagian-bagian berikut:
1. **Navigasi** — Fixed navbar dengan smooth scroll dan hamburger menu untuk mobile
2. **Hero** — Nama, judul profesional, ringkasan, CTA, dan tautan sosial
3. **Tentang** — Deskripsi profesional, foto, dan pencapaian
4. **Keahlian Teknis** — Daftar skill dengan indikator kemahiran dan pendekatan coding
5. **Proyek Portofolio** — Kartu proyek dengan filter teknologi dan tautan ke website live
6. **Pengalaman Kerja** — Timeline vertikal kronologis
7. **Kontak** — Formulir kontak via EmailJS dan informasi kontak
8. **Footer** — Hak cipta dan tautan sosial

Output build menghasilkan file statis murni yang dapat di-deploy ke GitHub Pages, Netlify, atau Vercel tanpa server backend.

---

## Architecture

### Arsitektur Tingkat Tinggi

```mermaid
graph TB
    subgraph "Build Time (Node.js)"
        A[Astro Build] --> B[Tailwind CSS Processing]
        A --> C[Static Data Files]
        C --> D[JSON/TS Data]
        B --> E[Optimized CSS]
        A --> F[Image Optimization]
        F --> G[WebP Images]
    end

    subgraph "Output (Static Files)"
        E --> H[HTML Pages]
        G --> H
        D --> H
        H --> I[JS Bundles<br/>minimal, islands only]
    end

    subgraph "Runtime (Browser)"
        H --> J[Static HTML/CSS]
        I --> K[Interactive Islands]
        K --> L[Dark Mode Toggle]
        K --> M[Mobile Menu]
        K --> N[Project Filter]
        K --> O[Contact Form]
        O --> P[EmailJS API]
    end

    subgraph "External Services"
        P --> Q[Email Delivery]
    end
```

### Filosofi "Zero Bloat"

Setiap dependensi harus memiliki justifikasi yang jelas untuk dimasukkan ke dalam proyek. Prinsip utama:

- **Tidak ada library animasi JavaScript** — Tidak menggunakan GSAP, Framer Motion, AOS.js, atau library animasi lainnya. Semua animasi menggunakan CSS murni yang di-akselerasi GPU
- **Tidak ada library carousel/slider** — Tidak menggunakan Swiper, Slick, atau sejenisnya
- **Tidak ada efek partikel** — Tidak menggunakan particles.js atau efek visual berat lainnya
- **Tidak ada CDN eksternal** — Semua aset (font, ikon, CSS) di-bundle dan di-serve secara lokal
- **Minimal JavaScript** — Memanfaatkan pendekatan zero-JS-by-default dari Astro. JavaScript hanya dikirim untuk interactive islands (hamburger menu, project filter, contact form, theme toggle)

### Keputusan Arsitektur

| Keputusan | Pilihan | Alasan |
|-----------|---------|--------|
| Framework | Astro | Zero JS by default, SSG built-in, ideal untuk website statis konten |
| CSS Framework | Tailwind CSS v4 | Utility-first, dark mode support via class strategy, purge otomatis |
| Bahasa | TypeScript | Type safety untuk data statis dan komponen |
| Contact Form | EmailJS | Client-side, gratis untuk personal use, tanpa backend |
| Image Format | WebP | Ukuran lebih kecil, didukung semua browser modern |
| Animasi | CSS-only | GPU-accelerated, tidak memblokir main thread, tanpa library tambahan |
| Font | Self-hosted / System stack | Tidak ada panggilan CDN eksternal, `font-display: swap` untuk performa |
| Deployment | GitHub Pages / Netlify / Vercel | Hosting statis gratis, CI/CD otomatis |

### Struktur Proyek

```
portfolio-website/
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── HeroSection.astro
│   │   ├── AboutSection.astro
│   │   ├── SkillsSection.astro
│   │   ├── ProjectsSection.astro
│   │   ├── ExperienceSection.astro
│   │   ├── ContactSection.astro
│   │   ├── Footer.astro
│   │   ├── ThemeToggle.astro
│   │   ├── ProjectCard.astro
│   │   ├── ProjectFilter.astro
│   │   ├── SkillCard.astro
│   │   ├── TimelineItem.astro
│   │   └── ContactForm.astro
│   ├── data/
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   └── experience.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro
│   ├── styles/
│   │   └── global.css
│   └── utils/
│       ├── emailService.ts
│       └── validation.ts
├── public/
│   ├── images/
│   │   ├── profile.webp
│   │   └── projects/
│   ├── favicon.svg
│   └── robots.txt
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

---

## Components and Interfaces

### 1. BaseLayout (`src/layouts/BaseLayout.astro`)

Layout utama yang membungkus seluruh halaman.

**Props:**
```typescript
interface BaseLayoutProps {
  title: string;
  description: string;
}
```

**Tanggung Jawab:**
- Menyediakan `<html>`, `<head>`, dan `<body>` tags
- Menyertakan meta tags SEO dan Open Graph
- Menyertakan inline script untuk deteksi dark mode (menghindari FOUC)
- Memuat global CSS (Tailwind)

### 2. Navbar (`src/components/Navbar.astro`)

Navigasi tetap di bagian atas halaman.

**Perilaku:**
- Fixed position di atas halaman (`position: sticky` / `fixed`)
- Menampilkan tautan ke semua bagian: Hero, Tentang, Keahlian, Proyek, Pengalaman, Kontak
- Smooth scroll saat tautan diklik (`scroll-behavior: smooth` + anchor links)
- Pada layar < 768px: berubah menjadi hamburger menu
- Hamburger menu menggunakan client-side JavaScript (Astro island) untuk toggle buka/tutup

### 3. HeroSection (`src/components/HeroSection.astro`)

**Data Source:** `src/data/profile.ts`

**Menampilkan:**
- Nama lengkap pemilik
- Judul profesional: "Full-Stack Developer | Backend Specialist"
- Ringkasan singkat (maks 2 kalimat) tentang fokus Laravel & Go, 5 tahun pengalaman
- Tombol CTA → scroll ke Bagian Kontak
- Tautan ikon GitHub dan LinkedIn

### 4. AboutSection (`src/components/AboutSection.astro`)

**Data Source:** `src/data/profile.ts`

**Menampilkan:**
- Deskripsi profesional (pengalaman 5 tahun, full-stack, spesialisasi backend)
- Foto profesional (format WebP, dengan alt text)
- Ringkasan pencapaian utama dalam karir

### 5. SkillsSection (`src/components/SkillsSection.astro`)

**Data Source:** `src/data/skills.ts`

**Sub-komponen:** `SkillCard.astro`

**Menampilkan:**
- Keahlian utama (Laravel, Go, PostgreSQL, Tailwind CSS, Node.js) dengan indikator visual menonjol
- Bagian "Pendekatan Coding" dengan ikon/badge untuk AI, Manual, dan Keduanya
- Progress bar atau rating untuk tingkat kemahiran setiap skill
- Hover tooltip menampilkan tahun pengalaman

### 6. ProjectsSection (`src/components/ProjectsSection.astro`)

**Data Source:** `src/data/projects.ts`

**Sub-komponen:** `ProjectCard.astro`, `ProjectFilter.astro`

**Menampilkan:**
- Kartu proyek: thumbnail, judul, deskripsi singkat, teknologi, label peran
- Filter berdasarkan teknologi (Laravel, Go, Full-Stack) — menggunakan client-side JS
- Klik kartu → buka URL website eksternal di tab baru (`target="_blank" rel="noopener noreferrer"`)

### 7. ExperienceSection (`src/components/ExperienceSection.astro`)

**Data Source:** `src/data/experience.ts`

**Sub-komponen:** `TimelineItem.astro`

**Menampilkan:**
- Timeline vertikal, urutan terbaru di atas
- Setiap item: nama perusahaan, jabatan, periode kerja, deskripsi tanggung jawab
- Tag/badge teknologi yang digunakan di setiap posisi

### 8. ContactSection (`src/components/ContactSection.astro`)

**Sub-komponen:** `ContactForm.astro`

**Menampilkan:**
- Formulir kontak: nama, email, subjek, pesan
- Informasi kontak: email, telepon, LinkedIn, GitHub
- Validasi client-side sebelum pengiriman
- Integrasi EmailJS untuk pengiriman email

### 9. ThemeToggle (`src/components/ThemeToggle.astro`)

**Perilaku:**
- Tombol toggle dark/light mode
- Membaca preferensi dari localStorage
- Fallback ke `prefers-color-scheme` sistem operasi
- Menambah/menghapus class `dark` pada elemen `<html>`
- Menyimpan preferensi ke localStorage

### 10. Footer (`src/components/Footer.astro`)

**Menampilkan:**
- Hak cipta dengan tahun dinamis
- Tautan sosial (GitHub, LinkedIn)

---

### Interfaces Antar Komponen

```mermaid
graph LR
    subgraph "Data Layer"
        P[profile.ts]
        S[skills.ts]
        PR[projects.ts]
        E[experience.ts]
    end

    subgraph "Layout"
        BL[BaseLayout]
    end

    subgraph "Components"
        NAV[Navbar]
        HERO[HeroSection]
        ABOUT[AboutSection]
        SKILLS[SkillsSection]
        PROJ[ProjectsSection]
        EXP[ExperienceSection]
        CONTACT[ContactSection]
        FOOTER[Footer]
        TT[ThemeToggle]
    end

    subgraph "Utilities"
        VAL[validation.ts]
        EMAIL[emailService.ts]
    end

    P --> HERO
    P --> ABOUT
    P --> CONTACT
    S --> SKILLS
    PR --> PROJ
    E --> EXP

    VAL --> CONTACT
    EMAIL --> CONTACT

    BL --> NAV
    BL --> TT
```

---

## Data Models

Semua data disimpan sebagai file TypeScript di `src/data/` untuk mendapatkan type safety.

### Profile (`src/data/profile.ts`)

```typescript
export interface Profile {
  fullName: string;
  professionalTitle: string;
  summary: string;              // Maks 2 kalimat
  aboutDescription: string;     // Deskripsi profesional lengkap
  photoUrl: string;             // Path ke foto WebP
  photoAlt: string;             // Alt text untuk foto
  achievements: string[];       // Daftar pencapaian utama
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
  summary: "Full-stack developer dengan fokus di Laravel dan Go, berpengalaman 5 tahun membangun aplikasi web yang scalable dan reliable.",
  aboutDescription: "...",
  photoUrl: "/images/profile.webp",
  photoAlt: "Foto profesional Arif Fadhila Sastra Negara",
  achievements: [
    "5 tahun pengalaman di full-stack development",
    // ...pencapaian lainnya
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
```

### Skill (`src/data/skills.ts`)

```typescript
export type CodingApproach = "ai" | "manual" | "both";

export interface Skill {
  name: string;
  icon: string;                 // Path ke ikon atau nama ikon
  proficiency: number;          // 0-100 untuk progress bar
  yearsOfExperience: number;
  category: "backend" | "frontend" | "database" | "devops" | "other";
  isPrimary: boolean;           // true untuk keahlian utama (Laravel, Go, dll)
}

export interface CodingApproachItem {
  type: CodingApproach;
  label: string;
  description: string;
  icon: string;
}

export const skills: Skill[] = [
  {
    name: "Laravel",
    icon: "laravel",
    proficiency: 90,
    yearsOfExperience: 5,
    category: "backend",
    isPrimary: true,
  },
  // ...skill lainnya
];

export const codingApproaches: CodingApproachItem[] = [
  { type: "ai", label: "AI-Assisted", description: "...", icon: "robot" },
  { type: "manual", label: "Manual Coding", description: "...", icon: "code" },
  { type: "both", label: "Hybrid", description: "...", icon: "merge" },
];
```

### Project (`src/data/projects.ts`)

```typescript
export type ProjectRole = "Backend" | "Full-Stack";
export type ProjectTech = "Laravel" | "Go" | "Full-Stack" | string;

export interface Project {
  id: string;
  title: string;
  description: string;          // Deskripsi singkat
  thumbnailUrl: string;         // Path ke gambar thumbnail WebP
  thumbnailAlt: string;         // Alt text untuk thumbnail
  liveUrl: string;              // URL website eksternal yang sudah live
  technologies: ProjectTech[];
  role: ProjectRole;
}

export const projects: Project[] = [
  // ...data proyek
];
```

### Experience (`src/data/experience.ts`)

```typescript
export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;            // Format: "YYYY-MM" (e.g., "2020-01")
  endDate: string | null;       // null = "Sekarang"
  description: string;          // Deskripsi tanggung jawab utama
  technologies: string[];       // Tag teknologi
}

export const experiences: Experience[] = [
  // ...data pengalaman, urutan terbaru di atas
];
```

### Contact Form (`src/utils/validation.ts`)

```typescript
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationError {
  field: keyof ContactFormData;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}
```

### EmailJS Configuration (`src/utils/emailService.ts`)

```typescript
export interface EmailServiceConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

export interface EmailSendResult {
  success: boolean;
  message: string;
}
```


---

## Strategi Performa & Visual

### Prinsip Utama

Website harus **cepat di mobile dan PC** tanpa mengorbankan daya tarik visual. Pendekatan: gunakan teknik CSS modern yang ringan dan GPU-accelerated, hindari library JavaScript berat.

### Minimal JavaScript

Astro mengirim **nol JavaScript** ke browser secara default. JavaScript hanya dikirim untuk komponen interaktif (islands):

| Island | Fungsi | Estimasi Ukuran |
|--------|--------|-----------------|
| Hamburger Menu | Toggle navigasi mobile | < 1KB |
| Project Filter | Filter kartu proyek berdasarkan teknologi | < 2KB |
| Contact Form | Validasi + pengiriman EmailJS | < 5KB (termasuk EmailJS SDK) |
| Theme Toggle | Switching dark/light mode | < 1KB |

**Total JavaScript yang dikirim ke browser: < 50KB gzipped** (termasuk EmailJS SDK).

### Animasi CSS-Only (Tanpa Library JS)

Semua animasi dan transisi menggunakan CSS murni yang di-akselerasi GPU. **Tidak menggunakan GSAP, Framer Motion, AOS.js, atau library animasi lainnya.**

#### Teknik Visual yang Digunakan

1. **Hover effects pada kartu proyek dan skill**
   ```css
   .card {
     transition: transform 0.3s ease, box-shadow 0.3s ease;
   }
   .card:hover {
     transform: translateY(-4px) scale(1.02);
     box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
   }
   ```

2. **Fade-in on scroll menggunakan Intersection Observer**
   - Menggunakan Intersection Observer API (native browser, bukan library) dengan minimal JavaScript (< 20 baris)
   - Elemen mendapat class CSS saat masuk viewport, memicu animasi CSS `@keyframes`
   ```css
   .fade-in {
     opacity: 0;
     transform: translateY(20px);
     transition: opacity 0.6s ease, transform 0.6s ease;
   }
   .fade-in.visible {
     opacity: 1;
     transform: translateY(0);
   }
   ```

3. **Gradient backgrounds dan pola halus**
   - Background gradient menggunakan CSS `linear-gradient` atau `radial-gradient` — tanpa gambar
   - Pola halus menggunakan CSS `background-image` dengan `repeating-linear-gradient`

4. **Tipografi bersih dengan spacing yang baik**
   - Menggunakan Tailwind utilities untuk `letter-spacing`, `line-height`, dan `font-weight`
   - Heading dengan ukuran responsif menggunakan Tailwind `text-xl md:text-3xl lg:text-5xl`

5. **Aksen warna pada keahlian utama**
   - Skill utama (Laravel, Go) mendapat highlight warna brand menggunakan Tailwind `text-{color}` dan `bg-{color}`
   - Badge dan tag dengan `rounded-full` dan warna aksen

6. **Transisi dark mode yang halus**
   ```css
   html {
     transition: background-color 0.3s ease, color 0.3s ease;
   }
   ```

7. **Progress bar animasi pada skill**
   - Animasi width menggunakan CSS `transition` saat elemen masuk viewport
   - Tidak memerlukan library — hanya `transition: width 1s ease`

#### Properti CSS yang Digunakan (GPU-Accelerated)

Hanya menggunakan properti yang di-akselerasi GPU untuk menghindari layout thrashing:
- `transform` (translate, scale, rotate)
- `opacity`
- `filter` (blur, brightness — untuk efek halus)

**Tidak menggunakan** animasi pada properti yang memicu layout/reflow: `width`, `height`, `margin`, `padding`, `top`, `left`.

### Optimasi Gambar

| Teknik | Implementasi |
|--------|-------------|
| Format WebP | Semua gambar dikonversi ke WebP menggunakan Astro image optimization |
| Lazy loading | Atribut `loading="lazy"` pada semua gambar di bawah fold |
| Responsive images | Elemen `<picture>` dengan `srcset` untuk ukuran berbeda |
| Proper sizing | Atribut `width` dan `height` eksplisit untuk mencegah layout shift |
| Placeholder | Low-quality placeholder atau skeleton saat gambar loading |

### Optimasi Font

- **Opsi 1 (Direkomendasikan)**: System font stack — tidak ada download font sama sekali
  ```css
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  ```
- **Opsi 2**: Self-hosted font (subset) dengan `font-display: swap`
  - Font file di-bundle dalam build output, bukan dipanggil dari Google Fonts CDN
  - Hanya subset karakter yang dibutuhkan (Latin)
- **Tidak menggunakan Google Fonts CDN** — menghindari panggilan jaringan eksternal yang memperlambat FCP

### CSS Purging

Tailwind CSS secara otomatis melakukan purge pada class yang tidak digunakan saat build production. Ini memastikan:
- Stylesheet akhir hanya berisi class yang benar-benar dipakai
- Ukuran CSS production biasanya < 10KB gzipped

### Target Metrik Performa

| Metrik | Target | Alat Ukur |
|--------|--------|-----------|
| Lighthouse Performance Score | > 95 | Lighthouse CI |
| First Contentful Paint (FCP) | < 1.5 detik | Lighthouse |
| Largest Contentful Paint (LCP) | < 2.5 detik | Lighthouse |
| Total Blocking Time (TBT) | < 200ms | Lighthouse |
| Cumulative Layout Shift (CLS) | < 0.1 | Lighthouse |
| Total JS Bundle (gzipped) | < 50KB | Build analysis |
| Total CSS (gzipped) | < 10KB | Build analysis |
| External CDN Calls | 0 | Network audit |

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Proficiency indicator accuracy

*For any* skill with a proficiency value between 0 and 100, the rendered progress bar width percentage should equal the proficiency value.

**Validates: Requirements 4.3**

### Property 2: Project card completeness

*For any* valid project object, the rendered project card should contain the project's title, description, thumbnail image (with alt text), at least one technology tag, and a role label.

**Validates: Requirements 5.1, 5.5**

### Property 3: Project filter correctness

*For any* list of projects and any selected technology filter, all projects returned by the filter function should contain the selected technology in their technologies array, and no project containing the selected technology should be excluded from the results.

**Validates: Requirements 5.4**

### Property 4: Experience timeline ordering

*For any* list of experience items, the rendered timeline should display items sorted by start date in descending order (most recent first).

**Validates: Requirements 6.1**

### Property 5: Contact form validation detects invalid input

*For any* contact form data where at least one field is empty or the email field does not match a valid email format, the validation function should return `isValid: false` with an errors array containing an entry for each invalid field, specifying the field name and an error message.

**Validates: Requirements 7.3**

### Property 6: Contact form validation accepts valid input

*For any* contact form data where all fields are non-empty strings (after trimming) and the email field matches a valid email format, the validation function should return `isValid: true` with an empty errors array.

**Validates: Requirements 7.2**

### Property 7: Theme preference round-trip

*For any* theme preference value ("dark" or "light"), storing it via the theme persistence function and then reading it back should return the same value.

**Validates: Requirements 11.3**

---

## Error Handling

### Formulir Kontak

| Skenario | Penanganan |
|----------|------------|
| Field kosong | Tampilkan pesan error inline di bawah field yang kosong: "Field ini wajib diisi" |
| Format email tidak valid | Tampilkan pesan error inline: "Format email tidak valid" |
| EmailJS gagal mengirim (network error) | Tampilkan pesan error umum: "Gagal mengirim pesan. Silakan coba lagi atau hubungi langsung via email." |
| EmailJS service unavailable | Tampilkan fallback: informasi kontak langsung (email, telepon) |
| Rate limiting | Disable tombol kirim selama 30 detik setelah pengiriman berhasil untuk mencegah spam |

### Gambar

| Skenario | Penanganan |
|----------|------------|
| Gambar gagal dimuat | Tampilkan placeholder dengan alt text yang deskriptif |
| Format WebP tidak didukung | Gunakan `<picture>` element dengan fallback ke format JPEG/PNG |

### Dark Mode

| Skenario | Penanganan |
|----------|------------|
| localStorage tidak tersedia (private browsing) | Fallback ke preferensi sistem operasi (`prefers-color-scheme`) |
| Tidak ada preferensi tersimpan dan tidak ada preferensi sistem | Default ke mode terang (light mode) |

### Navigasi

| Skenario | Penanganan |
|----------|------------|
| JavaScript disabled | Navigasi tetap berfungsi sebagai anchor links standar (graceful degradation) |
| Smooth scroll tidak didukung | Fallback ke scroll instan (browser default) |

---

## Testing Strategy

### Pendekatan Pengujian Ganda

Proyek ini menggunakan kombinasi **unit tests**, **property-based tests**, dan **integration tests** untuk cakupan pengujian yang komprehensif.

### Framework Pengujian

- **Test Runner**: Vitest (terintegrasi dengan ekosistem Vite/Astro)
- **Property-Based Testing**: fast-check (library PBT untuk TypeScript/JavaScript)
- **Accessibility Testing**: axe-core (automated WCAG audit)
- **Component Testing**: @testing-library (untuk testing komponen yang di-render)

### Unit Tests (Example-Based)

Fokus pada skenario spesifik dan edge cases:

1. **Rendering komponen**: Verifikasi setiap bagian (Hero, About, Skills, dll.) merender konten yang benar dari data statis
2. **Navigasi**: Verifikasi anchor links, hamburger menu toggle, fixed positioning
3. **SEO**: Verifikasi meta tags, semantic HTML structure, Open Graph tags
4. **Aksesibilitas**: Verifikasi alt text, ARIA labels, keyboard navigation
5. **Responsif**: Verifikasi layout changes di breakpoints (320px, 768px, 1024px, 1920px)
6. **Dark mode**: Verifikasi toggle behavior, class switching, system preference detection

### Property-Based Tests

Setiap property test dikonfigurasi dengan minimum **100 iterasi** dan di-tag dengan referensi ke property di dokumen desain.

| Property | Deskripsi | Tag |
|----------|-----------|-----|
| 1 | Proficiency indicator accuracy | Feature: portfolio-website, Property 1: Proficiency indicator accuracy |
| 2 | Project card completeness | Feature: portfolio-website, Property 2: Project card completeness |
| 3 | Project filter correctness | Feature: portfolio-website, Property 3: Project filter correctness |
| 4 | Experience timeline ordering | Feature: portfolio-website, Property 4: Experience timeline ordering |
| 5 | Contact form validation detects invalid input | Feature: portfolio-website, Property 5: Contact form validation detects invalid input |
| 6 | Contact form validation accepts valid input | Feature: portfolio-website, Property 6: Contact form validation accepts valid input |
| 7 | Theme preference round-trip | Feature: portfolio-website, Property 7: Theme preference round-trip |

### Integration Tests

1. **Build output**: Verifikasi `astro build` menghasilkan file statis (HTML, CSS, JS) tanpa error
2. **EmailJS integration**: Mock EmailJS SDK, verifikasi flow pengiriman formulir end-to-end
3. **Accessibility audit**: axe-core scan untuk WCAG 2.1 AA compliance

### Performance Tests

1. **Lighthouse CI**: Jalankan Lighthouse audit otomatis pada setiap build
   - Performance score harus > 95
   - First Contentful Paint < 1.5 detik
   - Total Blocking Time < 200ms
   - Cumulative Layout Shift < 0.1
2. **Bundle size monitoring**: Verifikasi total JavaScript < 50KB gzipped setelah build
3. **CSS size monitoring**: Verifikasi total CSS < 10KB gzipped setelah Tailwind purge
4. **No external CDN dependencies**: Scan output HTML untuk memastikan tidak ada panggilan ke CDN eksternal (Google Fonts, cdnjs, unpkg, dll.)
5. **No animation libraries**: Verifikasi `package.json` tidak mengandung library animasi (gsap, framer-motion, aos, animate.css, particles.js, swiper, slick)

### Smoke Tests

1. **Static data files**: Verifikasi semua file data (profile.ts, skills.ts, projects.ts, experience.ts) dapat di-import tanpa error
2. **Build process**: Verifikasi `npm run build` berhasil tanpa error
3. **Tailwind configuration**: Verifikasi darkMode: 'class' terkonfigurasi
4. **No server dependencies**: Verifikasi output build tidak memerlukan Node.js runtime
