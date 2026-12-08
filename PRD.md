# PRD — Personal Portfolio Website

**Owner:** Rafi Ahmad Al Farisi
**Role:** Full-Stack Developer
**Document version:** 1.0
**Status:** Draft — awaiting content/assets
**Last updated:** 2026-11-10

---

## 1. Ringkasan

Website portfolio personal untuk menampilkan kemampuan membangun software dari frontend hingga backend. Fokus utama bukan dekorasi visual, tetapi **project nyata, keputusan teknis, arsitektur, dan implementasi**.

Portfolio harus terasa seperti **developer portfolio**, bukan portfolio UI/UX designer. Kesan akhir yang ingin dicapai:

> "This developer actually builds things."

### 1.1 Tujuan

- Menunjukkan project nyata yang sudah dibangun (web, mobile, IoT, backend).
- Menunjukkan kemampuan frontend, backend, database, API, dan integrasi sistem.
- Menjelaskan problem solving dan technical decision di balik setiap project.
- Menjadi titik masuk bagi recruiter menuju GitHub, resume, dan kontak.

### 1.2 Non-goals

- Tidak membuat klaim skill level (`90%`, `Expert`, `Advanced`).
- Tidak membuat statistik, jumlah pengguna, atau pencapaian yang tidak terverifikasi.
- Tidak membuat versi web palsu dari project mobile.
- Tidak menggunakan lorem ipsum.
- Tidak membuat CMS, backend, auth, atau blog pada versi pertama.
- Tidak membuat dark mode pada versi pertama (dapat ditambahkan nanti).
- Tidak menampilkan GitHub statistics.

---

## 2. Target Audience

1. **Recruiter / hiring manager** — melakukan scan cepat 30–60 detik: siapa, stack apa, project apa, bagaimana cara menghubungi.
2. **Technical interviewer / engineer** — membaca case study: arsitektur, trade-off, solusi masalah.
3. **Klien / kolaborator** — menilai apakah mampu membangun solusi nyata.

Implikasi desain:

- Informasi penting (nama, role, project) terlihat tanpa scroll berlebihan.
- Case study dapat dipindai (heading jelas, ringkasan singkat, detail teknis di bawah).
- Tidak ada elemen dekoratif yang mengalahkan konten project.

---

## 3. Success Criteria

Bersifat kualitatif dan dapat diverifikasi saat review:

- [ ] Recruiter dapat memahami identitas, role, dan 2 project utama dalam < 60 detik.
- [ ] Setiap project memiliki halaman case study sendiri (bukan modal).
- [ ] Tidak ada konten, link, atau angka yang dikarang. Semua data belum tersedia memakai placeholder.
- [ ] Kebunku tetap ditampilkan sebagai **mobile app** dengan mockup smartphone.
- [ ] Tambah project baru hanya perlu mengedit satu file data.
- [ ] Responsive di 360px, 768px, 1024px, 1440px tanpa horizontal overflow.
- [ ] Lighthouse (production build) target: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- [ ] Semua navigasi dan tombol dapat diakses keyboard.

> Catatan: angka Lighthouse di atas adalah *acceptance target*, bukan klaim hasil project.

---

## 4. Tech Stack & Constraints

| Area | Pilihan |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Font | `next/font` (sans + mono) |
| Rendering | Static generation (SSG) untuk semua halaman |
| Deployment | Vercel (target) |

Batasan:

- Tidak menambah library animasi berat. Animasi memakai CSS + `IntersectionObserver` (custom hook) dan menghormati `prefers-reduced-motion`.
- Tidak menambah UI kit eksternal. Komponen dibuat sendiri dan reusable.
- Tidak ada database atau API pada website portfolio.
- Semua konten project berasal dari satu sumber data bertipe.

---

## 5. Information Architecture

```text
/                       → Home (single page, anchor sections)
  #home                 → Hero
  #projects             → Selected Projects
  #skills               → Core Stack
  #about                → About + How I Build
  #contact              → Contact

/projects/[slug]        → Project detail (reusable template)
```

Navbar: `Home`, `Projects`, `About`, `Skills`, `Contact` + tombol `Resume`.

Pemetaan navbar:

| Label | Target |
|---|---|
| Home | `/#home` |
| Projects | `/#projects` |
| About | `/#about` |
| Skills | `/#skills` |
| Contact | `/#contact` |
| Resume | `[Add Resume URL]` (placeholder) |

Catatan: navbar muncul di home dan di halaman project detail. Di halaman detail, item anchor mengarah kembali ke home (`/#projects`, dst.).

---

## 6. Halaman & Section

### 6.1 Navbar

- Sticky di atas, latar solid dengan border bawah tipis, tinggi konsisten.
- Logo/nama singkat di kiri, menu di tengah/kanan, tombol Resume di kanan.
- Mobile: hamburger menu (Lucide `Menu` / `X`), panel dropdown sederhana, tutup saat link diklik atau `Escape` ditekan.
- Active state untuk section yang sedang dilihat (opsional, scroll-spy ringan).
- Resume sebagai tombol outline kecil. Jika URL belum ada, tombol tetap tampil tetapi menuju placeholder yang jelas (bukan link mati tanpa keterangan).

### 6.2 Hero (`#home`)

Konten:

- Nama: **Rafi Ahmad Al Farisi**
- Role: **Full-Stack Developer**
- Subtitle: *Building practical web applications, backend systems, and connected digital solutions.*
- Deskripsi singkat: membangun aplikasi dari frontend hingga backend, terbiasa bekerja dengan API, database, dan teknologi pendukung.
- CTA primer: **View Projects** → `#projects`
- CTA sekunder: **GitHub** → `[Add GitHub URL]`

Aturan visual:

- Tanpa ilustrasi developer, tanpa avatar generik, tanpa gradient besar.
- Boleh memakai aksen teknis kecil: label mono seperti `// full-stack developer`, garis grid halus, atau status badge netral.
- Tidak menampilkan angka statistik apa pun.

### 6.3 Core Stack (`#skills`)

Tujuan: menunjukkan teknologi utama yang sering dipakai, tanpa klaim level.

Kategori dan item:

- **Frontend:** TypeScript, Next.js, React, Vue, Tailwind CSS
- **Backend:** Node.js, Express, REST API
- **Database:** PostgreSQL, MySQL, Prisma, Supabase
- **Mobile:** React Native
- **Real-time & IoT:** Socket.IO, Redis, Server-Sent Events, ESP32
- **Tools:** Git, GitHub, Vercel

Format: grid kartu per kategori; tiap kartu berisi judul kategori + badges teknologi. Ikon Lucide opsional dan netral. **Tidak ada progress bar, persentase, atau label level.**

### 6.4 Selected Projects (`#projects`)

Section utama. Project card wajib memuat:

- Thumbnail (screenshot nyata; mobile memakai mockup smartphone).
- Nama project.
- Kategori.
- Short description.
- Technology tags (maks. ±6 tampil, sisanya `+n` bila perlu).
- **View Case Study** → `/projects/[slug]`.
- **Live Demo** hanya jika URL tersedia.
- **GitHub** hanya jika URL tersedia.

Aturan:

- Project card mengambil data dari `projects` data source.
- Hanya project dengan `featured: true` tampil di section ini.
- Project mobile tidak boleh digambarkan sebagai browser window.
- Jika screenshot belum tersedia, tampilkan placeholder berlabel `[Add screenshot]` — bukan gambar rekaan.

Urutan default:

1. Kebunku
2. Warung Seblak Mamah Zahwa
3. (Project berikutnya ditambahkan lewat data: ActHub, FELO, Expense Tracker, dst.)

### 6.5 How I Build (`#about`)

Alur vertikal/stepper:

```text
Understand → Design → Build → Integrate → Test → Deploy
```

Penjelasan singkat per tahap (final copy menyesuaikan gaya penulis):

- **Understand** — memahami masalah, pengguna, dan batasan sebelum menulis kode.
- **Design** — merancang alur data, skema database, dan kontrak API.
- **Build** — implementasi frontend dan backend secara bertahap dan terukur.
- **Integrate** — menghubungkan UI, API, database, dan sistem eksternal.
- **Test** — memverifikasi alur utama dan menangani edge case.
- **Deploy** — merilis, memantau, dan memperbaiki berdasarkan penggunaan nyata.

Visual: diagram alur sederhana, garis tipis, label mono. Harus tetap terbaca dan tidak overflow di mobile (berubah menjadi vertical stack).

### 6.6 About (`#about`)

Paragraf pendek, personal, tanpa klaim senior/expert. Arah konten:

> I'm a Computer Science student interested in software development and building practical applications. I enjoy turning ideas and real-world problems into working software, from frontend interfaces and backend services to database and system integrations.

Fokus: software development, full-stack development, building practical applications, learning through projects.

### 6.7 GitHub / Code

Judul: **More Code, Less Talk.**

Deskripsi: *Explore more of my experiments, applications, and development work on GitHub.*

CTA: **Visit GitHub** → `[Add GitHub URL]`.

Tanpa statistik, grafik kontribusi, atau angka repo.

### 6.8 Contact (`#contact`)

Judul: **Let's build something useful.**

Menampilkan:

- Email → `[Add Email]`
- GitHub → `[Add GitHub URL]`
- LinkedIn → `[Add LinkedIn URL]`

CTA: **Get in Touch** (`mailto:` setelah email tersedia).

### 6.9 Footer

Sederhana: nama, tahun (dihitung otomatis), tautan sosial, dan keterangan singkat. Tanpa jam/animasi berlebihan.

---

## 7. Project Detail Page — `/projects/[slug]`

Template reusable, **bukan modal**. Struktur urutan:

```text
Project Header        (nama, kategori, tahun, status, link aksi)
Project Preview       (screenshot / mockup mobile / video)
Overview              (ringkasan project)
Problem               (masalah yang diselesaikan)
What I Built          (fitur yang benar-benar diimplementasikan)
Architecture          (diagram alur)
Technical Challenges  (Challenge → Approach → Solution)
Solution              (ringkasan keputusan akhir)
Tech Stack            (dikelompokkan per area)
My Contribution       (peran spesifik)
Demo                  (screenshot, video, live demo bila ada)
GitHub                (repository bila ada)
```

Aturan:

- Konten mengambil dari `project` data source berdasarkan `slug`.
- `generateStaticParams` untuk semua project; `notFound()` jika slug tidak ada.
- Section yang datanya kosong **tidak dirender** (bukan menampilkan bagian kosong).
- Navigasi prev/next project opsional di bagian bawah.
- Breadcrumb / back link ke `/#projects`.
- Semua link eksternal memakai `target="_blank"` + `rel="noopener noreferrer"`.

---

## 8. Data Model

Satu file sumber data: `src/data/projects.ts` (beserta helper selectors). Semua komponen membaca dari tipe berikut.

```ts
export type ProjectStatus = "completed" | "in-progress";

export type MediaKind = "mobile" | "web" | "video" | "diagram";

export interface ProjectMedia {
  kind: MediaKind;
  src: string;          // path lokal di /public, atau "[Add screenshot]"
  alt: string;
  caption?: string;
}

export interface TechGroup {
  label: string;        // "Mobile", "Backend", "Database", dst.
  items: string[];
}

export interface Feature {
  title: string;
  detail?: string;
}

export interface Challenge {
  title: string;
  challenge: string;    // masalah
  approach: string;     // pendekatan
  solution: string;     // hasil implementasi
}

export interface ArchitectureStep {
  label: string;
  detail?: string;
}

export interface Architecture {
  summary: string;
  flow: ArchitectureStep[];
  realtime?: {
    title: string;
    flow: ArchitectureStep[];
  };
  notes?: string[];
}

export interface ProjectLinks {
  demo?: string;        // "[Add Live Demo URL]" atau kosong
  github?: string;      // "[Add GitHub URL]" atau kosong
  video?: string;       // "[Add Video URL]" atau kosong
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  tagline: string;          // satu baris untuk card
  description: string;      // ringkasan 1–2 kalimat
  year?: string;
  status: ProjectStatus;
  featured: boolean;
  order: number;

  overview: string;
  problem: string[];
  features: Feature[];

  architecture: Architecture;
  challenges: Challenge[];
  solutions: string[];

  techStack: TechGroup[];
  contribution: string[];

  media: ProjectMedia[];
  thumbnail: ProjectMedia;
  links: ProjectLinks;
}
```

Contoh entri (placeholder yang jelas, bukan konten karangan):

```ts
{
  slug: "kebunku",
  name: "Kebunku",
  category: "Mobile App · IoT · Backend",
  tagline: "IoT hydroponic monitoring from ESP32 to a mobile app.",
  description:
    "An IoT-based hydroponic monitoring and management system connecting sensor data from ESP32 with a mobile application and backend services.",
  status: "completed",
  featured: true,
  order: 1,
  thumbnail: {
    kind: "mobile",
    src: "[Add screenshot: Kebunku mobile app]",
    alt: "Kebunku mobile application screenshot",
  },
  links: {
    github: "[Add GitHub URL]",
    demo: "[Add Live Demo URL]",
    video: "[Add Video URL]",
  },
  // ...section lain diisi berdasarkan implementasi aktual
}
```

Catatan data:

- Field opsional yang belum diisi dibiarkan kosong/undefined; UI tidak merender section terkait.
- Nilai string placeholder di atas **wajib terlihat jelas sebagai placeholder**, bukan dirender seperti konten final atau link aktif.
- Menambah project baru = menambah satu objek `Project` pada array. Tidak perlu mengubah komponen.

---

## 9. Konten Project Baseline

Data berikut adalah **satu-satunya informasi yang sudah terverifikasi**. Selebihnya harus diisi oleh owner atau memakai placeholder.

### 9.1 Kebunku

- **Slug:** `kebunku`
- **Category:** Mobile App · IoT · Backend
- **Media:** mobile app (React Native / Expo) — **wajib mockup smartphone**
- **Description:** An IoT-based hydroponic monitoring and management system connecting sensor data from ESP32 with a mobile application and backend services.
- **Technologies:** React Native (Expo), Node.js, Express, TypeScript, Prisma, PostgreSQL, Redis, Socket.IO, ESP32
- **Architecture (sesuai implementasi):**

```text
ESP32 + Sensors
       ↓
Backend API
       ↓
Database
       ↓
Real-time Layer
       ↓
Mobile Application
```

- **Tech stack grouping:** Mobile / Backend / Database / Real-time / IoT
- **Features, challenges, contribution, demo, video, GitHub, live demo:** `[Add ...]`

Larangan khusus Kebunku:

- Tidak membuat versi web.
- Tidak membuat browser mockup.
- Tidak membuat screenshot palsu. Gunakan placeholder berlabel.

### 9.2 Warung Seblak Mamah Zahwa

- **Slug:** `warung-seblak-mamah-zahwa`
- **Category:** Full-Stack Web Application
- **Media:** web app screenshot
- **Description:** A full-stack ordering and management system for an UMKM, including customer ordering, admin management, payment verification, stock monitoring, and real-time order updates.
- **Technologies:** Next.js, TypeScript, Express, Prisma, Supabase, PostgreSQL, Server-Sent Events
- **Architecture:**

```text
Customer
   ↓
Next.js
   ↓
Express API
   ↓
Prisma
   ↓
PostgreSQL / Supabase
```

- **Fitur kandidat (hanya tampilkan yang benar-benar ada):**
  - customer ordering
  - admin dashboard
  - QRIS payment verification
  - stock monitoring
  - order management
  - real-time order updates
- **Technical challenge kandidat:** memperbarui status order secara real-time tanpa polling terus-menerus, menggunakan Server-Sent Events — **hanya jika fitur ini benar-benar diimplementasikan**.
- **Live demo, GitHub, contribution:** `[Add ...]`

### 9.3 Daftar project berikutnya (belum dibuat)

- ActHub
- FELO
- Expense Tracker

Semua detail: `[Add description]`.

---

## 10. Content Rules (Wajib)

1. **Jangan mengarang** fitur, teknologi, statistik, jumlah pengguna, performance improvement, achievement, deployment, URL, repository, atau hasil project.
2. Informasi yang belum tersedia memakai placeholder literal:
   - `[Add description]`
   - `[Add GitHub URL]`
   - `[Add Live Demo URL]`
   - `[Add screenshot]`
   - `[Add Resume URL]`
   - `[Add Email]`
   - `[Add LinkedIn URL]`
   - `[Add Video URL]`
3. Placeholder harus tampil sebagai placeholder (styling berbeda / label jelas), tidak menyamar sebagai konten final dan tidak menjadi link yang bisa diklik.
4. Dilarang lorem ipsum.
5. Dilarang menyebut "expert", "senior", "advanced", atau klaim pengalaman bertahun-tahun tanpa dasar.
6. Project mobile tidak boleh diubah menjadi web app.
7. Teknologi per project hanya yang tercantum di data project tersebut.
8. Tidak menampilkan badge "Available for work" atau status sejenis kecuali diminta.

---

## 11. Design System

### 11.1 Arah visual

Modern engineering portfolio: clean, minimal, technical, professional, dengan karakter personal. Prioritaskan konten dan keterbacaan.

### 11.2 Palet

| Token | Nilai | Pemakaian |
|---|---|---|
| `background` / `paper` | `#F8FAFC` | Latar utama (cool slate tint) |
| `surface` | `#FFFFFF` | Kartu & kontainer |
| `foreground` / `ink` | `#0F172A` | Teks utama (high contrast) |
| `muted` | `#64748B` | Teks sekunder |
| `border` / `line` | `#E2E8F0` | Border tipis |
| `accent` | `#20A4F3` | Warna aksen utama (Electric Sky Blue) |
| `accent-dark` | `#0B82D0` | Hover state tombol & aksen teks kontras |
| `accent-soft` | `#EBF7FE` | Latar badge/tag & highlight sekunder |
| `art-background` | Vector Blueprint & Aurora Mesh | Seni latar belakang (line art & gradient glows) |

Aturan:

- Satu accent color saja. Tidak ada gradient besar, tidak ada multi-warna kategori.
- Kontras teks memenuhi WCAG AA.

### 11.3 Tipografi

- Sans: Inter atau Geist Sans via `next/font`, untuk heading dan body.
- Mono: JetBrains Mono atau Geist Mono, untuk label kecil, tag teknologi, dan elemen diagram.
- Skala responsif: heading `text-4xl → text-6xl` per breakpoint; body `text-base → text-lg`.
- Line-height lega, maksimal lebar paragraf ±70ch.

### 11.4 Layout & Spacing

- Container `max-w-6xl`, padding horizontal `px-4 → px-6 → px-8`.
- Section spacing `py-20 → py-28 → py-32`.
- Grid 12 kolom di desktop; project card grid `1 → 2` kolom.
- Border radius sedang (`rounded-xl`), border 1px, shadow sangat halus (`shadow-sm`) atau tanpa shadow.

### 11.5 Background pattern

- Grid halus opsional di hero dan beberapa section (garis `1px`, opacity rendah), dibuat dengan CSS `background-image` — bukan gambar besar.
- Tidak boleh mengganggu keterbacaan.

### 11.6 Motion

- Fade + translate maksimal 12px saat elemen masuk viewport.
- Durasi 150–300ms, easing standar.
- Hover pada card: border/accent berubah halus, tanpa scale berlebihan.
- Semua animasi dimatikan bila `prefers-reduced-motion: reduce`.

### 11.7 Ikon

- Lucide React ukuran 16–20px, stroke konsisten.
- Ikon hanya untuk fungsi/label, bukan dekorasi acak.

---

## 12. Responsive Requirements

| Breakpoint | Perilaku |
|---|---|
| Mobile (< 640px) | 1 kolom, navbar hamburger, diagram vertikal, mockup mobile proporsional, tombol full-width bila perlu |
| Tablet (640–1024px) | 2 kolom project card bila cukup, spacing menyesuaikan |
| Desktop (≥ 1024px) | Navbar penuh, layout 12 kolom, project detail 2 kolom (konten + sidebar tech/links) |

Ketentuan wajib:

- Tidak ada horizontal scroll/overflow di semua breakpoint, termasuk diagram arsitektur.
- Diagram panjang memakai layout vertikal dan `min-w-0` / `break-words`.
- Screenshot mobile memakai aspect ratio tetap (mis. 9:19.5) agar tidak distorsi.
- Screenshot web memakai aspect ratio 16:10 atau 16:9 dan `next/image` dengan `sizes`.
- Target sentuh minimal 44px untuk tombol dan link utama.

---

## 13. Accessibility

- Struktur semantic: `header`, `nav`, `main`, `section` dengan heading berurutan, `footer`.
- Skip link ke konten utama.
- `aria-label` pada ikon-only button (menu, social).
- Focus ring jelas (`focus-visible`) dan tidak dihilangkan.
- Keyboard: menu mobile dapat dibuka/ditutup, fokus terkelola.
- Semua gambar punya `alt` deskriptif; placeholder punya `alt` yang menjelaskan status.
- Tidak menyampaikan informasi hanya lewat warna.

---

## 14. SEO & Metadata

- `metadata` per halaman: title, description, canonical.
- Open Graph + Twitter card. OG image dapat memakai static image sederhana.
- `sitemap.ts` dan `robots.ts`.
- Project detail: title `{Project} — Rafi Ahmad Al Farisi`.
- Bahasa konten: Inggris (copy UI dan case study), konsisten.

---

## 15. Struktur Folder (target)

```text
portfolio/
├─ PRD.md
├─ public/
│  ├─ projects/
│  │  ├─ kebunku/
│  │  │  └─ [screenshots].png
│  │  └─ warung-seblak/
│  │     └─ [screenshots].png
│  └─ resume.pdf
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx
│  │  ├─ globals.css
│  │  ├─ not-found.tsx
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  └─ projects/
│  │     └─ [slug]/
│  │        └─ page.tsx
│  ├─ components/
│  │  ├─ layout/        (Navbar, Footer, Container, Section)
│  │  ├─ sections/      (Hero, CoreStack, SelectedProjects, About, HowIBuild, GitHubCTA, Contact)
│  │  ├─ projects/      (ProjectCard, ProjectHeader, ProjectPreview, ArchitectureDiagram, ChallengeCard, TechStack, ProjectLinks)
│  │  └─ ui/            (Button, Badge, Card, SectionHeading, SmartLink, PlaceholderMedia, Reveal)
│  ├─ data/
│  │  ├─ projects.ts
│  │  ├─ skills.ts
│  │  └─ site.ts        (email, github, linkedin, resume)
│  ├─ lib/
│  │  └─ utils.ts       (cn, date, selectors)
│  └─ types/
│     └─ project.ts
└─ ...config files
```

Prinsip komponen:

- `ProjectCard` dan seluruh section project detail hanya menerima data, tanpa hardcode konten.
- `SmartLink` menangani link nyata vs placeholder (placeholder tidak dirender sebagai anchor).
- `PlaceholderMedia` menggambar frame kosong berlabel; untuk `kind: "mobile"` memakai mockup smartphone.

---

## 16. Asset yang Dibutuhkan

Belum tersedia — wajib diisi owner sebelum konten final:

- [ ] Screenshot Kebunku (mobile, minimal 1; ideal 3–4: home/dashboard, monitoring, detail, riwayat)
- [ ] Video demo Kebunku `[Add Video URL]` (opsional)
- [ ] Screenshot Warung Seblak (web, minimal 1; ideal: halaman order, admin dashboard, detail pesanan)
- [ ] Resume PDF `[Add Resume URL]`
- [ ] URL GitHub, Live Demo per project
- [ ] Email, GitHub profile, LinkedIn
- [ ] Detail fitur & challenge aktual per project (untuk mengganti placeholder)

Selama asset belum ada, website **tetap build dan tampil** dengan placeholder berlabel.

---

## 17. Acceptance Criteria

### Navigasi & halaman
- [ ] Navbar sticky dengan Home, Projects, About, Skills, Contact, Resume.
- [ ] Menu mobile berfungsi dan accessible.
- [ ] `/projects/[slug]` merender project yang benar; slug tidak valid → `not-found`.
- [ ] Tidak ada case study berbentuk modal.

### Konten
- [ ] Hero, Core Stack, Selected Projects, About, How I Build, GitHub CTA, Contact lengkap sesuai brief.
- [ ] Tidak ada skill bar/persentase/label level.
- [ ] Tidak ada statistik atau klaim palsu.
- [ ] Kebunku tampil sebagai mobile app dengan mockup smartphone.
- [ ] Semua link tanpa data tampil sebagai placeholder, bukan anchor mati.

### Arsitektur kode
- [ ] Data project terpisah dari komponen (`src/data/projects.ts` + tipe).
- [ ] Menambah project baru hanya mengedit file data.
- [ ] Komponen reusable dan tidak duplikasi markup section detail.
- [ ] TypeScript strict tanpa error; build produksi sukses.

### Visual & responsive
- [ ] Konsisten dengan design system, satu accent color.
- [ ] Tidak ada overflow horizontal di 360/768/1024/1440.
- [ ] Diagram arsitektur terbaca di mobile.
- [ ] Animasi subtle dan menghormati reduced motion.

### Kualitas
- [ ] `next build` sukses.
- [ ] Lint/typecheck bersih.
- [ ] Tidak ada gambar tanpa `alt`.
- [ ] Metadata, sitemap, robots tersedia.

---

## 18. Roadmap Implementasi

1. **Fase 0 — PRD** (dokumen ini).
2. **Fase 1 — Fondasi:** scaffold Next.js + TS + Tailwind, font, design tokens, `Container`, `Button`, `Badge`, `Card`, `SectionHeading`.
3. **Fase 2 — Data layer:** tipe `Project`, `projects.ts`, `skills.ts`, `site.ts`, selector helper.
4. **Fase 3 — Home:** Navbar, Hero, Core Stack, Selected Projects, How I Build, About, GitHub CTA, Contact, Footer.
5. **Fase 4 — Project detail:** template `/projects/[slug]`, `ArchitectureDiagram`, `ChallengeCard`, mockup mobile, placeholder media.
6. **Fase 5 — Konten:** isi data terverifikasi + placeholder, siap menerima asset asli.
7. **Fase 6 — Polish & QA:** responsive, a11y, SEO, performa, lint/typecheck/build.

---

## 19. Open Questions (perlu jawaban owner)

1. URL GitHub profile dan repository per project?
2. Apakah Warung Seblak punya live demo yang boleh dipublikasikan?
3. Apakah Kebunku punya video demo yang bisa ditautkan?
4. Email, LinkedIn, dan file resume final?
5. Detail fitur/contribution aktual Kebunku dan Warung Seblak (menggantikan placeholder)?
6. Apakah perlu halaman daftar project terpisah (`/projects`) di luar section home?
7. Apakah tahun pengerjaan tiap project boleh ditampilkan?

---

## 20. Definition of Done

Website dapat di-build dan dijalankan secara lokal, seluruh halaman dan navigasi berfungsi, tidak ada konten atau tautan karangan, seluruh data project bersumber dari satu file data bertipe, responsive di semua breakpoint target, dan siap menerima asset serta link asli tanpa perubahan struktur kode.
