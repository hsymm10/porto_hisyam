# LAPORAN KONVERSI MASSAL GAMBAR KE WEBP (`static/apps/**`)

**Proyek:** `porto_hisyam`  
**Tanggal Eksekusi:** 1 Desember 2026  
**Status:** 🟢 **SELESAI & TERVERIFIKASI (250/250 FILE BERHASIL DIKONVERSI, FILE ASLI TETAP DIPERTAHANKAN)**

---

## 1. Ringkasan Hasil Aktual & Penghematan Penyimpanan

| Sub-Aplikasi | Jumlah File | Ukuran Asli (PNG/JPG) | Ukuran WebP | Penghematan Aktual | Persentase |
|---|---:|---:|---:|---:|---:|
| `static/apps/93_printing/` | 205 | 30.32 MB | 14.46 MB | 15.86 MB | **52.31%** |
| `static/apps/game_hszam/` | 18 | 2.34 MB | 0.38 MB | 1.96 MB | **83.67%** |
| `static/apps/photobooth/` | 27 | 14.00 MB | 1.61 MB | 12.39 MB | **88.48%** |
| **TOTAL KESELURUHAN** | **250** | **46.66 MB** | **16.45 MB** | **30.21 MB** | **64.74%** |

---

## 2. Hasil Validasi Kualitas, Dimensi & Transparansi

- **Jumlah File Sebelum & Sesudah:** 250 file sumber PNG/JPG tetap utuh sebagai backup, dan 250 file `.webp` baru telah dibuat berdampingan.

- **Validasi Dekode WebP:** Seluruh 250 file `.webp` berhasil dibuka dan didekode penuh (`Image.open().load()`) dengan format `WEBP` yang valid.

- **Validasi Dimensi:** 249/250 file mempertahankan dimensi piksel persis 1:1 dengan aslinya; khusus `static/apps/photobooth/assets/images/icons/favicon.webp` di-resize menggunakan `LANCZOS` dari `2000×2000` menjadi `192×192` (`627.04 KB` → `8.89 KB`, hemat `98.58%`).

- **Validasi Transparansi RGBA:** Seluruh 21 frame overlay transparan (`static/apps/photobooth/assets/images/icons/frames/1..21.webp`) mempertahankan kanal alpha `RGBA` dengan `alpha_quality=100`. 4 file (`logo-93.png`, `logo Brick Breaker Pro.png`, dan 2 `uploads/booth_*.png`) bertipe RGBA di header PNG namun seluruh pikselnya 100% opaque sehingga libwebp otomatis mengoptimalkannya ke `RGB` tanpa perubahan visual.

- **Kualitas Konversi:** PNG UI/teks/frame menggunakan `quality=90, alpha_quality=100, method=6`; JPG fotografi menggunakan `quality=85, method=6`.


---

## 3. Referensi Kode yang Diperbarui

| File Kode | Jumlah Referensi Diubah | Keterangan |
|---|---:|---|
| `static/apps/93_printing/index.html` | 15 | Referensi `asset/*.png` → `.webp` |
| `static/apps/93_printing/product-detail.html` | 205 (4 tag + 201 JSON `file`) | Seluruh 201 produk & 4 aset UI ke `.webp` |
| `static/apps/93_printing/style.css` | 1 | `93_printing_hero_v2.png` → `.webp` |
| `static/apps/game_hszam/index.html` | 13 | Logo utama & 12 thumbnail game lokal ke `.webp` |
| `static/apps/photobooth/index.html` | 8 | Favicon, sample frame 1–3, & `no-bg-icon` ke `.webp` |
| `static/apps/photobooth/views/home.php` | 5 | Favicon, sample frame 1–3, & `no-bg-icon` ke `.webp` |
| `static/apps/photobooth/views/booth.php` | 1 | Favicon ke `.webp` |
| `static/apps/photobooth/views/gallery.php` | 1 | Favicon ke `.webp` |
| `static/apps/photobooth/assets/js/app.js` | 1 | Daftar frame overlay (`frames/${i + 1}.webp`); export download hasil foto user tetap `.png` |


*(Catatan: URL ikon eksternal `cdn-icons-png.flaticon.com` di `game7.html`/`game8.html`/`game9.html` serta `save-photo.php`/`send-mail.php` upload handler sengaja tidak diubah.)*


---

## 4. File Sumber Asli yang Tetap Dipertahankan

- Seluruh **250 file sumber asli** (`205 PNG` di `93_printing/`, `18 PNG` di `game_hszam/`, dan `25 PNG + 2 JPG` di `photobooth/`) **tidak dihapus** dan tetap tersimpan sebagai backup di lokasi aslinya.


---

## 5. Daftar Lengkap 250 File yang Dikonversi

| # | File Asli | Dimensi Asli → WebP | Ukuran Asli | Ukuran WebP | Hemat |
|---:|---|---|---:|---:|---:|
| 1 | `static/apps/93_printing/asset/packaging/Gift Box Kecil.png` | 1024x957 → 1024x957 | 54.6 KB | 30.5 KB | 44.2% |
| 2 | `static/apps/93_printing/asset/packaging/Gift Box.png` | 1024x957 → 1024x957 | 87.3 KB | 53.6 KB | 38.6% |
| 3 | `static/apps/93_printing/asset/packaging/Kertas Kado.png` | 1024x957 → 1024x957 | 119.8 KB | 78.0 KB | 34.9% |
| 4 | `static/apps/93_printing/asset/packaging/Label Bento.png` | 1024x957 → 1024x957 | 106.7 KB | 68.9 KB | 35.5% |
| 5 | `static/apps/93_printing/asset/packaging/Paper Bag Kraft.png` | 1024x957 → 1024x957 | 84.3 KB | 50.2 KB | 40.4% |
| 6 | `static/apps/93_printing/asset/packaging/Paper Bag.png` | 1024x957 → 1024x957 | 61.5 KB | 33.8 KB | 45.0% |
| 7 | `static/apps/93_printing/asset/packaging/Selongsong.png` | 1024x957 → 1024x957 | 64.0 KB | 34.3 KB | 46.4% |
| 8 | `static/apps/93_printing/asset/digital_printing/Angpao Imlek.png` | 1024x1024 → 1024x1024 | 216.7 KB | 136.4 KB | 37.1% |
| 9 | `static/apps/93_printing/asset/digital_printing/Background Photo.png` | 1024x1024 → 1024x1024 | 1533.1 KB | 259.8 KB | 83.1% |
| 10 | `static/apps/93_printing/asset/digital_printing/Buku Menu B2 FNB.png` | 1024x1024 → 1024x1024 | 174.4 KB | 118.1 KB | 32.3% |
| 11 | `static/apps/93_printing/asset/digital_printing/Hand Banner.png` | 1759x894 → 1759x894 | 1338.3 KB | 58.0 KB | 95.7% |
| 12 | `static/apps/93_printing/asset/digital_printing/Menu Board FNB.png` | 1024x1024 → 1024x1024 | 928.5 KB | 137.6 KB | 85.2% |
| 13 | `static/apps/93_printing/asset/digital_printing/Pasted image.png` | 1024x1024 → 1024x1024 | 280.1 KB | 33.2 KB | 88.2% |
| 14 | `static/apps/93_printing/asset/digital_printing/Print A0.png` | 1024x1024 → 1024x1024 | 274.6 KB | 34.6 KB | 87.4% |
| 15 | `static/apps/93_printing/asset/digital_printing/Print A1.png` | 1024x1024 → 1024x1024 | 72.4 KB | 33.2 KB | 54.2% |
| 16 | `static/apps/93_printing/asset/digital_printing/Print A2.png` | 1024x1024 → 1024x1024 | 78.0 KB | 37.7 KB | 51.7% |
| 17 | `static/apps/93_printing/asset/digital_printing/Print A3 Special Color.png` | 1024x1024 → 1024x1024 | 62.0 KB | 33.3 KB | 46.3% |
| 18 | `static/apps/93_printing/asset/digital_printing/Print A3 Spot UV & Foil.png` | 1024x1024 → 1024x1024 | 269.0 KB | 193.7 KB | 28.0% |
| 19 | `static/apps/93_printing/asset/digital_printing/Print A3.png` | 1024x1024 → 1024x1024 | 79.5 KB | 38.2 KB | 52.0% |
| 20 | `static/apps/93_printing/asset/digital_printing/Print BW (Black & White).png` | 1024x1024 → 1024x1024 | 60.9 KB | 26.5 KB | 56.5% |
| 21 | `static/apps/93_printing/asset/large_format/Albatros.png` | 1024x957 → 1024x957 | 81.3 KB | 49.3 KB | 39.4% |
| 22 | `static/apps/93_printing/asset/large_format/Banner Tanpa Sambung 4 & 5 meter.png` | 1024x957 → 1024x957 | 86.9 KB | 48.6 KB | 44.0% |
| 23 | `static/apps/93_printing/asset/large_format/Canvas meteran.png` | 1024x957 → 1024x957 | 92.0 KB | 66.5 KB | 27.6% |
| 24 | `static/apps/93_printing/asset/large_format/Duratrans.png` | 1024x957 → 1024x957 | 82.0 KB | 43.4 KB | 47.1% |
| 25 | `static/apps/93_printing/asset/large_format/Flexi Backlite.png` | 1024x957 → 1024x957 | 163.9 KB | 112.1 KB | 31.6% |
| 26 | `static/apps/93_printing/asset/large_format/Kertas Meteran.png` | 1024x957 → 1024x957 | 109.4 KB | 67.6 KB | 38.2% |
| 27 | `static/apps/93_printing/asset/large_format/Spanduk  Banner Rumah Dijual.png` | 1536x1024 → 1536x1024 | 132.6 KB | 66.3 KB | 50.0% |
| 28 | `static/apps/93_printing/asset/large_format/Spanduk Kemerdekaan.png` | 1024x957 → 1024x957 | 107.6 KB | 67.6 KB | 37.2% |
| 29 | `static/apps/93_printing/asset/large_format/Spanduk Penerimaan Siswa Baru.png` | 1024x957 → 1024x957 | 116.7 KB | 70.1 KB | 40.0% |
| 30 | `static/apps/93_printing/asset/large_format/Spanduk_ Banner.png` | 1024x957 → 1024x957 | 136.2 KB | 95.4 KB | 30.0% |
| 31 | `static/apps/93_printing/asset/namecard&invitation/Kartu Nama Foil.png` | 1024x957 → 1024x957 | 111.6 KB | 72.1 KB | 35.4% |
| 32 | `static/apps/93_printing/asset/namecard&invitation/Kartu Nama Plastik.png` | 1024x957 → 1024x957 | 111.1 KB | 70.4 KB | 36.7% |
| 33 | `static/apps/93_printing/asset/namecard&invitation/Kartu Nama Spot UV.png` | 1024x957 → 1024x957 | 77.3 KB | 44.2 KB | 42.9% |
| 34 | `static/apps/93_printing/asset/namecard&invitation/Kartu Nama Transparan.png` | 1024x957 → 1024x957 | 111.1 KB | 70.4 KB | 36.7% |
| 35 | `static/apps/93_printing/asset/namecard&invitation/Kartu Nama Unik.png` | 1024x957 → 1024x957 | 176.7 KB | 124.4 KB | 29.6% |
| 36 | `static/apps/93_printing/asset/namecard&invitation/Kartu Nama.png` | 1024x957 → 1024x957 | 138.0 KB | 101.5 KB | 26.4% |
| 37 | `static/apps/93_printing/asset/namecard&invitation/Kartu Ucapan Imlek_lebaran.png` | 1024x957 → 1024x957 | 218.4 KB | 155.0 KB | 29.0% |
| 38 | `static/apps/93_printing/asset/namecard&invitation/Kartu Ucapan Lebaran.png` | 864x1024 → 864x1024 | 95.9 KB | 57.4 KB | 40.2% |
| 39 | `static/apps/93_printing/asset/namecard&invitation/Kartu Undangan.png` | 1024x957 → 1024x957 | 205.2 KB | 153.8 KB | 25.0% |
| 40 | `static/apps/93_printing/asset/display_promotion/Backwall.png` | 1024x957 → 1024x957 | 74.6 KB | 40.7 KB | 45.5% |
| 41 | `static/apps/93_printing/asset/display_promotion/Board Standee.png` | 1024x957 → 1024x957 | 51.1 KB | 27.5 KB | 46.1% |
| 42 | `static/apps/93_printing/asset/display_promotion/Brosur (Paket 100Lbr).png` | 1024x957 → 1024x957 | 127.6 KB | 82.3 KB | 35.5% |
| 43 | `static/apps/93_printing/asset/display_promotion/Brosur (Per Rim).png` | 1024x957 → 1024x957 | 62.4 KB | 36.8 KB | 41.0% |
| 44 | `static/apps/93_printing/asset/display_promotion/Buku Menu Kulit FNB.png` | 1024x957 → 1024x957 | 101.7 KB | 68.4 KB | 32.8% |
| 45 | `static/apps/93_printing/asset/display_promotion/DoorFrame.png` | 1024x1024 → 1024x1024 | 564.3 KB | 43.7 KB | 92.2% |
| 46 | `static/apps/93_printing/asset/display_promotion/Event Desk.png` | 1024x957 → 1024x957 | 77.1 KB | 42.6 KB | 44.8% |
| 47 | `static/apps/93_printing/asset/display_promotion/Flag Banner.png` | 1024x957 → 1024x957 | 66.5 KB | 36.3 KB | 45.4% |
| 48 | `static/apps/93_printing/asset/display_promotion/Giant Banner.png` | 1024x957 → 1024x957 | 76.3 KB | 39.4 KB | 48.3% |
| 49 | `static/apps/93_printing/asset/display_promotion/Hanging Wobbler.png` | 1024x957 → 1024x957 | 58.2 KB | 29.9 KB | 48.6% |
| 50 | `static/apps/93_printing/asset/display_promotion/Mini Standee Board.png` | 1024x957 → 1024x957 | 146.2 KB | 92.3 KB | 36.9% |
| 51 | `static/apps/93_printing/asset/display_promotion/Paket UKM A.png` | 1024x957 → 1024x957 | 104.8 KB | 59.9 KB | 42.9% |
| 52 | `static/apps/93_printing/asset/display_promotion/Paket UKM B.png` | 1024x957 → 1024x957 | 102.2 KB | 56.2 KB | 45.0% |
| 53 | `static/apps/93_printing/asset/display_promotion/Paket UKM C.png` | 1024x957 → 1024x957 | 105.3 KB | 56.5 KB | 46.4% |
| 54 | `static/apps/93_printing/asset/display_promotion/Paket UKM D.png` | 1024x957 → 1024x957 | 103.9 KB | 55.8 KB | 46.3% |
| 55 | `static/apps/93_printing/asset/display_promotion/Paket UKM E.png` | 1024x957 → 1024x957 | 101.8 KB | 59.2 KB | 41.9% |
| 56 | `static/apps/93_printing/asset/display_promotion/Paper Sleeve Cup.png` | 1024x957 → 1024x957 | 57.1 KB | 31.5 KB | 44.8% |
| 57 | `static/apps/93_printing/asset/display_promotion/Promo Human Stand.png` | 1024x957 → 1024x957 | 59.1 KB | 32.8 KB | 44.6% |
| 58 | `static/apps/93_printing/asset/display_promotion/Promotion Table.png` | 1024x957 → 1024x957 | 61.1 KB | 32.7 KB | 46.4% |
| 59 | `static/apps/93_printing/asset/display_promotion/Refill X  Y Rollup Banner.png` | 1024x1024 → 1024x1024 | 599.2 KB | 44.6 KB | 92.6% |
| 60 | `static/apps/93_printing/asset/display_promotion/Roll Up Banner.png` | 1024x957 → 1024x957 | 46.0 KB | 22.6 KB | 50.9% |
| 61 | `static/apps/93_printing/asset/display_promotion/Slim Light Box.png` | 1024x957 → 1024x957 | 52.4 KB | 25.5 KB | 51.4% |
| 62 | `static/apps/93_printing/asset/display_promotion/Spin Wheel Board.png` | 1024x957 → 1024x957 | 60.7 KB | 33.1 KB | 45.4% |
| 63 | `static/apps/93_printing/asset/display_promotion/Tripod Board.png` | 1024x957 → 1024x957 | 65.2 KB | 34.6 KB | 46.9% |
| 64 | `static/apps/93_printing/asset/display_promotion/X Banner Mini.png` | 1024x957 → 1024x957 | 71.8 KB | 39.7 KB | 44.8% |
| 65 | `static/apps/93_printing/asset/display_promotion/X Banner.png` | 1024x957 → 1024x957 | 47.1 KB | 26.1 KB | 44.6% |
| 66 | `static/apps/93_printing/asset/display_promotion/Y Banner.png` | 1024x1434 → 1024x1434 | 1090.7 KB | 42.8 KB | 96.1% |
| 67 | `static/apps/93_printing/asset/bahan/93_printing_hero_v2.png` | 640x640 → 640x640 | 530.6 KB | 48.3 KB | 90.9% |
| 68 | `static/apps/93_printing/asset/bahan/logo-93.png` | 1024x727 → 1024x727 | 296.8 KB | 24.3 KB | 91.8% |
| 69 | `static/apps/93_printing/asset/bahan/logo-baru.png` | 925x657 → 925x657 | 216.2 KB | 53.9 KB | 75.1% |
| 70 | `static/apps/93_printing/asset/home decor & photo/Bantal.png` | 1024x957 → 1024x957 | 67.5 KB | 36.3 KB | 46.2% |
| 71 | `static/apps/93_printing/asset/home decor & photo/Canvas Spanram Persegi.png` | 1024x957 → 1024x957 | 109.9 KB | 82.8 KB | 24.7% |
| 72 | `static/apps/93_printing/asset/home decor & photo/Canvas Spanram Square.png` | 1024x957 → 1024x957 | 84.8 KB | 55.5 KB | 34.6% |
| 73 | `static/apps/93_printing/asset/home decor & photo/Kalender Karakter.png` | 1024x957 → 1024x957 | 140.2 KB | 92.4 KB | 34.1% |
| 74 | `static/apps/93_printing/asset/home decor & photo/Photo Card.png` | 1024x957 → 1024x957 | 83.4 KB | 52.9 KB | 36.6% |
| 75 | `static/apps/93_printing/asset/home decor & photo/Photo Paper.png` | 1024x957 → 1024x957 | 58.3 KB | 30.3 KB | 47.9% |
| 76 | `static/apps/93_printing/asset/home decor & photo/Photo Polaroid.png` | 1024x957 → 1024x957 | 115.6 KB | 73.5 KB | 36.4% |
| 77 | `static/apps/93_printing/asset/home decor & photo/PhotoBook.png` | 1024x957 → 1024x957 | 157.4 KB | 103.4 KB | 34.3% |
| 78 | `static/apps/93_printing/asset/home decor & photo/Sarung Bantal Katun.png` | 1024x957 → 1024x957 | 74.8 KB | 45.0 KB | 39.8% |
| 79 | `static/apps/93_printing/asset/home decor & photo/Table Matte FNB.png` | 1024x957 → 1024x957 | 76.1 KB | 43.6 KB | 42.8% |
| 80 | `static/apps/93_printing/asset/home decor & photo/Wallpaper.png` | 1024x728 → 1024x728 | 110.0 KB | 79.9 KB | 27.4% |
| 81 | `static/apps/93_printing/asset/stationory/Amplop Coklat Folio (Per 100 Pcs).png` | 1024x1024 → 1024x1024 | 748.7 KB | 65.4 KB | 91.3% |
| 82 | `static/apps/93_printing/asset/stationory/Amplop Putih 11 x 23 cm (Per 100 Pcs).png` | 1536x1024 → 1536x1024 | 84.0 KB | 33.6 KB | 60.1% |
| 83 | `static/apps/93_printing/asset/stationory/Gelang Tiket Lanyard.png` | 1024x957 → 1024x957 | 88.4 KB | 52.7 KB | 40.4% |
| 84 | `static/apps/93_printing/asset/stationory/Gelang Tiket.png` | 1024x957 → 1024x957 | 74.5 KB | 42.9 KB | 42.4% |
| 85 | `static/apps/93_printing/asset/stationory/Hang Tag Imlek.png` | 1024x957 → 1024x957 | 103.3 KB | 62.3 KB | 39.7% |
| 86 | `static/apps/93_printing/asset/stationory/Id Card Grosir.png` | 1024x957 → 1024x957 | 242.9 KB | 212.7 KB | 12.4% |
| 87 | `static/apps/93_printing/asset/stationory/Id Card Satuan.png` | 1536x1024 → 1536x1024 | 212.4 KB | 125.0 KB | 41.1% |
| 88 | `static/apps/93_printing/asset/stationory/Kalender Board.png` | 1024x957 → 1024x957 | 102.0 KB | 56.0 KB | 45.1% |
| 89 | `static/apps/93_printing/asset/stationory/Kalender Dinding A3.png` | 1536x1024 → 1536x1024 | 127.6 KB | 63.2 KB | 50.5% |
| 90 | `static/apps/93_printing/asset/stationory/Kalender Dinding B2 JUMBO.png` | 1024x957 → 1024x957 | 140.8 KB | 91.8 KB | 34.8% |
| 91 | `static/apps/93_printing/asset/stationory/Kalender Meja A5.png` | 1024x957 → 1024x957 | 89.6 KB | 53.8 KB | 40.0% |
| 92 | `static/apps/93_printing/asset/stationory/Kalender Meja A6.png` | 1024x957 → 1024x957 | 114.4 KB | 73.2 KB | 36.0% |
| 93 | `static/apps/93_printing/asset/stationory/Kop Surat.png` | 1024x957 → 1024x957 | 134.4 KB | 87.5 KB | 34.9% |
| 94 | `static/apps/93_printing/asset/stationory/Lanyard Premium.png` | 1024x957 → 1024x957 | 95.1 KB | 54.5 KB | 42.7% |
| 95 | `static/apps/93_printing/asset/stationory/Lanyard Standar.png` | 1024x957 → 1024x957 | 91.4 KB | 53.5 KB | 41.5% |
| 96 | `static/apps/93_printing/asset/stationory/Lanyard Vape.png` | 1024x957 → 1024x957 | 158.2 KB | 107.6 KB | 32.0% |
| 97 | `static/apps/93_printing/asset/stationory/Map Kuping (Per 10pcs).png` | 1024x957 → 1024x957 | 73.9 KB | 44.8 KB | 39.4% |
| 98 | `static/apps/93_printing/asset/stationory/Medali Akrilik.png` | 1024x957 → 1024x957 | 97.8 KB | 62.9 KB | 35.6% |
| 99 | `static/apps/93_printing/asset/stationory/Medali Plat Lanyard.png` | 1024x957 → 1024x957 | 139.5 KB | 91.0 KB | 34.8% |
| 100 | `static/apps/93_printing/asset/stationory/Monthly Planner Schedule A3.png` | 1024x957 → 1024x957 | 82.7 KB | 35.9 KB | 56.6% |
| 101 | `static/apps/93_printing/asset/stationory/Name Tag Magnet.png` | 1024x957 → 1024x957 | 87.9 KB | 52.9 KB | 39.8% |
| 102 | `static/apps/93_printing/asset/stationory/Pulpen Promosi.png` | 1024x957 → 1024x957 | 63.1 KB | 38.4 KB | 39.0% |
| 103 | `static/apps/93_printing/asset/stationory/Sertifikat.png` | 1024x957 → 1024x957 | 122.3 KB | 67.9 KB | 44.5% |
| 104 | `static/apps/93_printing/asset/stationory/Stempel.png` | 1024x957 → 1024x957 | 102.3 KB | 59.7 KB | 41.7% |
| 105 | `static/apps/93_printing/asset/stationory/Tag ID Card Koper UV Satuan.png` | 1024x957 → 1024x957 | 97.6 KB | 59.2 KB | 39.4% |
| 106 | `static/apps/93_printing/asset/stationory/Tag ID Card Koper.png` | 1024x957 → 1024x957 | 88.8 KB | 52.2 KB | 41.2% |
| 107 | `static/apps/93_printing/asset/stationory/Tent Card.png` | 1024x957 → 1024x957 | 86.7 KB | 55.6 KB | 35.9% |
| 108 | `static/apps/93_printing/asset/stationory/Topi Ultah.png` | 1024x957 → 1024x957 | 146.8 KB | 93.6 KB | 36.2% |
| 109 | `static/apps/93_printing/asset/stationory/Weekly Planner Schedule A3.png` | 1024x957 → 1024x957 | 110.1 KB | 59.4 KB | 46.1% |
| 110 | `static/apps/93_printing/asset/stiker/Promo Sticker Vinyl A3.png` | 864x1024 → 864x1024 | 150.3 KB | 96.8 KB | 35.6% |
| 111 | `static/apps/93_printing/asset/stiker/Sticker Corolla.png` | 1024x957 → 1024x957 | 232.4 KB | 169.1 KB | 27.2% |
| 112 | `static/apps/93_printing/asset/stiker/Sticker Destructive  Pecah Telor  Security.png` | 1024x957 → 1024x957 | 397.9 KB | 312.2 KB | 21.5% |
| 113 | `static/apps/93_printing/asset/stiker/Sticker Epson SureColor.png` | 1024x957 → 1024x957 | 66.0 KB | 34.3 KB | 48.0% |
| 114 | `static/apps/93_printing/asset/stiker/Sticker HVS A3.png` | 1024x957 → 1024x957 | 118.6 KB | 71.7 KB | 39.6% |
| 115 | `static/apps/93_printing/asset/stiker/Sticker Hologram A3.png` | 1024x957 → 1024x957 | 168.7 KB | 117.4 KB | 30.4% |
| 116 | `static/apps/93_printing/asset/stiker/Sticker Hologram Meteran.png` | 1024x957 → 1024x957 | 125.1 KB | 81.4 KB | 34.9% |
| 117 | `static/apps/93_printing/asset/stiker/Sticker Kraft.png` | 1024x957 → 1024x957 | 108.4 KB | 69.6 KB | 35.8% |
| 118 | `static/apps/93_printing/asset/stiker/Sticker Kromo A3.png` | 864x1024 → 864x1024 | 150.3 KB | 96.8 KB | 35.6% |
| 119 | `static/apps/93_printing/asset/stiker/Sticker Kromo B2.png` | 864x1024 → 864x1024 | 150.3 KB | 96.8 KB | 35.6% |
| 120 | `static/apps/93_printing/asset/stiker/Sticker Label Bulat.png` | 1024x957 → 1024x957 | 108.7 KB | 67.9 KB | 37.5% |
| 121 | `static/apps/93_printing/asset/stiker/Sticker Label Bumbu 30pcs.png` | 1024x957 → 1024x957 | 124.2 KB | 82.1 KB | 33.9% |
| 122 | `static/apps/93_printing/asset/stiker/Sticker Label Industrial Hologram.png` | 1024x957 → 1024x957 | 129.2 KB | 87.6 KB | 32.2% |
| 123 | `static/apps/93_printing/asset/stiker/Sticker Label Industrial Kertas.png` | 1024x957 → 1024x957 | 147.0 KB | 113.5 KB | 22.8% |
| 124 | `static/apps/93_printing/asset/stiker/Sticker Label Industrial.png` | 1024x957 → 1024x957 | 147.0 KB | 113.5 KB | 22.8% |
| 125 | `static/apps/93_printing/asset/stiker/Sticker Label Kirim Custom.png` | 1024x957 → 1024x957 | 140.5 KB | 89.0 KB | 36.6% |
| 126 | `static/apps/93_printing/asset/stiker/Sticker Label Kotak.png` | 1062x992 → 1062x992 | 107.5 KB | 64.1 KB | 40.3% |
| 127 | `static/apps/93_printing/asset/stiker/Sticker Label Ulang Tahun.png` | 1024x957 → 1024x957 | 116.6 KB | 71.8 KB | 38.5% |
| 128 | `static/apps/93_printing/asset/stiker/Sticker Label Unboxing.png` | 1024x957 → 1024x957 | 168.6 KB | 115.6 KB | 31.4% |
| 129 | `static/apps/93_printing/asset/stiker/Sticker Lantai.png` | 1024x957 → 1024x957 | 111.9 KB | 67.2 KB | 39.9% |
| 130 | `static/apps/93_printing/asset/stiker/Sticker Metalize A3.png` | 864x1024 → 864x1024 | 154.1 KB | 102.4 KB | 33.5% |
| 131 | `static/apps/93_printing/asset/stiker/Sticker Nama.png` | 944x1118 → 944x1118 | 217.5 KB | 168.4 KB | 22.5% |
| 132 | `static/apps/93_printing/asset/stiker/Sticker OneWay Vision Meteran.png` | 864x1024 → 864x1024 | 148.3 KB | 98.2 KB | 33.8% |
| 133 | `static/apps/93_printing/asset/stiker/Sticker Pack Glitter.png` | 1024x957 → 1024x957 | 154.8 KB | 104.1 KB | 32.8% |
| 134 | `static/apps/93_printing/asset/stiker/Sticker Sandblast.png` | 1024x957 → 1024x957 | 142.9 KB | 100.0 KB | 30.0% |
| 135 | `static/apps/93_printing/asset/stiker/Sticker Segel Botol Custom.png` | 1024x957 → 1024x957 | 131.4 KB | 81.2 KB | 38.2% |
| 136 | `static/apps/93_printing/asset/stiker/Sticker Segel Box.png` | 1024x957 → 1024x957 | 88.3 KB | 56.1 KB | 36.5% |
| 137 | `static/apps/93_printing/asset/stiker/Sticker Stabilo Fluorescent A3.png` | 1024x957 → 1024x957 | 152.8 KB | 103.9 KB | 32.0% |
| 138 | `static/apps/93_printing/asset/stiker/Sticker Tintoretto.png` | 1024x957 → 1024x957 | 208.4 KB | 147.5 KB | 29.2% |
| 139 | `static/apps/93_printing/asset/stiker/Sticker Transparant A3.png` | 864x1024 → 864x1024 | 159.5 KB | 103.9 KB | 34.9% |
| 140 | `static/apps/93_printing/asset/stiker/Sticker Transparant Meteran.png` | 864x1024 → 864x1024 | 160.0 KB | 105.2 KB | 34.2% |
| 141 | `static/apps/93_printing/asset/stiker/Sticker Vinyl Blockout.png` | 944x1119 → 944x1119 | 81.9 KB | 49.1 KB | 40.1% |
| 142 | `static/apps/93_printing/asset/stiker/Sticker Vinyl Eco Solvent.png` | 1024x957 → 1024x957 | 110.4 KB | 71.8 KB | 35.0% |
| 143 | `static/apps/93_printing/asset/stiker/Sticker Vinyl Meteran (Latex Ink).png` | 864x1024 → 864x1024 | 161.4 KB | 104.0 KB | 35.6% |
| 144 | `static/apps/93_printing/asset/garment&textile/Apron Kustom.png` | 1024x1536 → 1024x1536 | 81.9 KB | 34.0 KB | 58.5% |
| 145 | `static/apps/93_printing/asset/garment&textile/Bendera Merah Putih.png` | 732x472 → 732x472 | 35.7 KB | 33.7 KB | 5.6% |
| 146 | `static/apps/93_printing/asset/garment&textile/Bendera.png` | 1536x1024 → 1536x1024 | 90.5 KB | 42.2 KB | 53.4% |
| 147 | `static/apps/93_printing/asset/garment&textile/DTF Meteran.png` | 1536x1024 → 1536x1024 | 157.0 KB | 89.9 KB | 42.8% |
| 148 | `static/apps/93_printing/asset/garment&textile/Hijab Custom.png` | 1024x1536 → 1024x1536 | 359.5 KB | 219.2 KB | 39.0% |
| 149 | `static/apps/93_printing/asset/garment&textile/Jersey Fullprint Lengan Panjang.png` | 1024x1024 → 1024x1024 | 145.3 KB | 78.5 KB | 46.0% |
| 150 | `static/apps/93_printing/asset/garment&textile/Jersey Fullprint.png` | 1024x1024 → 1024x1024 | 94.1 KB | 49.4 KB | 47.5% |
| 151 | `static/apps/93_printing/asset/garment&textile/Kaos DTF.png` | 1024x1536 → 1024x1536 | 90.3 KB | 40.3 KB | 55.3% |
| 152 | `static/apps/93_printing/asset/garment&textile/Keychain Lanyard Custom.png` | 1024x1024 → 1024x1024 | 67.8 KB | 39.1 KB | 42.3% |
| 153 | `static/apps/93_printing/asset/garment&textile/Lanyard 2 Kait Gantungan Masker Custom.png` | 1024x1024 → 1024x1024 | 76.9 KB | 37.5 KB | 51.3% |
| 154 | `static/apps/93_printing/asset/garment&textile/Payung Promosi.png` | 1536x1024 → 1536x1024 | 105.0 KB | 48.7 KB | 53.6% |
| 155 | `static/apps/93_printing/asset/garment&textile/Pouch Serut Blacu.png` | 1536x1024 → 1536x1024 | 151.1 KB | 88.8 KB | 41.2% |
| 156 | `static/apps/93_printing/asset/garment&textile/Pouch Zipper Flat Kanvas.png` | 1536x1024 → 1536x1024 | 161.4 KB | 116.0 KB | 28.1% |
| 157 | `static/apps/93_printing/asset/garment&textile/Sajadah Anak Traveler Custom.png` | 1536x1024 → 1536x1024 | 624.2 KB | 518.1 KB | 17.0% |
| 158 | `static/apps/93_printing/asset/garment&textile/Sajadah Canvas Custom.png` | 1024x1536 → 1024x1536 | 199.5 KB | 116.7 KB | 41.5% |
| 159 | `static/apps/93_printing/asset/garment&textile/Sajadah Satin Custom.png` | 1024x1024 → 1024x1024 | 191.6 KB | 135.8 KB | 29.1% |
| 160 | `static/apps/93_printing/asset/garment&textile/Seragam Jersey Full Print.png` | 1024x1024 → 1024x1024 | 65.3 KB | 31.3 KB | 52.2% |
| 161 | `static/apps/93_printing/asset/garment&textile/Spanduk  Banner kain.png` | 1536x1024 → 1536x1024 | 105.8 KB | 46.6 KB | 56.0% |
| 162 | `static/apps/93_printing/asset/garment&textile/Tas Bekal Kanvas.png` | 1536x1024 → 1536x1024 | 182.6 KB | 124.5 KB | 31.8% |
| 163 | `static/apps/93_printing/asset/garment&textile/Tas Serut Blacu.png` | 1536x1024 → 1536x1024 | 149.4 KB | 94.3 KB | 36.9% |
| 164 | `static/apps/93_printing/asset/garment&textile/Tas Serut Taslan.png` | 1536x1024 → 1536x1024 | 81.8 KB | 36.0 KB | 56.1% |
| 165 | `static/apps/93_printing/asset/garment&textile/Topi DTF.png` | 1024x1024 → 1024x1024 | 124.5 KB | 89.4 KB | 28.2% |
| 166 | `static/apps/93_printing/asset/garment&textile/Totebag Alas Kanvas Natural.png` | 1536x1024 → 1536x1024 | 86.3 KB | 45.8 KB | 47.0% |
| 167 | `static/apps/93_printing/asset/garment&textile/Totebag Alas Kanvas Premium.png` | 1536x1024 → 1536x1024 | 106.4 KB | 48.7 KB | 54.2% |
| 168 | `static/apps/93_printing/asset/garment&textile/Totebag Flat Drill.png` | 1024x1024 → 1024x1024 | 84.8 KB | 45.9 KB | 45.8% |
| 169 | `static/apps/93_printing/asset/garment&textile/Totebag Flat Kanvas Portrait.png` | 1024x1536 → 1024x1536 | 78.7 KB | 36.3 KB | 53.9% |
| 170 | `static/apps/93_printing/asset/garment&textile/Totebag Kanvas Polyester Premium.png` | 1024x1536 → 1024x1536 | 70.3 KB | 31.4 KB | 55.3% |
| 171 | `static/apps/93_printing/asset/garment&textile/Umbul-Umbul.png` | 1024x1024 → 1024x1024 | 79.0 KB | 42.5 KB | 46.2% |
| 172 | `static/apps/93_printing/asset/merchandes/Card Holder Akrilik.png` | 1024x957 → 1024x957 | 85.2 KB | 49.5 KB | 41.9% |
| 173 | `static/apps/93_printing/asset/merchandes/E Money.png` | 1024x957 → 1024x957 | 60.9 KB | 34.8 KB | 42.9% |
| 174 | `static/apps/93_printing/asset/merchandes/Flashdisk Card.png` | 1024x957 → 1024x957 | 83.1 KB | 49.0 KB | 41.1% |
| 175 | `static/apps/93_printing/asset/merchandes/Gantungan Kunci Akrilik.png` | 1024x957 → 1024x957 | 87.2 KB | 52.6 KB | 39.7% |
| 176 | `static/apps/93_printing/asset/merchandes/Gantungan Kunci PIN.png` | 1024x957 → 1024x957 | 91.2 KB | 54.4 KB | 40.3% |
| 177 | `static/apps/93_printing/asset/merchandes/Hampers Corporate.png` | 1024x559 → 1024x559 | 114.3 KB | 85.6 KB | 25.1% |
| 178 | `static/apps/93_printing/asset/merchandes/Hand Bouquet Flower.png` | 1024x957 → 1024x957 | 102.7 KB | 62.4 KB | 39.2% |
| 179 | `static/apps/93_printing/asset/merchandes/Hang Tag.png` | 1024x957 → 1024x957 | 66.6 KB | 39.3 KB | 41.0% |
| 180 | `static/apps/93_printing/asset/merchandes/Kalender LED Akrilik.png` | 1024x957 → 1024x957 | 112.0 KB | 65.3 KB | 41.7% |
| 181 | `static/apps/93_printing/asset/merchandes/Kipas Kerang Custom.png` | 1024x957 → 1024x957 | 185.4 KB | 133.9 KB | 27.8% |
| 182 | `static/apps/93_printing/asset/merchandes/Kipas Plastik 2 sisi.png` | 1024x957 → 1024x957 | 87.4 KB | 51.5 KB | 41.1% |
| 183 | `static/apps/93_printing/asset/merchandes/Kipas Promosi 3pc.png` | 1024x957 → 1024x957 | 84.4 KB | 48.8 KB | 42.1% |
| 184 | `static/apps/93_printing/asset/merchandes/Kipas Promosi Mini.png` | 1024x957 → 1024x957 | 139.1 KB | 88.8 KB | 36.2% |
| 185 | `static/apps/93_printing/asset/merchandes/Korek Api UV.png` | 1024x957 → 1024x957 | 91.1 KB | 54.8 KB | 39.9% |
| 186 | `static/apps/93_printing/asset/merchandes/Lampu LED Akrilik.png` | 1024x957 → 1024x957 | 49.1 KB | 24.6 KB | 49.9% |
| 187 | `static/apps/93_printing/asset/merchandes/Mini Akrilik Standee.png` | 1024x957 → 1024x957 | 128.7 KB | 86.9 KB | 32.5% |
| 188 | `static/apps/93_printing/asset/merchandes/Mouse Pad.png` | 1024x957 → 1024x957 | 122.5 KB | 101.0 KB | 17.6% |
| 189 | `static/apps/93_printing/asset/merchandes/Mug Custom.png` | 1024x957 → 1024x957 | 49.7 KB | 26.3 KB | 47.1% |
| 190 | `static/apps/93_printing/asset/merchandes/Notebook A5 & A6.png` | 1024x957 → 1024x957 | 100.8 KB | 63.2 KB | 37.3% |
| 191 | `static/apps/93_printing/asset/merchandes/Ongkos Print Tumbler Bentuk.png` | 1024x957 → 1024x957 | 95.0 KB | 55.0 KB | 42.1% |
| 192 | `static/apps/93_printing/asset/merchandes/Pembatas Buku.png` | 1024x957 → 1024x957 | 44.5 KB | 20.5 KB | 53.9% |
| 193 | `static/apps/93_printing/asset/merchandes/Pin .png` | 1024x957 → 1024x957 | 67.7 KB | 38.2 KB | 43.6% |
| 194 | `static/apps/93_printing/asset/merchandes/Pin Akrilik.png` | 1024x957 → 1024x957 | 138.5 KB | 91.6 KB | 33.9% |
| 195 | `static/apps/93_printing/asset/merchandes/Plakat Akrilik 20mm.png` | 1024x957 → 1024x957 | 85.1 KB | 51.4 KB | 39.6% |
| 196 | `static/apps/93_printing/asset/merchandes/Plakat Akrilik Custom.png` | 1024x957 → 1024x957 | 119.4 KB | 71.6 KB | 40.0% |
| 197 | `static/apps/93_printing/asset/merchandes/Puzzle Akrilik.png` | 1024x1024 → 1024x1024 | 618.3 KB | 74.9 KB | 87.9% |
| 198 | `static/apps/93_printing/asset/merchandes/Spotify LED Akrilik.png` | 1024x957 → 1024x957 | 84.3 KB | 47.5 KB | 43.7% |
| 199 | `static/apps/93_printing/asset/merchandes/Tatakan Gelas Custom.png` | 1024x957 → 1024x957 | 85.2 KB | 51.9 KB | 39.0% |
| 200 | `static/apps/93_printing/asset/merchandes/ToteBag Spunbond Custom.png` | 1024x957 → 1024x957 | 89.1 KB | 53.1 KB | 40.4% |
| 201 | `static/apps/93_printing/asset/merchandes/Totebag Blacu Print.png` | 1024x957 → 1024x957 | 61.0 KB | 36.7 KB | 39.8% |
| 202 | `static/apps/93_printing/asset/merchandes/Totebag Spunbond Sablon.png` | 1024x957 → 1024x957 | 80.1 KB | 51.7 KB | 35.5% |
| 203 | `static/apps/93_printing/asset/merchandes/Tuding Ngaji Custom.png` | 1024x957 → 1024x957 | 90.1 KB | 51.5 KB | 42.8% |
| 204 | `static/apps/93_printing/asset/merchandes/Tumbler Grafir.png` | 1024x957 → 1024x957 | 101.4 KB | 60.2 KB | 40.6% |
| 205 | `static/apps/93_printing/asset/merchandes/Tumbler UV Print.png` | 1024x957 → 1024x957 | 91.4 KB | 51.9 KB | 43.2% |
| 206 | `static/apps/game_hszam/image/gambar1.png` | 1131x1600 → 1131x1600 | 55.4 KB | 37.8 KB | 31.7% |
| 207 | `static/apps/game_hszam/image/gambar2.png` | 1131x1600 → 1131x1600 | 41.6 KB | 24.7 KB | 40.6% |
| 208 | `static/apps/game_hszam/image/gambar3.png` | 1131x1600 → 1131x1600 | 33.1 KB | 17.0 KB | 48.7% |
| 209 | `static/apps/game_hszam/image/gambar4.png` | 1131x1600 → 1131x1600 | 30.3 KB | 14.9 KB | 50.8% |
| 210 | `static/apps/game_hszam/image/gambar5.png` | 1131x1600 → 1131x1600 | 28.2 KB | 14.3 KB | 49.4% |
| 211 | `static/apps/game_hszam/image/logo 2048.png` | 512x512 → 512x512 | 14.4 KB | 7.3 KB | 49.7% |
| 212 | `static/apps/game_hszam/image/logo Brick Breaker Pro.png` | 1200x630 → 1200x630 | 152.9 KB | 18.6 KB | 87.9% |
| 213 | `static/apps/game_hszam/image/logo bubble.png` | 512x512 → 512x512 | 324.3 KB | 57.1 KB | 82.4% |
| 214 | `static/apps/game_hszam/image/logo epic jump.png` | 200x200 → 200x200 | 24.2 KB | 10.6 KB | 56.0% |
| 215 | `static/apps/game_hszam/image/logo flpy brd.png` | 800x711 → 800x711 | 23.6 KB | 16.0 KB | 32.3% |
| 216 | `static/apps/game_hszam/image/logo gamee.png` | 1024x1024 → 1024x1024 | 1351.9 KB | 72.3 KB | 94.7% |
| 217 | `static/apps/game_hszam/image/logo mobil.png` | 225x225 → 225x225 | 4.2 KB | 4.7 KB | -12.4% |
| 218 | `static/apps/game_hszam/image/logo mtk.png` | 512x512 → 512x512 | 48.3 KB | 12.6 KB | 73.9% |
| 219 | `static/apps/game_hszam/image/logo snake.png` | 225x225 → 225x225 | 7.2 KB | 7.2 KB | 0.7% |
| 220 | `static/apps/game_hszam/image/logo sped car.png` | 600x600 → 600x600 | 7.6 KB | 8.5 KB | -12.2% |
| 221 | `static/apps/game_hszam/image/logo tebak kata.png` | 1024x500 → 1024x500 | 9.7 KB | 10.7 KB | -9.9% |
| 222 | `static/apps/game_hszam/image/logo xox.png` | 512x512 → 512x512 | 217.8 KB | 38.5 KB | 82.3% |
| 223 | `static/apps/game_hszam/image/logo zombi.png` | 480x360 → 480x360 | 24.0 KB | 19.1 KB | 20.6% |
| 224 | `static/apps/photobooth/uploads/booth_a6b1abe2d1db4a62_20261008121753.png` | 600x1800 → 600x1800 | 1761.4 KB | 103.7 KB | 94.1% |
| 225 | `static/apps/photobooth/uploads/booth_a77df258793106be_20261008121620.png` | 600x1800 → 600x1800 | 1761.4 KB | 103.7 KB | 94.1% |
| 226 | `static/apps/photobooth/assets/images/icons/favicon.png` | 2000x2000 → 192x192 | 627.0 KB | 6.4 KB | 99.0% |
| 227 | `static/apps/photobooth/assets/images/icons/gssi.jpg` | 674x670 → 674x670 | 68.3 KB | 29.6 KB | 56.7% |
| 228 | `static/apps/photobooth/assets/images/icons/logo_H2SN.jpg` | 1080x1284 → 1080x1284 | 42.9 KB | 19.2 KB | 55.2% |
| 229 | `static/apps/photobooth/assets/images/icons/no-bg-icon.png` | 2000x2000 → 2000x2000 | 218.0 KB | 94.1 KB | 56.9% |
| 230 | `static/apps/photobooth/assets/images/icons/frames/1.png` | 565x1600 → 565x1600 | 281.2 KB | 26.3 KB | 90.7% |
| 231 | `static/apps/photobooth/assets/images/icons/frames/10.png` | 565x1600 → 565x1600 | 580.3 KB | 83.1 KB | 85.7% |
| 232 | `static/apps/photobooth/assets/images/icons/frames/11.png` | 565x1600 → 565x1600 | 750.0 KB | 108.8 KB | 85.5% |
| 233 | `static/apps/photobooth/assets/images/icons/frames/12.png` | 565x1600 → 565x1600 | 775.3 KB | 121.7 KB | 84.3% |
| 234 | `static/apps/photobooth/assets/images/icons/frames/13.png` | 565x1600 → 565x1600 | 336.6 KB | 38.6 KB | 88.5% |
| 235 | `static/apps/photobooth/assets/images/icons/frames/14.png` | 565x1600 → 565x1600 | 419.4 KB | 42.2 KB | 90.0% |
| 236 | `static/apps/photobooth/assets/images/icons/frames/15.png` | 565x1600 → 565x1600 | 429.6 KB | 36.4 KB | 91.5% |
| 237 | `static/apps/photobooth/assets/images/icons/frames/16.png` | 565x1600 → 565x1600 | 783.9 KB | 115.3 KB | 85.3% |
| 238 | `static/apps/photobooth/assets/images/icons/frames/17.png` | 565x1600 → 565x1600 | 683.7 KB | 106.5 KB | 84.4% |
| 239 | `static/apps/photobooth/assets/images/icons/frames/18.png` | 565x1600 → 565x1600 | 636.8 KB | 84.2 KB | 86.8% |
| 240 | `static/apps/photobooth/assets/images/icons/frames/19.png` | 565x1600 → 565x1600 | 548.6 KB | 60.2 KB | 89.0% |
| 241 | `static/apps/photobooth/assets/images/icons/frames/2.png` | 565x1600 → 565x1600 | 222.0 KB | 22.5 KB | 89.9% |
| 242 | `static/apps/photobooth/assets/images/icons/frames/20.png` | 565x1600 → 565x1600 | 742.5 KB | 114.5 KB | 84.6% |
| 243 | `static/apps/photobooth/assets/images/icons/frames/21.png` | 565x1600 → 565x1600 | 132.1 KB | 18.8 KB | 85.7% |
| 244 | `static/apps/photobooth/assets/images/icons/frames/3.png` | 565x1600 → 565x1600 | 114.7 KB | 27.2 KB | 76.3% |
| 245 | `static/apps/photobooth/assets/images/icons/frames/4.png` | 565x1600 → 565x1600 | 286.9 KB | 25.6 KB | 91.1% |
| 246 | `static/apps/photobooth/assets/images/icons/frames/5.png` | 565x1600 → 565x1600 | 487.3 KB | 50.2 KB | 89.7% |
| 247 | `static/apps/photobooth/assets/images/icons/frames/6.png` | 565x1600 → 565x1600 | 524.6 KB | 60.3 KB | 88.5% |
| 248 | `static/apps/photobooth/assets/images/icons/frames/7.png` | 565x1600 → 565x1600 | 526.5 KB | 80.3 KB | 84.8% |
| 249 | `static/apps/photobooth/assets/images/icons/frames/8.png` | 565x1600 → 565x1600 | 107.0 KB | 15.5 KB | 85.5% |
| 250 | `static/apps/photobooth/assets/images/icons/frames/9.png` | 565x1600 → 565x1600 | 491.5 KB | 56.8 KB | 88.5% |
