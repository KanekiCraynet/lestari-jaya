---
project: 'PT Lestari Jaya Bangsa — Company Profile Website'
version: '1.0.0'
start_date: 2026-03-02
deadline: 2026-09-01
timezone: 'Asia/Jakarta'
owner: '@KanekiCraynet'
agent: 'claude-plan-agent'
last_updated: 2026-03-03T01:00:00+07:00
status: 'active'
current_milestone: 'M0'
industry: 'Herbal Food'
---

# PLANS.md — PT Lestari Jaya Bangsa

## Tech Stack

| Layer            | Teknologi                   | Deploy                         |
| ---------------- | --------------------------- | ------------------------------ |
| Frontend Public  | Next.js 15 (App Router)     | Vercel                         |
| Frontend Admin   | Next.js 15 (App Router)     | Vercel (subdomain `admin.`)    |
| Backend API      | NestJS + Fastify adapter    | Northflank (Developer Sandbox) |
| Database         | PostgreSQL + Prisma ORM     | Neon (free tier)               |
| Image Storage    | Cloudinary                  | Cloud                          |
| Email            | Resend                      | Cloud                          |
| Rich Text Editor | Tiptap                      | —                              |
| Styling          | TailwindCSS + Shadcn/UI     | —                              |
| Animasi          | Framer Motion               | —                              |
| i18n             | next-intl (ID + EN)         | —                              |
| Data Fetching    | TanStack Query              | —                              |
| Monorepo         | Turborepo + pnpm workspaces | —                              |
| CI/CD            | GitHub Actions              | —                              |
| Error Monitoring | Sentry                      | Cloud                          |
| Uptime Monitor   | UptimeRobot                 | Cloud                          |
| Analytics        | Google Analytics 4          | Cloud                          |

## Progress Summary

| Milestone          | Total Tasks | Done   | In Progress | Pending | Completion |
| ------------------ | ----------- | ------ | ----------- | ------- | ---------- |
| M0 Setup           | 12          | 9      | 0           | 3       | 75%        |
| M1 Backend         | 10          | 3      | 0           | 7       | 30%        |
| M2 Frontend Public | 12          | 0      | 0           | 12      | 0%         |
| M3 Admin Panel     | 9           | 0      | 0           | 9       | 0%         |
| M4 Integrasi       | 7           | 0      | 0           | 7       | 0%         |
| M5 Launch          | 8           | 0      | 0           | 8       | 0%         |
| M6 Stabilisasi     | 5           | 0      | 0           | 5       | 0%         |
| **Total**          | **63**      | **12** | **0**       | **51**  | **19%**    |

**Next action:** Selesaikan M0 (T0.9 Vercel deploy, T0.10 Northflank setup, T0.11 Cloudinary setup), lalu lanjut ke M1 CRUD modules.

## Repository Structure

```
lestari-jaya-bangsa/
├── apps/
│   ├── web/          # Next.js 15 → domain.com (Vercel)
│   ├── admin/        # Next.js 15 → admin.domain.com (Vercel)
│   └── api/          # NestJS    → Northflank
├── packages/
│   ├── ui/           # Shared komponen (Shadcn base)
│   ├── types/        # Shared TypeScript types/interfaces
│   └── config/       # Shared ESLint, TypeScript, Tailwind config
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy-api.yml
├── turbo.json
├── package.json      # pnpm workspaces root
└── PLANS.md
```

## Halaman & Fitur

### Public Website (`apps/web`)

- `/` — Landing + Hero (Framer Motion, CTA ke produk & kontak)
- `/about` — Sejarah perusahaan, visi-misi, tim
- `/products` — Katalog produk herbal (grid)
- `/products/[slug]` — Detail produk + link Tokopedia & Shopee
- `/blog` — Daftar artikel kesehatan & herbal
- `/blog/[slug]` — Detail artikel
- `/certifications` — BPOM, halal cert, ISO, penghargaan
- `/contact` — Form inquiry + Google Maps embed

### Admin Panel (`apps/admin` → `admin.domain.com`)

- Login admin (JWT)
- Dashboard: ringkasan statistik
- Manajemen Produk (CRUD + upload gambar)
- Manajemen Artikel/Blog (CRUD + Tiptap rich text)
- Manajemen Sertifikasi (CRUD)
- Manajemen Inquiry (list, baca, ubah status)

## Prisma Schema (Ringkasan)

```prisma
model User          { id, email, password, role, createdAt, updatedAt }
model Product       { id, slug, nameId, nameEn, descriptionId, descriptionEn,
                      image, category, tokopediaUrl, shopeeUrl, isActive, ... }
model Article       { id, slug, titleId, titleEn, contentId, contentEn,
                      thumbnail, isPublished, publishedAt, ... }
model Certification { id, nameId, nameEn, issuedBy, issuedDate, expiryDate,
                      image, isActive, ... }
model Inquiry       { id, name, email, phone, subject, message,
                      status (UNREAD/READ/REPLIED/CLOSED), ... }
```

## GitHub Actions Pipeline

```
Trigger: push → main  |  PR → main
─────────────────────────────────────────────────────
[lint] → [typecheck] → [test] → [build]
                                    │
               ┌────────────────────┤
               │                    │
         [deploy-api]          Vercel auto-deploy
         Northflank build      (web + admin via
         trigger (hanya main)   GitHub Integration)
```

---

## Milestones

### M0 — Setup & Foundation

**Periode:** 2026-03-02 → 2026-03-16
**Deliverable:** Monorepo berjalan, CI dasar aktif, boilerplate FE+BE, skema DB terdefinisi, semua layanan cloud terhubung.
**Status:** 🔧 In Progress (code scaffold done, platform setup pending)

- [x] T0.1 Inisialisasi monorepo (Turborepo + pnpm workspaces) (owner: @KanekiCraynet) — estimate: 0.5d — deps: [] ✅ `4c28f75`
- [x] T0.2 Setup `apps/web` (Next.js 15 + TailwindCSS + Shadcn/UI + next-intl + Hero page) (owner: @KanekiCraynet) — estimate: 1d — deps: [T0.1] ✅ `4c28f75`
- [x] T0.3 Setup `apps/admin` (Next.js 15 + TailwindCSS + Shadcn/UI + Login page scaffold) (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T0.1] ✅ `4c28f75`
- [x] T0.4 Setup `apps/api` (NestJS + Fastify adapter + Auth module fully implemented) (owner: @KanekiCraynet) — estimate: 1d — deps: [T0.1] ✅ `4c28f75`
- [x] T0.5 Desain Prisma schema (User, Product, Article, Certification, Inquiry) + seed file (owner: @KanekiCraynet) — estimate: 1d — deps: [T0.4] ✅ `4c28f75`
- [x] T0.6 Setup `packages/` (ui, types, config) (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T0.1] ✅ `4c28f75`
- [x] T0.7 Konfigurasi ESLint, Prettier, TypeScript paths (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T0.2, T0.3, T0.4] ✅ `68c96da` `c36e3ef`
- [x] T0.8 GitHub Actions CI (lint, typecheck, test, build) + deploy-api workflow (owner: @KanekiCraynet) — estimate: 1d — deps: [T0.7] ✅ `bd37749`
- [ ] T0.9 Setup 2 proyek Vercel (web + admin) — deploy pertama berhasil (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T0.2, T0.3] ⏳ Vercel project created, first deploy pending ESLint fix pushed `c36e3ef`
- [ ] T0.10 Setup Northflank (API service) + Neon (PostgreSQL free tier) (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T0.4] ⏳ Dockerfile + deploy workflow created, Northflank platform setup pending
- [ ] T0.11 Setup Cloudinary account + konfigurasi di `apps/api` (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T0.4] ⏳ Manual — belum dimulai
- [x] T0.12 Konfigurasi env vars semua apps (.env.example) (owner: @KanekiCraynet) — estimate: 0.25d — deps: [T0.9, T0.10, T0.11] ✅ `bd37749`

---

### M1 — Backend Core API

**Periode:** 2026-03-17 → 2026-04-13
**Deliverable:** Semua endpoint REST tersedia, autentikasi berfungsi, email notifikasi aktif, Swagger terdokumentasi.
**Status:** ⏳ Belum dimulai (beberapa task sudah partially done di M0)

- [x] T1.1 Auth module: login, refresh token, logout (JWT) (owner: @KanekiCraynet) — estimate: 2d — deps: [T0.5] ✅ Sudah diimplementasi penuh di `4c28f75` (controller, service, JWT strategy, DTOs)
- [x] T1.2 JWT Guard + Roles decorator (@Admin, @SuperAdmin) (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T1.1] ✅ `4c28f75` `68c96da` (jwt-auth.guard + roles.decorator with local UserRole type)
- [ ] T1.3 Products module: CRUD + Prisma (owner: @KanekiCraynet) — estimate: 1.5d — deps: [T1.2] ⏳ Module stub exists
- [ ] T1.4 Articles module: CRUD + Prisma (owner: @KanekiCraynet) — estimate: 1.5d — deps: [T1.2] ⏳ Module stub exists
- [ ] T1.5 Certifications module: CRUD + Prisma (owner: @KanekiCraynet) — estimate: 1d — deps: [T1.2] ⏳ Module stub exists
- [ ] T1.6 Inquiries module: create (public), list + update status (admin) (owner: @KanekiCraynet) — estimate: 1d — deps: [T1.2] ⏳ Module stub exists
- [ ] T1.7 Email service (Resend): notifikasi inquiry masuk ke admin (owner: @KanekiCraynet) — estimate: 1d — deps: [T1.6] ⏳ Module stub exists
- [ ] T1.8 Uploads module: integrasi Cloudinary (single & multi upload) (owner: @KanekiCraynet) — estimate: 1d — deps: [T0.11] ⏳ Module stub exists
- [x] T1.9 Health check endpoint + Swagger API docs (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T1.3, T1.4, T1.5, T1.6] ✅ Health check done `bd37749`, Swagger configured in main.ts
- [ ] T1.10 Seed data (produk, artikel, sertifikasi contoh) (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T1.3, T1.4, T1.5] ⏳ seed.ts file exists, needs update after CRUD modules

---

### M2 — Frontend Public Website

**Periode:** 2026-03-24 → 2026-04-27 _(overlap M1)_
**Deliverable:** Semua halaman publik selesai dengan i18n ID+EN, animasi, dan form kontak berfungsi.

- [ ] T2.1 Setup next-intl: routing ID + EN, file terjemahan (owner: @KanekiCraynet) — estimate: 1d — deps: [T0.2]
- [ ] T2.2 Komponen Navbar + Footer (bilingual, responsive) (owner: @KanekiCraynet) — estimate: 1d — deps: [T2.1]
- [ ] T2.3 Landing/Hero page (Framer Motion, CTA) (owner: @KanekiCraynet) — estimate: 2d — deps: [T2.2]
- [ ] T2.4 About Us page (sejarah, visi-misi, struktur tim) (owner: @KanekiCraynet) — estimate: 1d — deps: [T2.2]
- [ ] T2.5 Products catalog page (grid, filter kategori) (owner: @KanekiCraynet) — estimate: 1.5d — deps: [T2.2]
- [ ] T2.6 Product detail page + tombol link Tokopedia & Shopee (owner: @KanekiCraynet) — estimate: 1d — deps: [T2.5]
- [ ] T2.7 Blog listing page (kartu artikel, pagination) (owner: @KanekiCraynet) — estimate: 1d — deps: [T2.2]
- [ ] T2.8 Blog article detail page (render rich text) (owner: @KanekiCraynet) — estimate: 1d — deps: [T2.7]
- [ ] T2.9 Certifications page (grid sertifikasi + penghargaan) (owner: @KanekiCraynet) — estimate: 1d — deps: [T2.2]
- [ ] T2.10 Contact page: form inquiry + Google Maps embed (owner: @KanekiCraynet) — estimate: 1.5d — deps: [T2.2]
- [ ] T2.11 SEO: metadata dinamis, OG tags, sitemap.xml, robots.txt (owner: @KanekiCraynet) — estimate: 1d — deps: [T2.3, T2.4, T2.5, T2.7, T2.9, T2.10]
- [ ] T2.12 Framer Motion: animasi masuk halaman & page transitions (owner: @KanekiCraynet) — estimate: 1d — deps: [T2.3, T2.4, T2.5]

---

### M3 — Admin Panel

**Periode:** 2026-04-14 → 2026-05-18
**Deliverable:** Admin panel lengkap di `admin.domain.com`, semua konten bisa dikelola via UI.

- [ ] T3.1 Halaman login admin + JWT auth flow (access + refresh) (owner: @KanekiCraynet) — estimate: 1.5d — deps: [T1.1, T0.3]
- [ ] T3.2 Dashboard layout: sidebar navigasi, header, breadcrumb (owner: @KanekiCraynet) — estimate: 1d — deps: [T3.1]
- [ ] T3.3 Dashboard overview: ringkasan statistik (jumlah produk, artikel, inquiry) (owner: @KanekiCraynet) — estimate: 1d — deps: [T3.2]
- [ ] T3.4 Manajemen Produk: list, create, edit, delete + upload gambar (owner: @KanekiCraynet) — estimate: 2d — deps: [T3.2, T1.3, T1.8]
- [ ] T3.5 Manajemen Artikel: list, create, edit (Tiptap), delete (owner: @KanekiCraynet) — estimate: 2d — deps: [T3.2, T1.4]
- [ ] T3.6 Manajemen Sertifikasi: list, create, edit, delete (owner: @KanekiCraynet) — estimate: 1.5d — deps: [T3.2, T1.5]
- [ ] T3.7 Manajemen Inquiry: list, baca detail, ubah status (owner: @KanekiCraynet) — estimate: 1.5d — deps: [T3.2, T1.6]
- [ ] T3.8 Komponen upload gambar reusable (Cloudinary) (owner: @KanekiCraynet) — estimate: 1d — deps: [T1.8]
- [ ] T3.9 Responsive & UX polish keseluruhan admin panel (owner: @KanekiCraynet) — estimate: 1d — deps: [T3.3, T3.4, T3.5, T3.6, T3.7]

---

### M4 — Integrasi & Polish

**Periode:** 2026-05-19 → 2026-06-08
**Deliverable:** FE terhubung ke API real, performa & aksesibilitas optimal, sekuriti API terjaga.

- [ ] T4.1 Integrasi semua halaman FE (web) ke API via TanStack Query (owner: @KanekiCraynet) — estimate: 2d — deps: [T2.12, T1.3, T1.4, T1.5, T1.6]
- [ ] T4.2 Error handling & loading states di seluruh FE (owner: @KanekiCraynet) — estimate: 1d — deps: [T4.1]
- [ ] T4.3 Finalisasi semua teks terjemahan ID + EN (owner: @KanekiCraynet) — estimate: 1.5d — deps: [T4.1]
- [ ] T4.4 Optimasi performa: Next.js Image, lazy load, code splitting (owner: @KanekiCraynet) — estimate: 1d — deps: [T4.1]
- [ ] T4.5 Accessibility audit: aria-label, keyboard nav, contrast ratio (owner: @KanekiCraynet) — estimate: 1d — deps: [T4.2]
- [ ] T4.6 Testing cross-browser (Chrome, Firefox, Safari) + mobile (owner: @KanekiCraynet) — estimate: 1d — deps: [T4.4]
- [ ] T4.7 Security API: CORS strict, rate limiting, Helmet headers (owner: @KanekiCraynet) — estimate: 1d — deps: [T1.9]

---

### M5 — Deployment & Launch

**Periode:** 2026-06-09 → 2026-06-29
**Deliverable:** Website live di production dengan domain real, CI/CD penuh aktif, monitoring berjalan.

- [ ] T5.1 Konfigurasi domain production + SSL (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T4.6]
- [ ] T5.2 Konfigurasi `admin.domain.com` di Vercel (custom domain proyek admin) (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T5.1]
- [ ] T5.3 GitHub Actions CD: auto-deploy API ke Northflank on push → main (owner: @KanekiCraynet) — estimate: 1d — deps: [T0.8, T0.10]
- [ ] T5.4 Konfigurasi env vars production (Vercel + Northflank) (owner: @KanekiCraynet) — estimate: 0.25d — deps: [T5.1, T5.2, T5.3]
- [ ] T5.5 Jalankan Prisma migration ke production DB (owner: @KanekiCraynet) — estimate: 0.25d — deps: [T5.4]
- [ ] T5.6 Smoke testing production (semua halaman + form) (owner: @KanekiCraynet) — estimate: 1d — deps: [T5.5]
- [ ] T5.7 Lighthouse audit: target skor ≥ 90 (Performance, SEO, A11y) (owner: @KanekiCraynet) — estimate: 1d — deps: [T5.6]
- [ ] T5.8 Setup Sentry (error monitoring FE + BE) (owner: @KanekiCraynet) — estimate: 1d — deps: [T5.6]

---

### M6 — Stabilisasi

**Periode:** 2026-06-30 → 2026-07-27
**Deliverable:** Website stabil, konten nyata terpopulasi, analytics & monitoring aktif.

- [ ] T6.1 Bug fixing berdasarkan temuan post-launch (owner: @KanekiCraynet) — estimate: 2d — deps: [T5.6]
- [ ] T6.2 Populasi konten nyata (produk, artikel, sertifikasi PT LJB) (owner: @KanekiCraynet) — estimate: 2d — deps: [T3.9]
- [ ] T6.3 Google Analytics 4 integration (owner: @KanekiCraynet) — estimate: 0.5d — deps: [T5.6]
- [ ] T6.4 Setup UptimeRobot (monitoring ketersediaan layanan) (owner: @KanekiCraynet) — estimate: 0.25d — deps: [T5.8]
- [ ] T6.5 Dokumentasi: README.md + deployment guide (owner: @KanekiCraynet) — estimate: 1d — deps: [T6.1]

---

## Timeline Ringkasan

| Milestone          | Mulai      | Selesai    | Durasi   |
| ------------------ | ---------- | ---------- | -------- |
| M0 Setup           | 2026-03-02 | 2026-03-16 | 2 minggu |
| M1 Backend         | 2026-03-17 | 2026-04-13 | 4 minggu |
| M2 Frontend Public | 2026-03-24 | 2026-04-27 | 5 minggu |
| M3 Admin Panel     | 2026-04-14 | 2026-05-18 | 5 minggu |
| M4 Integrasi       | 2026-05-19 | 2026-06-08 | 3 minggu |
| M5 Launch          | 2026-06-09 | 2026-06-29 | 3 minggu |
| M6 Stabilisasi     | 2026-06-30 | 2026-07-27 | 4 minggu |

**Estimasi selesai: 27 Juli 2026** (35 hari sebelum deadline 2026-09-01)

---

## Changes Log

| Tanggal    | Versi | Perubahan                                                                                                                                                                                                                      | Oleh              |
| ---------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
| 2026-03-02 | 1.0.0 | Initial plan creation — semua milestone & task                                                                                                                                                                                 | claude-plan-agent |
| 2026-03-02 | 1.1.0 | Update status M0 & M1: tandai task yg selesai (T0.1–T0.8, T0.12, T1.1, T1.2, T1.9), tambah commit refs, catat platform setup pending (T0.9–T0.11)                                                                              | claude-plan-agent |
| 2026-03-02 | 1.2.0 | Migrasi hosting API: Railway/Render → Northflank (Developer Sandbox). Buat Dockerfile multi-stage, rewrite deploy-api.yml untuk Northflank build trigger, hapus render.yaml & railway.toml, update semua referensi di PLANS.md | claude-plan-agent |

## Git Commits Reference

| Commit    | Pesan                                                              | Tanggal    |
| --------- | ------------------------------------------------------------------ | ---------- |
| `4c28f75` | chore: initial project scaffold (monorepo setup)                   | 2026-03-02 |
| `68c96da` | fix: resolve build errors across monorepo                          | 2026-03-02 |
| `bd37749` | feat: add deployment configs for Vercel, Railway, and health check | 2026-03-02 |
| `c36e3ef` | fix: resolve ESLint errors in apps/web for Vercel build            | 2026-03-02 |

## Known Issues / Discoveries

1. **tsconfig `extends`** — Harus pakai relative path (`../../packages/config/typescript/nextjs.json`), bukan package name
2. **Tailwind shared config** — Shared config `plugins: []`, tiap app tambah plugin sendiri via `presets`
3. **NestJS DTOs** — Perlu `"strictPropertyInitialization": false` di tsconfig NestJS
4. **Prisma client** — Harus di-generate manual sebelum type-check (`pnpm --filter @ljb/api exec prisma generate`)
5. **`@prisma/client` di decorator** — Gunakan local string literal type, bukan import dari `@prisma/client`
6. **Root ownership** — Jangan pakai `sudo pnpm install`; fix dengan `sudo chown -R $USER:$USER`
7. **Turbo cache permission** — Perlu `chown` juga untuk `node_modules/.cache` dan `.turbo`
8. **ESLint config resolution** — Gunakan `require.resolve('@ljb/config/eslint/next')` di `.eslintrc.js`
9. **Vercel monorepo** — Set Root Directory berbeda per project (`apps/web` vs `apps/admin`)
10. **Northflank Developer Sandbox** — Free tier (0.1 vCPU, 256MB RAM), always-on (no sleeping), requires debit/credit card for verification. Deploy via GitHub Actions curl POST ke Northflank build API.
