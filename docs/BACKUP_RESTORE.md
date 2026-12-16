# Backup & Restore — GarapWeb3 (Neon)

Tujuan: memastikan data project/berita/admin bisa dipulihkan sebelum perubahan schema,
migrasi, atau insiden.

> Jangan pernah commit file backup. Folder `backups/` dan `*.dump` sudah masuk `.gitignore`.
> Backup berisi data; simpan di lokasi terenkripsi dengan akses terbatas.
>
> **Cara cepat:** `npm run qa` otomatis membuat backup ke `backups/` sebelum smoke test.

## 1. Neon PITR / Branch (utama)

Neon menyediakan Point-in-Time Restore dan branching. Ini cara tercepat untuk recovery.

1. Buka dashboard Neon → project → **Branches** / **Restore**.
2. Buat branch baru dari titik waktu (timestamp) sebelum insiden.
3. Ambil **direct connection string** branch tersebut.
4. Arahkan `DATABASE_URL` (pooled) + `DIRECT_URL` (direct) ke branch baru untuk verifikasi.
5. Jalankan `npm run db:check`.
6. Setelah yakin, jadikan branch baru sebagai primary / pindahkan koneksi produksi.

Catat waktu insiden dan timestamp restore di log internal.

## 2. Backup logis (`pg_dump`)

Gunakan saat butuh snapshot mandiri (sebelum migrasi besar / audit).

PowerShell (dari `C:\Roy\GarapWeb3`):

```powershell
# Baca DIRECT_URL dari .env tanpa menampilkannya
$directUrl = ((Get-Content .env | Where-Object { $_ -match '^DIRECT_URL=' }) -replace '^DIRECT_URL=','' -replace '"','').Trim()

New-Item -ItemType Directory -Force backups | Out-Null
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
& 'C:\Program Files\PostgreSQL\18\bin\pg_dump.exe' $directUrl -Fc -f "backups\garapweb3-$stamp.dump"
```

- Jika `pg_dump` ada di PATH, cukup `pg_dump ...`.
- Format `-Fc` (custom) memungkinkan restore selektif.
- Verifikasi file ada dan ukurannya wajar.

## 3. Restore logis ke DB/branch baru

**Jangan restore langsung ke production tanpa backup terbaru.**

```powershell
$restoreUrl = Read-Host "Direct URL DB tujuan (branch baru)"
& 'C:\Program Files\PostgreSQL\18\bin\pg_restore.exe' --clean --if-exists --no-owner --dbname $restoreUrl "backups\garapweb3-YYYYMMDD-HHmmss.dump"
```

Lalu verifikasi:

```powershell
# Set sementara env ke DB hasil restore (jangan print URL)
$env:DATABASE_URL = $restoreUrl
npm run db:check
Remove-Item Env:DATABASE_URL
```

Cek jumlah project/step/news dan buka beberapa halaman publik di staging/branch.

## 4. Backup lokal (Postgres cluster 5433)

```powershell
& 'C:\Program Files\PostgreSQL\18\bin\pg_dump.exe' -h localhost -p 5433 -U postgres -d fakultas_crypto -Fc -f "backups\local-fakultas_crypto-$(Get-Date -Format yyyyMMdd-HHmmss).dump"
```

> Nama database lokal masih `fakultas_crypto`. Nama internal ini sengaja tidak diubah saat rebrand.

## 5. Jadwal & retensi (rekomendasi)

- Sebelum setiap `db push`/migrasi/schema change: backup wajib.
- Rutin: harian atau minimal mingguan (Neon PITR + snapshot logis).
- Retensi: 7–30 hari untuk snapshot harian; simpan 1 snapshot bulanan.
- Uji restore minimal 1× per bulan (restore drill).

## 6. Checklist restore drill

- [ ] Backup tersedia dan bisa dibaca.
- [ ] Restore ke branch/DB baru selesai tanpa error.
- [ ] `npm run db:check` lolos.
- [ ] Halaman publik utama tampil dari DB hasil restore.
- [ ] Admin bisa login dan data terlihat.
- [ ] Catat durasi restore dan kendala.
