# Dokumen Persyaratan (Requirements Document)

## Pendahuluan

Website portofolio untuk seorang programmer full-stack dengan fokus utama di backend development menggunakan Laravel dan Go. Website ini bertujuan untuk menampilkan pengalaman kerja selama 5 tahun, proyek-proyek yang telah dikerjakan, keahlian teknis, dan informasi kontak profesional. Website ini akan menjadi representasi digital yang profesional untuk menarik klien atau perekrut potensial. Website ini dirancang sebagai website statis sepenuhnya tanpa menggunakan database atau backend server, dengan semua data konten disimpan sebagai file statis dalam kode sumber.

## Glosarium

- **Website_Portofolio**: Aplikasi web satu halaman atau multi-halaman yang menampilkan informasi profesional pemilik
- **Pengunjung**: Pengguna yang mengakses website portofolio melalui browser
- **Bagian_Hero**: Area utama di bagian atas halaman yang menampilkan ringkasan singkat dan identitas profesional
- **Bagian_Tentang**: Seksi yang menampilkan informasi detail tentang latar belakang dan pengalaman profesional
- **Bagian_Keahlian**: Seksi yang menampilkan daftar teknologi dan kemampuan teknis, termasuk pendekatan coding (AI, manual, atau keduanya)
- **Bagian_Proyek**: Seksi yang menampilkan portofolio proyek-proyek yang telah dikerjakan, dengan tautan ke website proyek eksternal yang sudah live
- **Pendekatan_Coding**: Indikator yang menunjukkan kemampuan pemilik portofolio dalam coding menggunakan AI, secara manual, atau kombinasi keduanya
- **Bagian_Pengalaman**: Seksi yang menampilkan riwayat pekerjaan secara kronologis
- **Bagian_Kontak**: Seksi yang menyediakan formulir atau informasi untuk menghubungi pemilik portofolio
- **Navigasi**: Komponen yang memungkinkan pengunjung berpindah antar bagian website
- **Responsif**: Kemampuan website untuk menyesuaikan tampilan di berbagai ukuran layar (desktop, tablet, mobile)
- **Data_Statis**: Data yang disimpan langsung dalam kode sumber berupa file JSON, file Markdown, atau objek dalam komponen, tanpa memerlukan database atau backend server
- **Layanan_Email_Klien**: Layanan pihak ketiga berbasis client-side (seperti EmailJS atau Formspree) yang memungkinkan pengiriman email langsung dari browser tanpa backend server
- **Tailwind_CSS**: Framework CSS utility-first yang digunakan untuk styling website, memungkinkan pembuatan desain responsif dan konsisten melalui kelas utilitas langsung di HTML
- **Node_JS**: Runtime JavaScript yang digunakan sebagai lingkungan build website, menjalankan tooling pengembangan seperti bundler, framework frontend, dan proses build statis

## Persyaratan

### Persyaratan 1: Navigasi Website

**User Story:** Sebagai pengunjung, saya ingin dapat menavigasi antar bagian website dengan mudah, sehingga saya dapat menemukan informasi yang saya butuhkan dengan cepat.

#### Kriteria Penerimaan

1. THE Website_Portofolio SHALL menampilkan Navigasi tetap (fixed) di bagian atas halaman dengan tautan ke semua bagian utama
2. WHEN pengunjung mengklik tautan navigasi, THE Website_Portofolio SHALL menggulir halaman secara halus (smooth scroll) ke bagian yang dituju
3. WHILE pengunjung menggulir halaman, THE Navigasi SHALL tetap terlihat di bagian atas layar
4. WHEN website diakses pada layar dengan lebar kurang dari 768px, THE Navigasi SHALL berubah menjadi menu hamburger yang dapat dibuka dan ditutup

### Persyaratan 2: Bagian Hero

**User Story:** Sebagai pengunjung, saya ingin melihat ringkasan singkat tentang pemilik portofolio saat pertama kali membuka website, sehingga saya langsung memahami siapa pemilik dan apa keahlian utamanya.

#### Kriteria Penerimaan

1. THE Bagian_Hero SHALL menampilkan nama lengkap pemilik portofolio
2. THE Bagian_Hero SHALL menampilkan judul profesional "Full-Stack Developer | Backend Specialist"
3. THE Bagian_Hero SHALL menampilkan ringkasan singkat maksimal 2 kalimat yang menyebutkan fokus di Laravel dan Go dengan pengalaman 5 tahun
4. THE Bagian_Hero SHALL menampilkan tombol call-to-action yang mengarah ke Bagian_Kontak
5. THE Bagian_Hero SHALL menampilkan tautan ke profil GitHub (https://github.com/afadhilasn) dan LinkedIn (https://www.linkedin.com/in/afadhilasn/)

### Persyaratan 3: Bagian Tentang

**User Story:** Sebagai pengunjung, saya ingin mengetahui latar belakang profesional pemilik portofolio secara detail, sehingga saya dapat menilai kesesuaian dengan kebutuhan saya.

#### Kriteria Penerimaan

1. THE Bagian_Tentang SHALL menampilkan deskripsi profesional yang mencakup pengalaman 5 tahun di bidang full-stack development
2. THE Bagian_Tentang SHALL menyebutkan spesialisasi di backend development dengan Laravel dan Go
3. THE Bagian_Tentang SHALL menampilkan foto profesional pemilik portofolio
4. THE Bagian_Tentang SHALL menampilkan ringkasan pencapaian utama dalam karir

### Persyaratan 4: Bagian Keahlian Teknis

**User Story:** Sebagai pengunjung, saya ingin melihat daftar keahlian teknis pemilik portofolio yang terorganisir, sehingga saya dapat menilai kemampuan teknisnya.

#### Kriteria Penerimaan

1. THE Bagian_Keahlian SHALL menampilkan keahlian utama: Laravel, Go, PostgreSQL, Tailwind_CSS, dan Node_JS dengan indikator visual yang menonjol
2. THE Bagian_Keahlian SHALL menampilkan bagian "Pendekatan Coding" yang menunjukkan bahwa pemilik portofolio mampu coding dengan AI, secara manual, atau kombinasi keduanya, menggunakan indikator visual berupa ikon atau badge untuk setiap pendekatan
3. THE Bagian_Keahlian SHALL menampilkan tingkat kemahiran untuk setiap keahlian menggunakan indikator visual (progress bar atau rating)
4. WHEN pengunjung mengarahkan kursor ke item keahlian, THE Bagian_Keahlian SHALL menampilkan informasi tambahan berupa tahun pengalaman menggunakan teknologi tersebut

### Persyaratan 5: Bagian Proyek Portofolio

**User Story:** Sebagai pengunjung, saya ingin melihat proyek-proyek yang telah dikerjakan pemilik portofolio, sehingga saya dapat menilai kualitas dan relevansi pekerjaannya.

#### Kriteria Penerimaan

1. THE Bagian_Proyek SHALL menampilkan proyek-proyek dalam format kartu (card) dengan gambar thumbnail, judul, deskripsi singkat, dan teknologi yang digunakan
2. WHEN pengunjung mengklik kartu proyek, THE Website_Portofolio SHALL membuka tautan eksternal ke website proyek yang sudah live di tab baru browser
3. THE Bagian_Proyek SHALL menyimpan URL website eksternal untuk setiap proyek sebagai Data_Statis
4. THE Bagian_Proyek SHALL menyediakan filter berdasarkan teknologi (Laravel, Go, Full-Stack) untuk memudahkan pengunjung menemukan proyek yang relevan
5. THE Bagian_Proyek SHALL menampilkan label peran (Backend, Full-Stack) pada setiap kartu proyek

### Persyaratan 6: Bagian Pengalaman Kerja

**User Story:** Sebagai pengunjung, saya ingin melihat riwayat pekerjaan pemilik portofolio secara kronologis, sehingga saya dapat memahami perkembangan karirnya selama 5 tahun.

#### Kriteria Penerimaan

1. THE Bagian_Pengalaman SHALL menampilkan riwayat pekerjaan dalam format timeline vertikal dengan urutan terbaru di atas
2. THE Bagian_Pengalaman SHALL menampilkan untuk setiap posisi: nama perusahaan, jabatan, periode kerja, dan deskripsi tanggung jawab utama
3. THE Bagian_Pengalaman SHALL menampilkan teknologi yang digunakan di setiap posisi sebagai tag/badge
4. THE Bagian_Pengalaman SHALL mencakup total pengalaman kerja selama 5 tahun

### Persyaratan 7: Bagian Kontak

**User Story:** Sebagai pengunjung, saya ingin dapat menghubungi pemilik portofolio dengan mudah, sehingga saya dapat mendiskusikan peluang kerja sama atau perekrutan.

#### Kriteria Penerimaan

1. THE Bagian_Kontak SHALL menampilkan formulir kontak dengan field: nama, email, subjek, dan pesan
2. WHEN pengunjung mengirim formulir dengan semua field terisi valid, THE Website_Portofolio SHALL mengirim data formulir melalui Layanan_Email_Klien dan menampilkan pesan konfirmasi pengiriman berhasil
3. IF pengunjung mengirim formulir dengan field yang kosong atau format email tidak valid, THEN THE Website_Portofolio SHALL menampilkan pesan error yang spesifik pada field yang bermasalah
4. THE Bagian_Kontak SHALL menampilkan informasi kontak berikut: alamat email (work.afadhilasn@gmail.com), nomor telepon (085156897213), tautan ke profil LinkedIn (https://www.linkedin.com/in/afadhilasn/), dan tautan ke profil GitHub (https://github.com/afadhilasn)
5. THE Website_Portofolio SHALL memproses pengiriman formulir kontak sepenuhnya di sisi klien tanpa memerlukan backend server atau database

### Persyaratan 8: Desain Responsif

**User Story:** Sebagai pengunjung, saya ingin website dapat ditampilkan dengan baik di berbagai perangkat, sehingga saya dapat mengakses portofolio dari desktop, tablet, maupun smartphone.

#### Kriteria Penerimaan

1. THE Website_Portofolio SHALL menampilkan layout yang optimal pada layar dengan lebar minimal 320px hingga 1920px
2. WHEN website diakses pada perangkat mobile (lebar kurang dari 768px), THE Website_Portofolio SHALL menyesuaikan grid layout menjadi satu kolom
3. WHEN website diakses pada perangkat tablet (lebar 768px hingga 1024px), THE Website_Portofolio SHALL menyesuaikan grid layout menjadi dua kolom
4. THE Website_Portofolio SHALL memastikan semua teks dapat dibaca tanpa perlu zoom pada semua ukuran layar yang didukung

### Persyaratan 9: Performa dan SEO

**User Story:** Sebagai pemilik portofolio, saya ingin website saya memiliki performa yang baik dan mudah ditemukan di mesin pencari, sehingga lebih banyak orang dapat menemukan profil profesional saya.

#### Kriteria Penerimaan

1. THE Website_Portofolio SHALL memuat halaman utama dalam waktu kurang dari 3 detik pada koneksi 3G
2. THE Website_Portofolio SHALL menyertakan meta tag yang relevan termasuk title, description, dan Open Graph tags untuk setiap halaman
3. THE Website_Portofolio SHALL menggunakan semantic HTML tags (header, main, section, footer, nav) untuk struktur halaman
4. THE Website_Portofolio SHALL mengoptimalkan semua gambar dengan format modern (WebP) dan lazy loading

### Persyaratan 10: Aksesibilitas

**User Story:** Sebagai pengunjung dengan kebutuhan aksesibilitas, saya ingin dapat mengakses semua konten website menggunakan teknologi bantu, sehingga saya tidak terhalang dalam mendapatkan informasi.

#### Kriteria Penerimaan

1. THE Website_Portofolio SHALL memenuhi standar WCAG 2.1 Level AA untuk kontras warna minimum 4.5:1 pada teks normal
2. THE Website_Portofolio SHALL menyediakan atribut alt text deskriptif pada semua gambar
3. THE Website_Portofolio SHALL dapat dinavigasi sepenuhnya menggunakan keyboard
4. THE Website_Portofolio SHALL menyediakan label ARIA yang sesuai pada semua elemen interaktif

### Persyaratan 11: Mode Gelap (Dark Mode)

**User Story:** Sebagai pengunjung, saya ingin dapat beralih antara mode terang dan mode gelap, sehingga saya dapat membaca konten dengan nyaman sesuai preferensi saya.

#### Kriteria Penerimaan

1. THE Website_Portofolio SHALL menyediakan tombol toggle untuk beralih antara mode terang dan mode gelap
2. WHEN pengunjung mengaktifkan mode gelap, THE Website_Portofolio SHALL mengubah skema warna seluruh halaman ke tema gelap dengan tetap mempertahankan kontras yang memadai
3. THE Website_Portofolio SHALL menyimpan preferensi mode tampilan pengunjung di local storage browser
4. WHEN pengunjung mengakses website untuk pertama kali, THE Website_Portofolio SHALL mendeteksi preferensi sistem operasi pengunjung (prefers-color-scheme) dan menerapkan mode yang sesuai

### Persyaratan 12: Arsitektur Data Statis (Tanpa Database)

**User Story:** Sebagai pemilik portofolio, saya ingin website saya berjalan sepenuhnya tanpa database, sehingga website lebih sederhana, mudah di-deploy, dan tidak memerlukan biaya server backend.

#### Kriteria Penerimaan

1. THE Website_Portofolio SHALL menyimpan semua data konten (proyek, pengalaman kerja, keahlian, dan informasi profil) sebagai Data_Statis dalam file JSON, file Markdown, atau objek langsung di dalam komponen
2. THE Website_Portofolio SHALL berfungsi sepenuhnya sebagai website statis tanpa memerlukan database, backend server, atau API server
3. WHEN pemilik portofolio ingin memperbarui konten, THE Website_Portofolio SHALL memungkinkan pembaruan melalui pengeditan file Data_Statis di kode sumber dan deploy ulang
4. THE Website_Portofolio SHALL dapat di-deploy pada layanan hosting statis (seperti GitHub Pages, Netlify, atau Vercel) tanpa memerlukan konfigurasi database

### Persyaratan 13: Stack Teknologi

**User Story:** Sebagai pemilik portofolio, saya ingin website saya dibangun menggunakan Tailwind CSS dan Node.js, sehingga proses pengembangan lebih efisien dengan utility-first CSS dan ekosistem tooling JavaScript modern.

#### Kriteria Penerimaan

1. THE Website_Portofolio SHALL menggunakan Tailwind_CSS sebagai framework CSS utama untuk seluruh styling dan desain visual
2. THE Website_Portofolio SHALL menggunakan Node_JS sebagai lingkungan build dan runtime untuk proses pengembangan dan pembuatan file statis
3. THE Website_Portofolio SHALL menggunakan framework frontend modern berbasis Node_JS (seperti Next.js, Astro, atau Vite) untuk menghasilkan output website statis
4. WHEN proses build dijalankan, THE Website_Portofolio SHALL menghasilkan file HTML, CSS, dan JavaScript statis yang dapat di-deploy tanpa memerlukan Node_JS di server produksi
5. THE Website_Portofolio SHALL menggunakan konfigurasi Tailwind_CSS yang mendukung mode gelap sesuai dengan Persyaratan 11
