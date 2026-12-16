# Prisma Migrations — GarapWeb3

Repo ini sudah berisi **baseline migration** di `prisma/migrations/20261216000000_init` (dibuat
offline dari schema dan diuji apply ke database kosong). Untuk DB production yang sudah berisi
data, baseline harus ditandai sebagai *applied* (bukan dijalankan ulang).

> **Jangan** menjalankan `prisma migrate dev` terhadap database production — perintah itu bisa
> meminta reset. Production memakai `prisma migrate deploy`.
> **Backup dulu** sebelum migrasi: lihat `docs/BACKUP_RESTORE.md`.

## 1. Baseline migration (sudah disediakan)

Baseline sudah ada di repo. Jika perlu membuat ulang dari schema saat ini (tanpa menyentuh DB):

```powershell
New-Item -ItemType Directory -Force prisma\migrations\20261216000000_init | Out-Null

npx prisma migrate diff `
  --from-empty `
  --to-schema-datamodel prisma/schema.prisma `
  --script `
  --output prisma\migrations\20261216000000_init\migration.sql

Set-Content prisma\migrations\migration_lock.toml 'provider = "postgresql"' -Encoding ASCII
```

- Periksa `migration.sql` (CREATE TABLE/enum/index).
- Folder `prisma/migrations/` + `migration_lock.toml` sudah di-commit.
- Untuk DB existing: **lanjut ke langkah 2** (`migrate resolve`), jangan `migrate deploy` dulu.

## 2. Baseline database yang SUDAH ada (Neon production)

Karena tabel sudah dibuat lewat `db push`, tandai baseline sebagai **sudah diterapkan**
tanpa menjalankan ulang CREATE TABLE:

```powershell
cd C:\Roy\GarapWeb3
npx prisma migrate resolve --applied 20261216000000_init
```

Lalu cek status:

```powershell
npx prisma migrate status
```

Harusnya tidak ada migrasi pending. Jika `resolve` gagal, jangan lanjut — periksa nama
migration folder dan koneksi `DIRECT_URL`.

## 3. Deploy migrasi (production / staging)

```powershell
npx prisma migrate deploy
```

- `migrate deploy` memakai `DIRECT_URL` (lihat `prisma/schema.prisma`).
- Jalankan setelah backup dan review SQL.
- Jangan gunakan `migrate dev` di production.

## 4. Alur perubahan schema berikutnya

1. Buat backup (`docs/BACKUP_RESTORE.md`).
2. Di DB development/staging: `npx prisma migrate dev --name perubahan_singkat`.
3. Review file SQL yang dihasilkan; commit.
4. Deploy: `npx prisma migrate deploy`.
5. Verifikasi `npm run db:check` + smoke test halaman publik/admin.

## 5. Untuk database baru (fresh/staging)

```powershell
npx prisma migrate deploy
npm run db:seed   # opsional, hanya data contoh
```

## 6. Catatan

- `db push` masih boleh untuk eksperimen lokal, tapi **jangan** dicampur dengan migrasi
  di DB yang sama tanpa baseline.
- Simpan riwayat migrasi di git; jangan edit migration yang sudah diterapkan di production.
- Jika terjadi drift: `npx prisma migrate status`, bandingkan schema, dan selesaikan dengan
  migration baru (bukan reset).
