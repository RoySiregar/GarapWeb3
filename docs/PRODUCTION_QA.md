# Production QA — GarapWeb3

Checklist ini dipakai sebelum situs dipromosikan / dianggap production-ready.
Centang setiap item; jika ada yang gagal, catat di bagian Sign-off.

> **Cara cepat:** jalankan `npm run qa` (backup Neon + cek DB + lint/build + smoke HTTP).
> Ulangi tanpa build: `npm run qa:fast`. Untuk Postgres lokal: `npm run qa:local` / `npm run qa:local-fast`.
> QA otomatis bersifat read-only; CRUD admin tetap diuji manual di bagian 2.

## 0. Rebrand & environment

- [ ] `npm run db:rebrand` sudah dijalankan di Neon dari jaringan sendiri.
- [ ] `npm run db:check-brand` → tidak ada brand lama di database.
- [ ] Env Vercel/hosting terisi:
  - `DATABASE_URL` (pooled + `pgbouncer=true`)
  - `DIRECT_URL` (direct)
  - `AUTH_SECRET`, `ADMIN_PASSWORD`
  - `NEXT_PUBLIC_SITE_URL` = domain live (HTTPS)
  - `NEXT_PUBLIC_TELEGRAM_CHANNEL`, `NEXT_PUBLIC_YOUTUBE`, `NEXT_PUBLIC_X`, `NEXT_PUBLIC_DISCORD`, `NEXT_PUBLIC_CONTACT_EMAIL`
- [ ] Domain/HTTPS benar; tidak ada mixed content.
- [ ] Repo bersih: `.env`, `.env.*`, `backups/`, `*.dump` tidak ter-commit.
- [ ] Path kerja: `C:\Roy\GarapWeb3`.

## 1. Public smoke test

- [ ] `/` tampil, filter/tab berjalan, kartu project muncul.
- [ ] `/berita` dan `/berita/[slug]` tampil.
- [ ] `/garapan/[slug]` tampil; checklist interaktif berfungsi.
- [ ] `/terms`, `/privacy`, `/contact`, `/keamanan` → 200.
- [ ] `/sitemap.xml` memuat URL project, berita, dan halaman legal.
- [ ] `/robots.txt` memuat `Sitemap:` dan `Disallow: /admin`.
- [ ] `/api/health` → `200 {"status":"ok","db":"up",...}`.
- [ ] Footer: brand **GarapWeb3**, donasi + tombol salin, legal, copyright.
- [ ] Floating social bar tampil di semua halaman publik.
- [ ] Floating social bar **hilang** di `/admin*`.
- [ ] Link Telegram/YouTube/X/Discord mengarah ke URL benar.

## 2. Admin E2E

- [ ] Login `/admin/login` berhasil; cookie `garapweb3_admin` HttpOnly/Secure/SameSite.
- [ ] 6× password salah → muncul pesan rate limit.
- [ ] Create project: nama/slug, upload logo, kategori, networks, reward, status.
- [ ] Deskripsi Markdown → cek tab **Preview**.
- [ ] Tambah 3 steps → **Naik/Turun** → urutan tersimpan.
- [ ] Publish → cek `/garapan/[slug]`: logo, Markdown, urutan steps, link.
- [ ] Edit project → ubah status/publish → perubahan terlihat di publik.
- [ ] Create news: upload cover, Markdown konten, publish → cek `/berita/[slug]`.
- [ ] Delete project/news (data uji) → hilang dari publik.
- [ ] Cache: setelah Save, perubahan tampil (≤5 menit jika cache lama).

## 3. SEO & sharing

- [ ] Title/description/canonical sesuai tiap halaman.
- [ ] OG image: Facebook Sharing Debugger, Twitter Card Validator, LinkedIn Post Inspector.
- [ ] JSON-LD: Google Rich Results Test (`NewsArticle`, `WebPage`/`BreadcrumbList`).
- [ ] Submit `sitemap.xml` di Google Search Console.
- [ ] `NEXT_PUBLIC_SITE_URL` bukan `localhost`.
- [ ] Tidak ada halaman admin terindeks.

## 4. Security

- [ ] HTTPS aktif; cookie `Secure` terkirim.
- [ ] `/admin*` mengirim `X-Robots-Tag: noindex`.
- [ ] Security headers: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS.
- [ ] Rate limit login bekerja.
- [ ] `AUTH_SECRET` & `ADMIN_PASSWORD` kuat, hanya di env.
- [ ] Tidak ada seed phrase/private key di repo/log.

## 5. Performance

- [ ] Lighthouse mobile & desktop: Performance/SEO/Best Practices ≥ 90 (target).
- [ ] `/api/health` latency wajar (< 1s dari jaringan sendiri).
- [ ] Perubahan admin menginvalidasi cache (project/news).
- [ ] Logo/cover tidak berukuran berlebihan (data URL sudah di-resize).
- [ ] Sitemap/OG tidak memicu query DB berulang tanpa cache.

## 6. Data & recovery

- [ ] `npm run db:check` sesuai jumlah data nyata.
- [ ] Neon PITR/branching aktif.
- [ ] Backup logis (`pg_dump`) berhasil dibuat.
- [ ] **Restore drill** ke branch/DB baru berhasil dan `db:check` lolos.
- [ ] Sebelum perubahan schema: backup + ikuti `docs/PRISMA_MIGRATIONS.md`.
- [ ] `docs/BACKUP_RESTORE.md` sudah dibaca PIC.

## 7. Sign-off

- Tanggal:
- Oleh:
- Catatan / risiko tersisa:
