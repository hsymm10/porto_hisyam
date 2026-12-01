# AUDIT ASET CLOUDINARY & MAPPING ASET LOKAL (`porto_hisyam`)

**Proyek:** `/var/www/html/porto_hisyam` (`https://hisyamsayyid.my.id/`)  
**Cloud Name:** `np4d7j80`  
**Tanggal Audit:** 1 Desember 2026  
**Status:** 🟢 **AUDIT SELESAI (40/40 ASET PORTOFOLIO UTAMA MATCHED 100%)**

---

## A. Ringkasan Hasil Audit

- **Total aset lokal yang diaudit (4 kategori portofolio + aset inti/statis non-`apps`):** **59 file** (40 file `.webp` target portofolio + 19 file ikon PWA/favicon/OG/SVG/backup).
- **Total aset Cloudinary yang berhasil diperiksa (pada 4 folder target):** **40 aset** (`14` di `portfolio/projects`, `5` di `portfolio/sertifikat`, `20` di `portfolio/foto kegiatan`, `1` di `portfolio/gambar profile`).
- **Total `MATCHED`:** **40** (100% dari 40 aset portofolio utama cocok berdasarkan nama file, folder, dimensi piksel, dan ukuran byte persis).
- **Total `NOT_UPLOADED` (di luar 4 kategori, memang tetap lokal/tidak dipakai):** **13** (ikon PWA, favicon, `og-image.png`, `lanyard-*.svg`, `pointer.cur`, dll.).
- **Total `DUPLICATE` (salinan/backup lokal tidak terpakai):** **6** (`static/logo_hisyam.webp`, `static/logo_hisyam.png`, `static/og-image.png`, `static/og-image.jpg`, `static/images/og-image.jpg`, `static/favicon-32.png`/`64.png` — catatan: 0 duplikat di sisi Cloudinary).
- **Total `NEEDS_REVIEW`:** **0** (kecuali 1 catatan kecil: `H2SN Photobooth.webp` sudah `MATCHED` di `portfolio/projects`, namun saat ini belum direferensikan di kode `+page.svelte`).

---

## B. Tabel Mapping (40 Aset Portofolio Utama — Actual Cloudinary Metadata)

| No | Kategori | File Lokal | Cloudinary Public ID | Secure URL | Status |
|---:|---|---|---|---|---|
| 1 | `portfolio/gambar profile` | `src/lib/assets/logo_hisyam.webp` (384×201, 24.3 KB) | `logo_hisyam` | https://res.cloudinary.com/np4d7j80/image/upload/v1796107638/logo_hisyam.webp | **MATCHED** |
| 2 | `portfolio/projects` | `src/lib/assets/tampilan_web/ Website Company Profile GSC.webp` (1280×640, 54.7 KB) | `Website_Company_Profile_GSC` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111371/Website_Company_Profile_GSC.webp | **MATCHED** |
| 3 | `portfolio/projects` | `src/lib/assets/tampilan_web/E-Presensi Sekolah.webp` (1280×640, 34.1 KB) | `E-Presensi_Sekolah` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111324/E-Presensi_Sekolah.webp | **MATCHED** |
| 4 | `portfolio/projects` | `src/lib/assets/tampilan_web/H2SN Photobooth.webp` (1280×640, 25.0 KB) | `H2SN_Photobooth` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111353/H2SN_Photobooth.webp | **MATCHED** |
| 5 | `portfolio/projects` | `src/lib/assets/tampilan_web/Kasir_costom.webp` (1280×640, 34.4 KB) | `Kasir_costom` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111359/Kasir_costom.webp | **MATCHED** |
| 6 | `portfolio/projects` | `src/lib/assets/tampilan_web/Platform Game Berbasis Web.webp` (1280×640, 34.2 KB) | `Platform_Game_Berbasis_Web` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111364/Platform_Game_Berbasis_Web.webp | **MATCHED** |
| 7 | `portfolio/projects` | `src/lib/assets/tampilan_web/Putra Sunda Jaya.webp` (1280×640, 58.1 KB) | `Putra_Sunda_Jaya` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111365/Putra_Sunda_Jaya.webp | **MATCHED** |
| 8 | `portfolio/projects` | `src/lib/assets/tampilan_web/Shortlink LinkKu.webp` (1280×640, 34.2 KB) | `Shortlink_LinkKu` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111367/Shortlink_LinkKu.webp | **MATCHED** |
| 9 | `portfolio/projects` | `src/lib/assets/tampilan_web/Undangan_organisasi.webp` (1280×640, 16.5 KB) | `Undangan_organisasi` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111368/Undangan_organisasi.webp | **MATCHED** |
| 10 | `portfolio/projects` | `src/lib/assets/tampilan_web/Website 93 Printing.webp` (1280×640, 35.3 KB) | `Website_93_Printing` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111370/Website_93_Printing.webp | **MATCHED** |
| 11 | `portfolio/projects` | `src/lib/assets/tampilan_web/Website Indah Bakery.webp` (1280×640, 60.2 KB) | `Website_Indah_Bakery` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111373/Website_Indah_Bakery.webp | **MATCHED** |
| 12 | `portfolio/projects` | `src/lib/assets/tampilan_web/Website Kedai Mie Mamaw.webp` (1280×640, 65.4 KB) | `Website_Kedai_Mie_Mamaw` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111374/Website_Kedai_Mie_Mamaw.webp | **MATCHED** |
| 13 | `portfolio/projects` | `src/lib/assets/tampilan_web/Website UIC Press Universitas Ibnu Chaldun.webp` (1280×640, 40.4 KB) | `Website_UIC_Press_Universitas_Ibnu_Chaldun` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111376/Website_UIC_Press_Universitas_Ibnu_Chaldun.webp | **MATCHED** |
| 14 | `portfolio/projects` | `src/lib/assets/tampilan_web/buku tamu.webp` (1280×640, 30.5 KB) | `buku_tamu` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111323/buku_tamu.webp | **MATCHED** |
| 15 | `portfolio/projects` | `src/lib/assets/tampilan_web/keuangan.webp` (1280×640, 24.7 KB) | `keuangan` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111361/keuangan.webp | **MATCHED** |
| 16 | `portfolio/sertifikat` | `src/lib/assets/sertifikat/sertif-1.webp` (1002×707, 56.3 KB) | `sertif-1` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111192/sertif-1.webp | **MATCHED** |
| 17 | `portfolio/sertifikat` | `src/lib/assets/sertifikat/sertif-2.webp` (1004×705, 58.1 KB) | `sertif-2` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111193/sertif-2.webp | **MATCHED** |
| 18 | `portfolio/sertifikat` | `src/lib/assets/sertifikat/sertif-3.webp` (874×626, 42.7 KB) | `sertif-3` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111194/sertif-3.webp | **MATCHED** |
| 19 | `portfolio/sertifikat` | `src/lib/assets/sertifikat/sertif-4.webp` (922×627, 44.6 KB) | `sertif-4` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111196/sertif-4.webp | **MATCHED** |
| 20 | `portfolio/sertifikat` | `src/lib/assets/sertifikat/sertif-5.webp` (983×690, 41.8 KB) | `sertif-5` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111197/sertif-5.webp | **MATCHED** |
| 21 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/Dokumentasi Google Meet Saat Magang di PT Traspac.webp` (800×401, 23.8 KB) | `Dokumentasi_Google_Meet_Saat_Magang_di_PT_Traspac` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111240/Dokumentasi_Google_Meet_Saat_Magang_di_PT_Traspac.webp | **MATCHED** |
| 22 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/Event acara youth science and education fair.webp` (800×450, 76.5 KB) | `Event_acara_youth_science_and_education_fair` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111242/Event_acara_youth_science_and_education_fair.webp | **MATCHED** |
| 23 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/Menyampaikan sambutan kepada peserta sebagai Ketua Pelaksana Acara.webp` (800×450, 74.3 KB) | `Menyampaikan_sambutan_kepada_peserta_sebagai_Ketua_Pelaksana_Acara` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111256/Menyampaikan_sambutan_kepada_peserta_sebagai_Ketua_Pelaksana_Acara.webp | **MATCHED** |
| 24 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/Presentasi Proyek E-Presensi Kelas Industri.webp` (800×450, 28.6 KB) | `Presentasi_Proyek_E-Presensi_Kelas_Industri` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111264/Presentasi_Proyek_E-Presensi_Kelas_Industri.webp | **MATCHED** |
| 25 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/Presentasi kepada Dosen UIC Mengenai Pengembangan Sistem Pemesanan Buku.webp` (450×800, 61.8 KB) | `Presentasi_kepada_Dosen_UIC_Mengenai_Pengembangan_Sistem_Pemesanan_Buku` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111259/Presentasi_kepada_Dosen_UIC_Mengenai_Pengembangan_Sistem_Pemesanan_Buku.webp | **MATCHED** |
| 26 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/Presentasi kepada Klien Mengenai Website Company Profile.webp` (800×600, 54.2 KB) | `Presentasi_kepada_Klien_Mengenai_Website_Company_Profile` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111261/Presentasi_kepada_Klien_Mengenai_Website_Company_Profile.webp | **MATCHED** |
| 27 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/belajar bersama menggunakan arduino.webp` (800×600, 45.4 KB) | `belajar_bersama_menggunakan_arduino` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111236/belajar_bersama_menggunakan_arduino.webp | **MATCHED** |
| 28 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/bermain game bersama.webp` (800×600, 50.9 KB) | `bermain_game_bersama` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111237/bermain_game_bersama.webp | **MATCHED** |
| 29 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/diskusi projek.webp` (448×800, 31.2 KB) | `diskusi_projek` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111240/diskusi_projek.webp | **MATCHED** |
| 30 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/foto bersama anggota DPRD.webp` (800×370, 49.7 KB) | `foto_bersama_anggota_DPRD` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111246/foto_bersama_anggota_DPRD.webp | **MATCHED** |
| 31 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/foto bersama.webp` (800×533, 83.3 KB) | `foto_bersama` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111244/foto_bersama.webp | **MATCHED** |
| 32 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/foto di dalam gedung DPRD.webp` (370×800, 38.4 KB) | `foto_di_dalam_gedung_DPRD` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111247/foto_di_dalam_gedung_DPRD.webp | **MATCHED** |
| 33 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/foto panitia.webp` (600×800, 66.8 KB) | `foto_panitia` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111249/foto_panitia.webp | **MATCHED** |
| 34 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/graduation less python.webp` (800×369, 34.3 KB) | `graduation_less_python` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111251/graduation_less_python.webp | **MATCHED** |
| 35 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/kegiatan belajar bersama KIR.webp` (449×800, 75.7 KB) | `kegiatan_belajar_bersama_KIR` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111253/kegiatan_belajar_bersama_KIR.webp | **MATCHED** |
| 36 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/mengenalkan cara jalannya sistem.webp` (800×450, 89.4 KB) | `mengenalkan_cara_jalannya_sistem` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111254/mengenalkan_cara_jalannya_sistem.webp | **MATCHED** |
| 37 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/pare kampung inggris.webp` (600×800, 115.7 KB) | `pare_kampung_inggris` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111258/pare_kampung_inggris.webp | **MATCHED** |
| 38 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/presentasi projek uic press.webp` (800×449, 29.5 KB) | `presentasi_projek_uic_press` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111262/presentasi_projek_uic_press.webp | **MATCHED** |
| 39 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/presentasi tentang robotik.webp` (800×450, 47.4 KB) | `presentasi_tentang_robotik` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111266/presentasi_tentang_robotik.webp | **MATCHED** |
| 40 | `portfolio/foto kegiatan` | `src/lib/assets/Dokumentasi_Kegiatan/testing game bersama.webp` (800×583, 52.2 KB) | `testing_game_bersama` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111267/testing_game_bersama.webp | **MATCHED** |

---

## C. Daftar Aset Lokal yang Belum/Tidak Di-Upload ke 4 Folder Cloudinary

Seluruh 40 aset target pada 4 folder Cloudinary sudah terunggah (`0 NOT_UPLOADED` untuk 4 kategori utama). Aset di bawah ini adalah aset infrastruktur/statis lokal (di luar folder `apps`) yang memang sengaja **tetap lokal** atau berstatus backup/duplikat:

| Path Lokal | Keterangan | Lokasi Penggunaan | Status |
|---|---|---|---|
| `src/lib/assets/lanyard-front.svg` | Tekstur 3D Lanyard (depan) | `src/routes/+page.svelte` | Tetap Lokal (SVG WebGL) |
| `src/lib/assets/lanyard-back.svg` | Tekstur 3D Lanyard (belakang) | `src/routes/+page.svelte` | Tetap Lokal (SVG WebGL) |
| `src/lib/assets/pointer.cur` | Custom CSS Cursor | `src/routes/layout.css` | Tetap Lokal (CSS) |
| `src/lib/assets/favicon.svg` | Tidak direferensikan di kode | `-` | Tidak dipakai |
| `static/icons/icon-192.png` | Ikon PWA 192x192 | `static/manifest.webmanifest` | Tetap Lokal (Wajib PWA) |
| `static/icons/icon-512.png` | Ikon PWA 512x512 | `static/manifest.webmanifest` | Tetap Lokal (Wajib PWA) |
| `static/icons/icon-maskable-512.png` | Ikon Maskable PWA | `static/manifest.webmanifest` | Tetap Lokal (Wajib PWA) |
| `static/icons/apple-touch-icon.png` | Apple Touch Icon iOS | `src/app.html` | Tetap Lokal (Wajib PWA/iOS) |
| `static/favicon.png` | Browser Favicon PNG | `src/app.html` | Tetap Lokal |
| `static/favicon.ico` | Browser Favicon ICO | `src/app.html, +layout.svelte` | Tetap Lokal |
| `static/images/og-image.png` | OpenGraph & Twitter Card | `src/routes/+layout.svelte` | Tetap Lokal (SEO Crawler) |
| `static/logo_hisyam.webp` | Salinan statis logo_hisyam | `Tidak direferensikan langsung` | DUPLICATE (duplikat dari src/lib/assets/logo_hisyam.webp) |
| `static/logo_hisyam.png` | Backup PNG logo_hisyam | `Tidak direferensikan` | DUPLICATE / Backup |
| `static/logo_square.png` | Sumber pembuat ikon PWA | `Tidak direferensikan di runtime` | Backup / Sumber Ikon |
| `static/og-image.png` | Duplikat og-image.png | `Tidak direferensikan` | DUPLICATE |
| `static/og-image.jpg` | Duplikat og-image.jpg | `Tidak direferensikan` | DUPLICATE |
| `static/images/og-image.jpg` | Alternatif JPG og-image | `Tidak direferensikan` | DUPLICATE |
| `static/favicon-32.png` | Favicon ukuran 32px | `Tidak direferensikan` | Tidak dipakai |
| `static/favicon-64.png` | Favicon ukuran 64px | `Tidak direferensikan` | Tidak dipakai |

---

## D. Daftar Aset yang Perlu Ditinjau (`NEEDS_REVIEW`)

- **0 aset gagal pencocokan (`NEEDS_REVIEW = 0`).** Seluruh 40 aset di 4 folder Cloudinary memiliki kecocokan **1:1** (nama file, kategori `asset_folder`, dimensi `width × height`, dan ukuran `bytes` identik dengan file `.webp` lokal).
- **Catatan Informasi:** `src/lib/assets/tampilan_web/H2SN Photobooth.webp` sudah terunggah dan cocok (`MATCHED`) di `portfolio/projects` (`H2SN_Photobooth`), namun saat ini belum ditampilkan di daftar `projects` pada `src/routes/+page.svelte`.

---

## E. Rekomendasi Migrasi Kode Website

Seluruh **40 aset** di atas siap dimigrasikan ke URL Cloudinary dengan langkah minimal berikut (menunggu persetujuan Anda):

1. **Buat Modul Registry URL (`src/lib/assets/cloudinary.ts` — baru):**
   - Menyimpan mapping URL aman (`secure_url` / helper `f_auto,q_auto`) untuk 40 aset di atas tanpa API Secret.
2. **Perbarui [src/routes/+page.svelte](file:///var/www/html/porto_hisyam/src/routes/+page.svelte):**
   - Baris `4`: `logoHisyam` → URL `logo_hisyam` (`portfolio/gambar profile`).
   - Baris `5–9`: `sertif1`..`sertif5` → URL `sertif-1`..`sertif-5` (`portfolio/sertifikat`).
   - Baris `10–22`: 13 import `tampilan_web/*.webp` → URL `portfolio/projects`.
   - Baris `568–624`: `import.meta.glob('../lib/assets/Dokumentasi_Kegiatan/*.webp')` → mapping langsung 20 URL `portfolio/foto kegiatan` dengan tetap mempertahankan terjemahan bilingual `activityTranslations` di `src/lib/i18n.ts`.
3. **Perbarui [src/routes/+layout.svelte](file:///var/www/html/porto_hisyam/src/routes/+layout.svelte):**
   - Baris `5`: `logoHisyam` → URL `logo_hisyam` (atau pertahankan lokal untuk preloader instan).
4. **Perbarui [src/service-worker.ts](file:///var/www/html/porto_hisyam/src/service-worker.ts):**
   - Izinkan *runtime caching* (`StaleWhileRevalidate`) untuk host `https://res.cloudinary.com/np4d7j80/` agar gambar portofolio tetap tampil saat aplikasi PWA dibuka offline.
5. **Pertahankan Fallback Lokal Sementara:**
   - Simpan aset `.webp` lokal selama fase uji coba sebelum dihapus setelah verifikasi production berhasil.
