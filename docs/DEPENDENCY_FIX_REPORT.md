# LAPORAN AUDIT & PERBAIKAN KONFLIK DEPENDENCY — SVELTEKIT 3

**Proyek:** `porto_hisyam`  
**Tanggal:** 1 Desember 2026  
**Status Akhir:** 🟢 **SELESAI & TERVERIFIKASI (0 Dependency Errors, 0 TypeScript Errors, Build Sukses)**

---

## 1. Root Cause Sebenarnya

1. **Konflik Peer Dependency Opsional pada `runed@0.35.1`:**
   - Project menggunakan `@sveltejs/kit@3.2.0` (`^3.0.0`), Svelte 5 (`^5.57.2`), Vite 8 (`^8.3.0`), `@sveltejs/adapter-auto@8.0.1`, `bits-ui@2.21.0`, dan `shadcn-svelte@1.8.1`.
   - `bits-ui@2.21.0` dan `svelte-toolbelt@0.10.7` (dependensi internal `bits-ui`) sama-sama bergantung pada `runed@"^0.35.1"`.
   - Pada `runed@0.35.1`, deklarasi `peerDependencies` adalah:
     ```json
     "peerDependencies": {
       "svelte": "^5.7.0",
       "@sveltejs/kit": "^2.21.0"
     },
     "peerDependenciesMeta": {
       "@sveltejs/kit": { "optional": true }
     }
     ```
   - Karena `@sveltejs/kit` ditandai sebagai **optional peer dependency** yang masih menunjuk `^2.21.0`, `npm list` menandai `@sveltejs/kit@3.2.0` sebagai `invalid` (`ELSPROBLEMS`) walaupun aplikasi tetap bisa berjalan.
   - Hasil inspeksi kode `node_modules/bits-ui/dist/` dan `node_modules/svelte-toolbelt/dist/` mengonfirmasi bahwa keduanya **hanya mengimpor 6 utilitas Svelte Runes** dari `runed`:
     `Context`, `watch`, `useDebounce`, `Previous`, `IsMounted`, dan `ElementSize` — tidak ada yang memakai fitur khusus SvelteKit 2 dari `runed`.

2. **Temuan Tambahan Saat Regression Check (`src/lib/server/cloudinary.ts`):**
   - `src/lib/server/cloudinary.ts` masih mengimpor variabel environment dari `$env/static/private` (yang sudah dihapus di SvelteKit 3), sehingga `npm run check` gagal dengan `Cannot find module '$env/static/private'`.

---

## 2. Dependency yang Bermasalah

| Package | Versi Sebelumnya | Sumber / Parent | Masalah | Sifat Konflik |
|---|---|---|---|---|
| `runed` | `0.35.1` | `bits-ui@2.21.0`, `svelte-toolbelt@0.10.7` | `peerDependencies["@sveltejs/kit"]` masih `^2.21.0` | Optional peer dependency mismatch dengan `@sveltejs/kit@3.2.0` |

Tidak ditemukan package lain pada project yang mewajibkan SvelteKit 2 secara langsung (`bits-ui@2.21.0`, `svelte-toolbelt@0.10.7`, `shadcn-svelte@1.8.1`, dan `@sveltejs/adapter-auto@8.0.1` semuanya kompatibel dengan Svelte 5 & SvelteKit 3).

---

## 3. Perubahan Package yang Dilakukan

- **Pada `package.json`:**
  Menambahkan konfigurasi `overrides` resmi npm tanpa mengubah/men-downgrade framework utama:
  ```json
  "overrides": {
    "runed": "^0.38.0"
  }
  ```
- **Pada `package-lock.json`:**
  Diperbarui secara otomatis dan konsisten melalui perintah standar `npm install` (tanpa `--force` dan tanpa `--legacy-peer-deps`).
- **Pada `src/lib/server/cloudinary.ts`:**
  Menyesuaikan pembacaan `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, dan `CLOUDINARY_API_SECRET` ke `process.env` dengan fallback `process.loadEnvFile?.('.env')` agar kompatibel dengan SvelteKit 3.

---

## 4. Alasan Pemilihan Versi (`runed@^0.38.0`)

Hasil pengecekan registry npm untuk `runed` (`0.35.1`, `0.36.0`, `0.37.0`, `0.37.1`, `0.38.0`):
- `runed@0.35.1` – `0.37.1` masih mendeklarasikan `"@sveltejs/kit": "^2.21.0"`.
- **`runed@0.38.0`** secara resmi memperbarui `peerDependencies` menjadi:
  ```json
  {
    "zod": "^4.1.0",
    "svelte": "^5.7.0",
    "@sveltejs/kit": "^3.0.0"
  }
  ```
  dengan `zod` dan `@sveltejs/kit` berstatus `optional: true`.
- Menggunakan `overrides.runed = "^0.38.0"` memungkinkan `bits-ui@2.21.0` dan `svelte-toolbelt@0.10.7` berbagi satu instance `runed@0.38.0` (*deduped*) sambil mempertahankan **Svelte 5, SvelteKit 3.2.0, Vite 8, Tailwind CSS 4, Adapter Auto 8.0.1, Bits UI 2.21.0, dan shadcn-svelte 1.8.1**.

---

## 5. Hasil `npm list bits-ui runed @sveltejs/kit @sveltejs/adapter-auto`

Setelah `npm install`:
```text
porto-hisyam@0.0.1 /var/www/html/porto_hisyam
├─┬ @sveltejs/adapter-auto@8.0.1
│ └── @sveltejs/kit@3.2.0 deduped
├── @sveltejs/kit@3.2.0
└─┬ bits-ui@2.21.0
  ├─┬ runed@0.38.0
  │ └── @sveltejs/kit@3.2.0 deduped
  └─┬ svelte-toolbelt@0.10.7
    └── runed@0.38.0 deduped
```
**Exit code:** `0` — **0 `invalid`**, **0 `ELSPROBLEMS`**.

---

## 6. Hasil `npm run check`

Perintah: `npm run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`)
```text
Loading svelte-check in workspace: /var/www/html/porto_hisyam
Getting Svelte diagnostics...

svelte-check found 0 errors and 0 warnings
```
**Exit code:** `0`.

---

## 7. Hasil `npm run build`

Perintah: `npm run build` (`vite build`)
- Client & SSR production build selesai dalam `14.01s`.
- Service Worker (`service-worker.js` `24.75 kB`, gzip `4.93 kB`) selesai dalam `2.29s`.
- **Exit code:** `0`.

---

## 8. Potensi Risiko atau Masalah yang Belum Terselesaikan

1. **Override lintas minor (`0.35.1` → `0.38.0`):**
   - `bits-ui@2.21.0` dan `svelte-toolbelt@0.10.7` mendeklarasikan `"runed": "^0.35.1"` (rentang SemVer `< 0.36.0`). Penggunaan `overrides` memaksa resolusi ke `0.38.0`.
   - Risikonya sangat rendah karena 6 API yang dipakai (`Context`, `watch`, `useDebounce`, `Previous`, `IsMounted`, `ElementSize`) kompatibel dan telah lolos `svelte-check` serta `vite build`.
   - Jika nanti `bits-ui` merilis versi baru yang secara native memperbarui dependensinya ke `runed@^0.38.0`, entri `overrides.runed` di `package.json` dapat dihapus.
2. **Jangan menimpa `src/lib/server/cloudinary.ts` dengan `$env/static/private`:**
   - Pastikan editor/IDE tidak menyimpan ulang versi lama `$env/static/private` karena SvelteKit 3 sudah menghapus modul tersebut.

