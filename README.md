# GarapWeb3 — Direktori Airdrop & Garapan

Direktori kurasi **airdrop / testnet / Web3 games** untuk crypto hunter Indonesia — lengkap dengan panduan langkah demi langkah, estimasi reward, status biaya, jaringan, dan berita.

> **Status**
> - ✅ **Fase 1 — Situs publik**: katalog + filter + pencarian, halaman detail (checklist interaktif), berita, ticker harga.
> - ✅ **Fase 2 — Admin CMS**: login password + signed cookie, CRUD project/steps & berita, status/publish.

## Fitur (Fase 1)

- **Home grid**: kartu project dengan tab **Hot / Latest / Retro‑Testnet / Web3 Games / Ended** + pencarian.
- **Kartu ringkas**: logo, nama, status, tipe reward (Confirmed / Potential / Estimated), biaya (Free / Gas Only / Paid), jaringan, tingkat kesulitan.
- **Halaman detail**: deskripsi & potensi, **backer/investor**, **checklist interaktif** (progress tersimpan di browser), link resmi & referral.
- **Berita**: daftar + halaman artikel.
- **Ticker harga**: CoinGecko public API (client-side, refresh 60s, graceful saat gagal).
- **Disclaimer** anti‑scam / DYOR.

## Tech Stack

| Layer | Pilihan |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack) |
| Bahasa | **TypeScript** |
| Styling | **Tailwind CSS v4** |
| DB / ORM | **PostgreSQL + Prisma** |
| Harga | CoinGecko public API (server/client cache) |

## Struktur

```
GarapWeb3/
├─ prisma/
│  ├─ schema.prisma        # Project, Step, NewsArticle (+ enums)
│  ├─ seed.mjs             # contoh data (ganti via CMS)
│  └─ check.mjs            # cek koneksi + jumlah data
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx, page.tsx, globals.css
│  │  ├─ robots.ts, sitemap.ts, opengraph-image.tsx
│  │  ├─ admin/            # login + dashboard CRUD (Fase 2)
│  │  ├─ garapan/[slug]/page.tsx      # detail + checklist
│  │  └─ berita/ (page.tsx, [slug]/page.tsx)
│  ├─ components/          # Nav, ProjectCard, CategoryTabs, Checklist, PriceTicker, Disclaimer, admin/*
│  └─ lib/                 # prisma.ts, format.ts, auth.ts, slug.ts
├─ next.config.ts, tsconfig.json, eslint.config.mjs
├─ .env.example
└─ README.md
```

## Dokumentasi

- [Production QA checklist](docs/PRODUCTION_QA.md)
- [Backup & Restore](docs/BACKUP_RESTORE.md)
- [Prisma Migrations](docs/PRISMA_MIGRATIONS.md)
- CI: `.github/workflows/ci.yml`

## Setup (Neon)

> **Catatan jaringan:** jaringan kantor **memblokir** Neon (`*.neon.tech:5432` → timeout).
> Jalankan `db push` / seed / `dev` di **jaringan Anda sendiri**.

### 1) Database (Neon)
Di [neon.tech](https://neon.tech) buat project, lalu ambil **dua** connection string:
- **Pooled** (host `...-pooler...`) → untuk aplikasi (`DATABASE_URL`); tambahkan `&pgbouncer=true`.
- **Direct** (host tanpa `-pooler`) → untuk migrasi/`db push` (`DIRECT_URL`).

### 2) Environment (`.env`)
```bash
cp .env.example .env
```
Isi:
```dotenv
DATABASE_URL="postgresql://...@ep-xxx-pooler.../neondb?sslmode=require&pgbouncer=true"
DIRECT_URL="postgresql://...@ep-xxx.../neondb?sslmode=require"
AUTH_SECRET="..."          # string acak panjang
ADMIN_PASSWORD="..."       # password admin kuat
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```
> `.env` ada di `.gitignore` — jangan commit kredensial.

### 3) Install & siapkan skema (di jaringan sendiri)
```bash
npm install                # postinstall: prisma generate
npm run db:generate       # opsional (hentikan dev server dulu jika EPERM)
npm run db:setup          # prisma db push (DIRECT_URL) + seed
npm run db:check          # cek koneksi + jumlah data
```

### 4) Jalankan
```bash
npm run dev               # http://localhost:3000
# akses dari perangkat lain di LAN:
npm run dev:lan           # http://<IP-LAN>:3300
```

## Scripts

| Script | Fungsi |
|---|---|
| `npm run dev` | dev server |
| `npm run dev:lan` / `start:lan` | akses dari LAN (port 3300) |
| `npm run build` / `start` | production |
| `npm run lint` | ESLint |
| `npm run db:generate` | Prisma Client |
| `npm run db:push` | sinkron schema → DB via `DIRECT_URL` |
| `npm run db:setup` | `db push` + seed (sekali) |
| `npm run db:check` | cek koneksi + jumlah data |
| `npm run db:migrate` | migration (produksi) |
| `npm run db:seed` | seed contoh data |
| `npm run db:rebrand` | ganti teks brand lama di DB → GarapWeb3 |
| `npm run db:check-brand` | cek sisa brand lama di DB |
| `npm run db:migrate:deploy` | apply migrasi (production/staging) |
| `npm run db:migrate:status` | cek status migrasi |
| `npm run qa` | backup Neon + cek DB + lint/build + smoke HTTP |
| `npm run qa:fast` | QA cepat tanpa build (backup + smoke) |
| `npm run qa:local` | QA cepat memakai Postgres lokal 5433 |
| `npm run qa:local-fast` | QA lokal tanpa build |
| `npm run db:studio` | Prisma Studio |

> Halaman yang memakai DB ditandai `dynamic = 'force-dynamic'`, jadi `next build` **tidak** butuh koneksi DB.

> **Rebrand:** `npm run db:rebrand` mengganti teks “Fakultas Crypto” pada project/berita yang sudah ada. Jalankan di jaringan Neon. Nama database, domain, dan handle sosial tidak diubah otomatis.

## Admin CMS (Fase 2)

- URL login: **`/admin/login`** · dashboard: **`/admin`**
- Autentikasi: password dari `ADMIN_PASSWORD` → **signed httpOnly cookie** (HMAC, `AUTH_SECRET`). Tanpa dependency tambahan.
- **CRUD Project** + **CRUD News**, ubah **status / publish**.
- **Steps bisa di-reorder** (naik/turun, tambah/hapus) tanpa format baris manual.
- **Upload logo/cover** (resize otomatis di browser → data URL, tanpa storage eksternal) atau tempel URL.
- **Editor Markdown + preview** untuk deskripsi project & konten berita.
- Semua route `/admin/*` dilindungi (redirect ke login bila belum masuk).
- Set `AUTH_SECRET` (string acak panjang) & `ADMIN_PASSWORD` (kuat) di `.env`.

## Keamanan (produksi)

- **Rate limit login**: 5 percobaan/menit per IP (`x-forwarded-for` / `x-real-ip` / `cf-connecting-ip`).
  In-memory per instance — untuk multi-replica/serverless skala besar, ganti dengan Redis (Upstash).
- **`noindex /admin`**: metadata `robots` + header `X-Robots-Tag` + `robots.txt` disallow.
- **Security headers**: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`.
- Wajib **HTTPS** (cookie `Secure`), `ADMIN_PASSWORD` kuat, `AUTH_SECRET` rahasia (jangan commit `.env`).

## SEO & Sharing

- **Metadata per halaman**: title/description, canonical, Open Graph, Twitter card (`summary_large_image`).
- **OG image dinamis** (`next/og`): `/opengraph-image`, `/garapan/[slug]/opengraph-image`, `/berita/[slug]/opengraph-image` (fallback generik bila DB tidak tersedia).
- **`sitemap.xml`** dinamis dari DB (fallback statis bila DB down); **`robots.txt`** menunjuk sitemap.
- **JSON-LD**: `NewsArticle` (berita) dan `WebPage` + `BreadcrumbList` (garapan).
- Set `NEXT_PUBLIC_SITE_URL` ke domain live — dipakai untuk `metadataBase`, canonical, OG URL, dan sitemap.

## Performance & Health

- Query DB publik di-cache (`unstable_cache`) dengan tag `projects` / `news` (60–300 detik).
- Admin save/delete memanggil `revalidateTag` → data publik langsung segar tanpa restart.
- Pencarian `?q=` sengaja bypass cache agar hasil selalu fresh.
- **Health check**: `GET /api/health` → `{ status, db, latencyMs, timestamp }` (200/503, `Cache-Control: no-store`).

## Footer, Legal & Donasi

- Footer: **Tentang + peringatan keamanan**, **donasi** (EVM/SOL/BTC + tombol salin), **komunitas**, **legal**, **copyright**.
- **Floating social bar** global: rail kanan di desktop, bar bawah di mobile; disembunyikan di `/admin*`.
- Halaman: `/keamanan`, `/terms`, `/privacy`, `/contact` (Get Listed / Contact Us).
- Isi env komunitas/kontak (opsional; link disembunyikan bila kosong):
  `NEXT_PUBLIC_TELEGRAM_CHANNEL`, `NEXT_PUBLIC_TELEGRAM_GROUP`, `NEXT_PUBLIC_YOUTUBE`, `NEXT_PUBLIC_X`, `NEXT_PUBLIC_DISCORD`, `NEXT_PUBLIC_CONTACT_EMAIL`.
- Catatan: halaman legal adalah **template** — perlu review penasihat hukum sebelum dipublikasikan.

## Deploy (Vercel + Neon)

1. Import repo ke Vercel.
2. Set env: `DATABASE_URL` (pooled + `pgbouncer=true`), `DIRECT_URL` (direct), `AUTH_SECRET`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL`.
3. Sekali: `npx prisma db push` (memakai `DIRECT_URL`) atau `npx prisma migrate deploy`; seed opsional (`npm run db:seed`).
4. Deploy.

## Roadmap

- Upload logo via **file storage** (saat ini cukup URL).
- Sitemap/OG images, analytics, pencarian lanjutan.
- Audit log / role tambahan.

## Disclaimer

Materi di GarapWeb3 **edukatif**, **bukan nasihat keuangan**. Airdrop berisiko scam/kerugian.
Selalu verifikasi link resmi, jangan bagikan seed phrase, dan gunakan wallet terpisah untuk garapan.
Data `seed` bersifat **contoh** — ganti dengan kurasi Anda sendiri.
