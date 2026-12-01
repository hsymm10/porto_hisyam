# RENCANA MIGRASI ASET STATIS KE CLOUDINARY (`porto_hisyam`)

**Proyek:** `porto_hisyam` (SvelteKit 3 + Svelte 5 + Vite 8 + PWA)  
**Tanggal Audit:** 1 Desember 2026  
**Status:** 📋 **AUDIT & ARSITEKTUR SELESAI (BELUM EKSEKUSI MIGRASI)**

---

## 1. Inventaris Aset Gambar & Media Saat Ini

### A. Aset di `src/lib/assets/` (Diproses Vite / SvelteKit)

| Kategori / Lokasi | Jumlah & Format | Total Ukuran | Penggunaan di Kode | Status & Rekomendasi |
|---|---|---|---|---|
| `src/lib/assets/tampilan_web/*.webp` (13 file aktif) | 13 file `.webp` | ~536 KB | Diimpor di [src/routes/+page.svelte](file:///var/www/html/porto_hisyam/src/routes/+page.svelte#L10-L22) untuk kartu *Featured Projects* & modal preview | **Migrasi ke Cloudinary** (`portfolio/projects/`) |
| `src/lib/assets/tampilan_web/H2SN Photobooth.webp` | 1 file `.webp` | 25.0 KB | Tidak diimpor di komponen mana pun | **Tidak dipakai** (arsipkan/hapus setelah verifikasi) |
| `src/lib/assets/sertifikat/sertif-1..5.webp` | 5 file `.webp` | 243.5 KB | Diimpor di [src/routes/+page.svelte](file:///var/www/html/porto_hisyam/src/routes/+page.svelte#L5-L9) untuk *Certifications* & dialog preview | **Migrasi ke Cloudinary** (`portfolio/certificates/`) |
| `src/lib/assets/Dokumentasi_Kegiatan/*.webp` | 20 file `.webp` | ~1,092 KB | Diimpor via `import.meta.glob` di [src/routes/+page.svelte](file:///var/www/html/porto_hisyam/src/routes/+page.svelte#L569) untuk `PolaroidLineCarousel` | **Migrasi ke Cloudinary** (`portfolio/activities/`) |
| `src/lib/assets/Dokumentasi_Kegiatan/*.mp4` | 8 file `.mp4` | ~65,217 KB (~65 MB) | Tidak diimpor atau dirender di `src/` mana pun | **Tidak dipakai** (keluarkan dari repo agar ringan) |
| `src/lib/assets/logo_hisyam.webp` | 1 file `.webp` | 24.3 KB | Diimpor di `+page.svelte` (baris 4) & `+layout.svelte` (baris 5) | **Opsional / Tetap Lokal** (kecil 24 KB & krusial di LCP/Navbar) atau `portfolio/profile/` |
| `src/lib/assets/lanyard-front.svg`, `lanyard-back.svg` | 2 file `.svg` | 78.9 KB | Diimpor di `+page.svelte` untuk tekstur 3D Three.js `Lanyard.svelte` | **Tetap Lokal** (hindari masalah CORS WebGL & butuh load instan) |
| `src/lib/assets/pointer.cur` | 1 file `.cur` | 4.2 KB | Referensi relative CSS di `src/routes/layout.css` | **Tetap Lokal** |
| `src/lib/assets/favicon.svg` | 1 file `.svg` | 1.5 KB | Tidak direferensikan di `app.html` atau `+layout.svelte` | **Tidak dipakai** |

### B. Aset di `static/` (Disajikan Langsung sebagai Static Files)

| Lokasi | Ukuran | Penggunaan di Kode | Status & Rekomendasi |
|---|---|---|---|
| `static/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | 320.3 KB | Direferensikan di `static/manifest.webmanifest` & `src/app.html` | **Tetap Lokal** (syarat wajib PWA same-origin & precache) |
| `static/favicon.png`, `static/favicon.ico` | 77.7 KB | Direferensikan di `src/app.html` & `+layout.svelte` | **Tetap Lokal** |
| `static/images/og-image.png` | 281.1 KB | Meta tag `og:image` & `twitter:image` di `+layout.svelte` | **Tetap Lokal** (stabil untuk crawler WhatsApp/LinkedIn/X) |
| `static/favicon-32.png`, `static/favicon-64.png`, `static/og-image.*`, `static/images/og-image.jpg` | ~680 KB | Duplikat/tidak direferensikan di kode | **Tidak dipakai** |
| `static/logo_hisyam.png`, `static/logo_hisyam.webp`, `static/logo_square.png` | ~1,207 KB | Tidak direferensikan di kode (`logo_square.png` hanya bahan pembuat `static/icons/`) | **Tidak dipakai di runtime** |
| `static/apps/93_printing/` (205 gambar) | ~31.0 MB | Relative path internal sub-aplikasi demo HTML/JS | **Tetap Lokal** (di luar scope portofolio utama) |
| `static/apps/game_hszam/` (18 gambar) | ~2.4 MB | Relative path internal sub-aplikasi demo game | **Tetap Lokal** |
| `static/apps/photobooth/` (28 gambar) | ~14.3 MB | Relative path internal sub-aplikasi demo photobooth | **Tetap Lokal** |

---

## 2. Aset yang Direkomendasikan untuk Cloudinary

Total **38 aset konten portofolio utama** (~1,87 MB) sangat ideal dipindahkan ke Cloudinary agar bundle build Vite & cache Service Worker menjadi jauh lebih ringan:
1. **13 Screenshot Proyek (`tampilan_web/*.webp`)** — mengubah gambar proyek agar bisa memakai optimasi otomatis `f_auto,q_auto,w_auto` dari CDN Cloudinary.
2. **5 Foto Sertifikat (`sertifikat/sertif-1..5.webp`)** — dimuat *on-demand* dengan resolusi thumbnail untuk kartu dan resolusi penuh untuk modal preview.
3. **20 Foto Dokumentasi Kegiatan (`Dokumentasi_Kegiatan/*.webp`)** — menghilangkan `import.meta.glob` 20 file dari bundle JS utama.

*(Opsional)* `logo_hisyam.webp` dapat ikut diunggah ke `portfolio/profile/` jika ingin manajemen terpusat, namun mempertahankannya lokal (24 KB, sudah ter-inline/immutable) tetap lebih aman untuk kecepatan render awal (*First Contentful Paint*).

---

## 3. Aset yang Sebaiknya Tetap Lokal

1. **Ikon PWA (`static/icons/*`), Favicon (`static/favicon.*`), dan `og-image.png`:**  
   Wajib same-origin untuk stabilitas instalasi PWA (`manifest.webmanifest`), Service Worker offline cache, dan crawler media sosial.
2. **Tekstur 3D Lanyard (`lanyard-front.svg`, `lanyard-back.svg`) & Custom Cursor (`pointer.cur`):**  
   Tekstur SVG di Three.js membutuhkan pemuatan bebas hambatan CORS dan tersedia saat offline.
3. **Sub-aplikasi Demo (`static/apps/**`):**  
   Merupakan mini-project HTML/PHP/JS statis terpisah yang memakai relative path internal masing-masing.

---

## 4. Rencana Struktur Folder Cloudinary

Upload dilakukan **secara manual** melalui Cloudinary Dashboard ke struktur folder berikut:

```text
portfolio/
├── profile/
│   └── logo-hisyam                  (opsional: logo_hisyam.webp)
├── projects/
│   ├── website-company-profile-gsc
│   ├── buku-tamu
│   ├── e-presensi-sekolah
│   ├── kasir-costom
│   ├── keuangan
│   ├── platform-game-berbasis-web
│   ├── putra-sunda-jaya
│   ├── shortlink-linkku
│   ├── undangan-organisasi
│   ├── website-93-printing
│   ├── website-indah-bakery
│   ├── website-kedai-mie-mamaw
│   └── website-uic-press
├── certificates/
│   ├── sertif-1
│   ├── sertif-2
│   ├── sertif-3
│   ├── sertif-4
│   └── sertif-5
└── activities/
    ├── arduino-learning
    ├── ... (20 foto dokumentasi kegiatan dengan slug bersih tanpa spasi)
```

> **Konvensi Penamaan:** Gunakan huruf kecil dan tanda hubung (`kebab-case`, tanpa spasi) agar URL CDN bersih dan konsisten.

---

## 5. Daftar File Kode yang Perlu Diubah (Saat Tahap Implementasi Nanti)

1. **Buat Registry Konfigurasi Aset (`src/lib/assets/cloudinaryAssets.ts` — baru):**
   - Menyimpan mapping terstruktur `{ publicId, url, fallbackUrl, width, height }` berbasis `PUBLIC_CLOUDINARY_CLOUD_NAME` atau base URL `https://res.cloudinary.com/<cloud_name>/image/upload/f_auto,q_auto/...` tanpa database dan tanpa mengekspos API Secret.
2. **[src/routes/+page.svelte](file:///var/www/html/porto_hisyam/src/routes/+page.svelte):**
   - Mengganti 13 import `tampilan_web/*.webp`, 5 import `sertifikat/*.webp`, dan `import.meta.glob('../lib/assets/Dokumentasi_Kegiatan/*.webp')` dengan referensi dari `cloudinaryAssets.ts`.
   - Menambahkan helper URL responsif (`w_600` / `w_1200`) untuk thumbnail vs modal preview.
3. **[src/lib/components/ui/polaroid-line-carousel/polaroid-line-carousel.svelte](file:///var/www/html/porto_hisyam/src/lib/components/ui/polaroid-line-carousel/polaroid-line-carousel.svelte):**
   - Menambahkan handler `onerror` fallback bila URL Cloudinary gagal dimuat saat offline/gangguan jaringan.
4. **[src/service-worker.ts](file:///var/www/html/porto_hisyam/src/service-worker.ts):**
   - Menambahkan aturan runtime caching (`StaleWhileRevalidate` dengan batas aman) khusus untuk origin `https://res.cloudinary.com` agar gambar portofolio yang sudah dibuka tetap tampil saat mode offline PWA.
5. **Pembersihan Endpoint Uji:**
   - Menghapus endpoint sementara `src/routes/api/cloudinary-test/+server.ts` sebelum deploy production.

---

## 6. Strategi Fallback, Keamanan & Verifikasi

- **Keamanan Kredensial:**  
  `CLOUDINARY_API_KEY` dan `CLOUDINARY_API_SECRET` **tetap hanya di server** (`src/lib/server/cloudinary.ts`, tidak dipakai di kode client). Frontend hanya menggunakan URL publik `https://res.cloudinary.com/<cloud_name>/image/upload/...`. Tidak ada endpoint upload publik dan tidak ada database.
- **Strategi Fallback Offline / Error:**
  1. Pertahankan aset lokal sementara selama fase transisi sebagai `fallbackSrc` jika `<img>` memicu `onerror`.
  2. Gunakan transformasi Cloudinary `f_auto,q_auto` + parameter lebar (`w_800` untuk card, `w_1400` untuk modal) agar ukuran payload tetap setara atau lebih kecil dari WebP lokal saat ini.
  3. Tambahkan `loading="lazy"` dan `decoding="async"` pada gambar di luar viewport awal (sertifikat & carousel polaroid), serta pertahankan `width`/`height` atau `aspect-ratio` agar `CLS = 0.00` terjaga.
- **Verifikasi Wajib Pasca-Migrasi:**
  - `npm run check` (`0 errors, 0 warnings`) dan `npm run build`.
  - Uji tampilan Desktop, Tablet, Mobile, dan PWA Offline via Chrome DevTools (memastikan semua 38 gambar berstatus HTTP 200 dari `res.cloudinary.com`, tidak ada gambar pecah, dan Lighthouse Performance tetap terjaga).

---

## 7. Tahapan Migrasi Bertahap

1. **Tahap 1 — Upload Manual ke Cloudinary Dashboard:**  
   Unggah 38 file (`projects/`, `certificates/`, `activities/`) menggunakan penamaan `kebab-case` yang rapi.
2. **Tahap 2 — Buat Registry URL & Helper Transformasi:**  
   Buat `src/lib/assets/cloudinaryAssets.ts` berisi daftar `public_id` dan generator URL `f_auto,q_auto`.
3. **Tahap 3 — Integrasi Bertahap di Kode (dengan Fallback Lokal):**  
   Hubungkan ke `+page.svelte` (proyek → sertifikat → galeri kegiatan) sambil tetap menyimpan aset lokal sebagai fallback sementara.
4. **Tahap 4 — Update Runtime Cache Service Worker PWA:**  
   Izinkan runtime cache gambar `res.cloudinary.com` di `src/service-worker.ts`.
5. **Tahap 5 — Pengujian Visual, Performa & Mode Offline:**  
   Verifikasi semua gambar termuat di dev & production preview (`npm run build && npm run preview`).
6. **Tahap 6 — Pembersihan Akhir:**  
   Setelah 100% terverifikasi aman, baru hapus aset duplikat lokal yang sudah dimigrasikan serta endpoint sementara `/api/cloudinary-test`.

