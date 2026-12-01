# LAPORAN MIGRASI ASET GAMBAR KE CLOUDINARY (`porto_hisyam`)

**Proyek:** `porto_hisyam` (`https://hisyamsayyid.my.id/`)  
**Cloud Name:** `np4d7j80`  
**Sumber Mapping:** `docs/CLOUDINARY_ASSET_AUDIT.md`  
**Tanggal:** 1 Desember 2026  
**Status:** 🟢 **SELESAI & TERVERIFIKASI (0 BROKEN IMAGES, OFFLINE CACHE AKTIF)**

---

## 1. File yang Diubah & Dibuat

| File | Aksi | Keterangan |
|---|---|---|
| [src/lib/assets/cloudinary.ts](file:///var/www/html/porto_hisyam/src/lib/assets/cloudinary.ts) | Dibuat | Registry terstruktur berisi 39 `secure_url` aktual dari `CLOUDINARY_ASSET_AUDIT.md` (14 projects, 5 certificates, 20 activities) tanpa API Secret |
| [src/routes/+page.svelte](file:///var/www/html/porto_hisyam/src/routes/+page.svelte) | Diubah | Mengganti 13 import proyek, 5 import sertifikat, dan `import.meta.glob` 20 foto kegiatan menjadi referensi URL Cloudinary. `logo_hisyam.webp`, `lanyard-front.svg`, dan `lanyard-back.svg` dipertahankan lokal |
| [src/service-worker.ts](file:///var/www/html/porto_hisyam/src/service-worker.ts) | Diubah | Menambahkan *runtime caching* (`StaleWhileRevalidate`) untuk `https://res.cloudinary.com/np4d7j80/` termasuk *opaque response* (`response.type === 'opaque'`) agar gambar tampil saat PWA offline |

---

## 2. Jumlah Referensi yang Berhasil Dimigrasikan

- **Projects (`portfolio/projects`):** 13 referensi aktif di `+page.svelte` (plus `H2SN Photobooth.webp` tersedia di `CLOUDINARY_PROJECTS`, total 14 URL).
- **Sertifikat (`portfolio/sertifikat`):** 5 referensi aktif di `+page.svelte` (`sertif-1` s/d `sertif-5`).
- **Dokumentasi Kegiatan (`portfolio/foto kegiatan`):** 20 referensi aktif di `+page.svelte` untuk `PolaroidLineCarousel`.
- **Total:** **38 referensi aktif dimigrasikan** di `+page.svelte` (**39 URL terverifikasi** di `src/lib/assets/cloudinary.ts`).
- **Tetap Lokal (Tidak Diubah):** `logo_hisyam.webp`, `lanyard-front.svg`, `lanyard-back.svg`, `pointer.cur`, `static/icons/*`, `static/favicon.*`, dan `static/images/og-image.png`. File lokal asli tetap dipertahankan dan tidak dihapus.

---

## 3. Hasil Check, Lint, dan Build

- **`npm run check` (`svelte-kit sync && svelte-check`):** `svelte-check found 0 errors and 0 warnings` (exit code `0`).
- **`npx eslint src/lib/assets/cloudinary.ts src/service-worker.ts`:** `0 errors, 0 warnings` (exit code `0`).  
  *(Catatan: `eslint` pada `src/routes/+page.svelte` melaporkan 6 error lama di luar cakupan migrasi: unused `Code2`, `no-explicit-any` pada `LanyardComponent`/`requestIdleCallback`, dan 3 `no-empty` catch block.)*
- **`npm run build`:** Berhasil (`built in 10.59s`, Service Worker `578ms`, `service-worker.js 38.83 kB`). Seluruh 38 gambar proyek/sertifikat/kegiatan tidak lagi membebani bundle aset lokal di `.svelte-kit/output/client/_app/immutable/assets/`.

---

## 4. Hasil Pengujian Visual, URL, Desktop, Mobile & Service Worker

- **Verifikasi HTTP Seluruh 39 URL Cloudinary:** `39 / 39` merespons `HTTP 200 OK` (`failed: []`).
- **Pengujian Desktop (`1280×800`, Production Preview):** `108` elemen `<img>` (`105` dari `res.cloudinary.com`), **`0` gambar rusak** (`broken: []`), tata letak dan urutan komponen tetap identik.
- **Pengujian Mobile (`375×812`, Production Preview):** `overflowX: false`, **`0` gambar rusak**.
- **Pengujian Service Worker & Cache Offline:** Service Worker berstatus `activated`; setelah halaman dimuat ulang, **`38` URL Cloudinary** tersimpan di `porto-hisyam-runtime-*` dan berhasil disajikan kembali saat kondisi `offline: true`.

---

## 5. Masalah yang Ditemukan & Penanganannya

1. **Opaque Response pada Cache Service Worker (`src/service-worker.ts`):**  
   Tag `<img>` lintas origin tanpa atribut `crossorigin` menghasilkan *opaque response* (`status: 0`, `ok: false`, `type: 'opaque'`). Kondisi awal `if (response.ok)` membuat gambar Cloudinary gagal masuk `RUNTIME_CACHE`. Diperbaiki menjadi `if (response.ok || response.type === 'opaque')` dan terbukti menyimpan `38/38` gambar ke cache runtime.
2. **Pre-existing ESLint di `+page.svelte`:**  
   Terdapat 6 temuan ESLint lama di `+page.svelte` yang tidak terkait migrasi dan sengaja tidak disentuh sesuai batasan ruang lingkup.

---

## 6. Daftar 39 URL Cloudinary yang Digunakan

| No | Key / Nama Aset | Secure URL Cloudinary |
|---:|---|---|
| 1 | ` Website Company Profile GSC.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111371/Website_Company_Profile_GSC.webp |
| 2 | `E-Presensi Sekolah.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111324/E-Presensi_Sekolah.webp |
| 3 | `H2SN Photobooth.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111353/H2SN_Photobooth.webp |
| 4 | `Kasir_costom.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111359/Kasir_costom.webp |
| 5 | `Platform Game Berbasis Web.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111364/Platform_Game_Berbasis_Web.webp |
| 6 | `Putra Sunda Jaya.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111365/Putra_Sunda_Jaya.webp |
| 7 | `Shortlink LinkKu.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111367/Shortlink_LinkKu.webp |
| 8 | `Undangan_organisasi.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111368/Undangan_organisasi.webp |
| 9 | `Website 93 Printing.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111370/Website_93_Printing.webp |
| 10 | `Website Indah Bakery.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111373/Website_Indah_Bakery.webp |
| 11 | `Website Kedai Mie Mamaw.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111374/Website_Kedai_Mie_Mamaw.webp |
| 12 | `Website UIC Press Universitas Ibnu Chaldun.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111376/Website_UIC_Press_Universitas_Ibnu_Chaldun.webp |
| 13 | `buku tamu.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111323/buku_tamu.webp |
| 14 | `keuangan.webp` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111361/keuangan.webp |
| 15 | `sertif-1` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111192/sertif-1.webp |
| 16 | `sertif-2` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111193/sertif-2.webp |
| 17 | `sertif-3` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111194/sertif-3.webp |
| 18 | `sertif-4` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111196/sertif-4.webp |
| 19 | `sertif-5` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111197/sertif-5.webp |
| 20 | `Dokumentasi Google Meet Saat Magang di PT Traspac` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111240/Dokumentasi_Google_Meet_Saat_Magang_di_PT_Traspac.webp |
| 21 | `Event acara youth science and education fair` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111242/Event_acara_youth_science_and_education_fair.webp |
| 22 | `Menyampaikan sambutan kepada peserta sebagai Ketua Pelaksana Acara` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111256/Menyampaikan_sambutan_kepada_peserta_sebagai_Ketua_Pelaksana_Acara.webp |
| 23 | `Presentasi Proyek E-Presensi Kelas Industri` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111264/Presentasi_Proyek_E-Presensi_Kelas_Industri.webp |
| 24 | `Presentasi kepada Dosen UIC Mengenai Pengembangan Sistem Pemesanan Buku` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111259/Presentasi_kepada_Dosen_UIC_Mengenai_Pengembangan_Sistem_Pemesanan_Buku.webp |
| 25 | `Presentasi kepada Klien Mengenai Website Company Profile` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111261/Presentasi_kepada_Klien_Mengenai_Website_Company_Profile.webp |
| 26 | `belajar bersama menggunakan arduino` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111236/belajar_bersama_menggunakan_arduino.webp |
| 27 | `bermain game bersama` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111237/bermain_game_bersama.webp |
| 28 | `diskusi projek` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111240/diskusi_projek.webp |
| 29 | `foto bersama anggota DPRD` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111246/foto_bersama_anggota_DPRD.webp |
| 30 | `foto bersama` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111244/foto_bersama.webp |
| 31 | `foto di dalam gedung DPRD` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111247/foto_di_dalam_gedung_DPRD.webp |
| 32 | `foto panitia` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111249/foto_panitia.webp |
| 33 | `graduation less python` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111251/graduation_less_python.webp |
| 34 | `kegiatan belajar bersama KIR` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111253/kegiatan_belajar_bersama_KIR.webp |
| 35 | `mengenalkan cara jalannya sistem` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111254/mengenalkan_cara_jalannya_sistem.webp |
| 36 | `pare kampung inggris` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111258/pare_kampung_inggris.webp |
| 37 | `presentasi projek uic press` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111262/presentasi_projek_uic_press.webp |
| 38 | `presentasi tentang robotik` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111266/presentasi_tentang_robotik.webp |
| 39 | `testing game bersama` | https://res.cloudinary.com/np4d7j80/image/upload/v1796111267/testing_game_bersama.webp |
