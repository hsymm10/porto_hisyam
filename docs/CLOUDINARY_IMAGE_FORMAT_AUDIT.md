# AUDIT FORMAT & OPTIMASI SELURUH ASET GAMBAR (`porto_hisyam`)

**Proyek:** `porto_hisyam`  
**Tanggal Audit:** 1 Desember 2026  
**Cakupan:** `src/lib/assets/`, `static/` (termasuk `static/icons/`, `static/images/`), dan `static/apps/**`  
**Status:** 📋 **AUDIT SELESAI (READ-ONLY — TANPA PERUBAHAN FILE)**

---

## 1. Statistik Keseluruhan Aset Gambar

| Metrik | Jumlah File | Total Ukuran | Persentase File |
|---|---:|---:|---:|
| **Total Seluruh Gambar** | **310** | **51.14 MB** | **100%** |
| **WebP (`.webp`)** | **41** | **~1.90 MB** | 13.2% |
| **PNG (`.png`)** | **259** | **~48.38 MB** | 83.5% |
| **JPG / JPEG (`.jpg` / `.jpeg`)** | **4** | **~0.75 MB** | 1.3% |
| **AVIF (`.avif`)** | **0** | 0 MB | 0% |
| **SVG (`.svg`)** | **4** | **~0.08 MB** | 1.3% |
| **GIF (`.gif`)** | **0** | 0 MB | 0% |
| **Format Lainnya (`.ico`, `.cur`)** | **2** | **~0.01 MB** | 0.6% |

> **Total gambar raster yang belum WebP:** **263 file** (`259 PNG + 4 JPG`, total **49.13 MB**), dengan **250 file (46.66 MB)** di antaranya berada di dalam folder sub-aplikasi demo `static/apps/**`.

---

## 2. Ringkasan Distribusi per Area Folder

| Area Folder | Total Gambar | WebP | PNG | JPG | SVG | Lainnya | Total Ukuran |
|---|---:|---:|---:|---:|---:|---:|---:|
| `src/lib/assets/` (Portofolio Utama) | **44** | **40** | 0 | 0 | 3 | 1 (`.cur`) | ~1.98 MB |
| `static/` (Root, `icons/`, `images/`) | **15** | **1** | 11 | 2 | 0 | 1 (`.ico`) | ~2.50 MB |
| `static/apps/93_printing/` | **205** | 0 | 205 | 0 | 0 | 0 | 30.32 MB |
| `static/apps/game_hszam/` | **18** | 0 | 18 | 0 | 0 | 0 | 2.34 MB |
| `static/apps/photobooth/` | **28** | 0 | 25 | 2 | 1 | 0 | 14.00 MB |

### Kesimpulan Kesiapan Migrasi Cloudinary (Portofolio Utama)
- **Seluruh 40 gambar raster pada `src/lib/assets/`** (`14` di `tampilan_web/`, `5` di `sertifikat/`, `20` di `Dokumentasi_Kegiatan/`, dan `1` `logo_hisyam.webp`) **SUDAH 100% berformat WebP** dan siap diunggah ke Cloudinary tanpa perlu konversi ulang.

---

## 3. Daftar Gambar Non-WebP di Luar `static/apps/**`

### A. Wajib / Disarankan Tetap pada Format Asli (Jangan Dikonversi)

| Path File | Format | Dimensi | Ukuran | Alasan Teknis |
|---|---|---:|---:|---|
| `static/icons/icon-192.png` | PNG (P) | 192×192 | 29.04 KB | Standar wajib ikon PWA `manifest.webmanifest` |
| `static/icons/icon-512.png` | PNG (P) | 512×512 | 158.99 KB | Standar wajib ikon PWA `manifest.webmanifest` |
| `static/icons/icon-maskable-512.png` | PNG (P) | 512×512 | 106.37 KB | Standar wajib ikon maskable PWA Android |
| `static/icons/apple-touch-icon.png` | PNG (P) | 180×180 | 25.88 KB | Standar wajib Apple Touch Icon iOS Safari |
| `static/favicon.png` | PNG | 192×192 | 74.02 KB | Standar kompatibilitas favicon browser |
| `static/favicon.ico` | ICO | 32×32 | 3.74 KB | Legacy favicon fallback |
| `static/images/og-image.png` | PNG (P) | 1200×630 | 281.13 KB | Meta tag `og:image` & `twitter:image` (crawler WhatsApp/X/FB butuh PNG/JPEG) |
| `src/lib/assets/lanyard-front.svg` | SVG | Vektor | 75.79 KB | Tekstur vektor tajam untuk Three.js 3D Lanyard |
| `src/lib/assets/lanyard-back.svg` | SVG | Vektor | 3.11 KB | Tekstur vektor sisi belakang 3D Lanyard |
| `src/lib/assets/pointer.cur` | CUR | Kursor | 4.19 KB | Format wajib custom cursor CSS |

### B. Duplikat / Tidak Terpakai di Runtime (Kandidat Hapus/Arsip, Tidak Perlu Konversi)

| Path File | Format | Dimensi | Ukuran | Catatan |
|---|---|---:|---:|---|
| `static/logo_square.png` | PNG | 908×908 | 1,074.56 KB | Hanya bahan sumber pembuatan `static/icons/*`, tidak dipakai halaman web |
| `static/logo_hisyam.png` | PNG | 384×201 | 108.21 KB | Sudah ada versi WebP (`static/logo_hisyam.webp` 24.3 KB) |
| `static/og-image.png` | PNG | 1200×630 | 281.13 KB | Duplikat `static/images/og-image.png`, tidak direferensikan |
| `static/og-image.jpg` | JPEG | 1200×630 | 188.35 KB | Tidak direferensikan di `+layout.svelte` |
| `static/images/og-image.jpg` | JPEG | 1200×630 | 188.35 KB | Tidak direferensikan di `+layout.svelte` |
| `static/favicon-32.png` | PNG | 32×32 | 2.87 KB | Tidak direferensikan |
| `static/favicon-64.png` | PNG | 64×64 | 10.17 KB | Tidak direferensikan |
| `src/lib/assets/favicon.svg` | SVG | Vektor | 1.53 KB | Tidak direferensikan |

---

## 4. Daftar Gambar Raster Non-WebP di `static/apps/**` & Potensi Penghematan

Seluruh **250 file raster** (`46.66 MB`) di dalam `static/apps/**` masih menggunakan PNG/JPG karena berasal dari sub-aplikasi demo HTML/JS/PHP terpisah. Berikut sampel aset terbesar yang berpotensi besar dihemat jika sub-aplikasi demo ikut dioptimasi:

### Top 15 Aset Terbesar di `static/apps/**`

| Path File | Format (Header Asli) | Dimensi | Ukuran Saat Ini | Estimasi WebP | Potensi Hemat |
|---|---|---:|---:|---:|---:|
| `static/apps/photobooth/uploads/booth_a6b1abe2d1db4a62_20261008121753.png` | PNG (RGBA) | 600×1800 | 1,761.44 KB | ~250–350 KB | ~80–85% |
| `static/apps/photobooth/uploads/booth_a77df258793106be_20261008121620.png` | PNG (RGBA) | 600×1800 | 1,761.44 KB | ~250–350 KB | ~80–85% |
| `static/apps/93_printing/asset/digital_printing/Background Photo.png` | PNG (RGB) | 1024×1024 | 1,533.14 KB | ~120–200 KB | ~87–92% |
| `static/apps/game_hszam/image/logo gamee.png` | PNG (RGB) | 1024×1024 | 1,351.93 KB | ~110–180 KB | ~87–92% |
| `static/apps/93_printing/asset/digital_printing/Hand Banner.png` | PNG (RGB) | 1759×894 | 1,338.34 KB | ~130–220 KB | ~83–90% |
| `static/apps/93_printing/asset/display_promotion/Y Banner.png` | PNG (RGB) | 1024×1434 | 1,090.75 KB | ~110–180 KB | ~83–90% |
| `static/apps/93_printing/asset/digital_printing/Menu Board FNB.png` | PNG (RGB) | 1024×1024 | 928.46 KB | ~90–150 KB | ~84–90% |
| `static/apps/photobooth/assets/images/icons/frames/16.png` | PNG (RGBA) | 565×1600 | 783.94 KB | ~140–220 KB | ~72–82% |
| `static/apps/photobooth/assets/images/icons/frames/12.png` | PNG (RGBA) | 565×1600 | 775.34 KB | ~140–220 KB | ~72–82% |
| `static/apps/photobooth/assets/images/icons/frames/11.png` | PNG (RGBA) | 565×1600 | 749.99 KB | ~135–210 KB | ~72–82% |
| `static/apps/93_printing/asset/stationory/Amplop Coklat Folio (Per 100 Pcs).png` | PNG (RGB) | 1024×1024 | 748.71 KB | ~75–130 KB | ~83–90% |
| `static/apps/photobooth/assets/images/icons/frames/20.png` | PNG (RGBA) | 565×1600 | 742.46 KB | ~135–210 KB | ~72–82% |
| `static/apps/photobooth/assets/images/icons/frames/17.png` | PNG (RGBA) | 565×1600 | 683.71 KB | ~125–195 KB | ~71–82% |
| `static/apps/photobooth/assets/images/icons/frames/18.png` | PNG (RGBA) | 565×1600 | 636.83 KB | ~120–185 KB | ~71–81% |
| `static/apps/93_printing/asset/garment&textile/Sajadah Anak Traveler Custom.png` | PNG *(header asli: JPEG!)* | 1536×1024 | 624.22 KB | ~90–140 KB | ~78–85% |

---

## 5. Rekomendasi Konversi & Prioritas

1. **Portofolio Utama (`src/lib/assets/**`) — ✅ SIAP MIGRASI (Tidak Perlu Konversi Lagi):**
   - Seluruh 38 gambar proyek, sertifikat, dan dokumentasi kegiatan sudah berformat `.webp` yang terkompresi optimal (~1,87 MB total).
   - Ditambah Cloudinary `f_auto,q_auto`, browser modern otomatis menerima format terbaik (WebP/AVIF) secara dinamis.

2. **Sub-Aplikasi Demo (`static/apps/**`) — Rekomendasi Konversi Jika Dioptimasi:**
   - **`static/apps/93_printing/` (205 PNG, 30.32 MB):** Sangat direkomendasikan dikonversi ke WebP (estimasi total turun ke **~5–7 MB**, hemat **~23–25 MB**), sekaligus memperbaiki ekstensi file yang aslinya JPEG namun berekstensi `.png`. *(Perlu update referensi path `.png` → `.webp` di HTML/JS internal `93_printing`.)*
   - **`static/apps/game_hszam/` (18 PNG, 2.34 MB):** Direkomendasikan dikonversi ke WebP (estimasi turun ke **~0.4–0.6 MB**), terutama `logo gamee.png` (`1,351 KB` pada `1024×1024`).
   - **`static/apps/photobooth/` (25 PNG + 2 JPG, 14.00 MB):**
     - `favicon.png` (`2000×2000`, 627 KB) → perkecil ke `192×192` PNG (~30 KB).
     - `gssi.jpg` & `logo_H2SN.jpg` → konversi ke WebP.
     - `frames/*.png` (`RGBA` transparan untuk overlay `<canvas>`) → dapat dikonversi ke WebP transparan atau dikompresi PNG *lossless* jika membutuhkan kompatibilitas canvas export lama.

3. **Tetap Pertahankan Format Asli (Jangan Dikonversi):**
   - `static/icons/*` (ikon PWA)
   - `static/favicon.png`, `static/favicon.ico`
   - `static/images/og-image.png`
   - `src/lib/assets/lanyard-front.svg`, `lanyard-back.svg`, `pointer.cur`

