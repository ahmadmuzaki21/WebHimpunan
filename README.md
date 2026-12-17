# HIMAFORTIC - Official Landing Page

Landing page satu halaman (*single-page landing page*) resmi untuk **HIMAFORTIC (Himpunan Mahasiswa Informatika Universitas Nahdlatul Ulama Al Ghazali Cilacap)**. Dibangun dengan tema gelap modern (*dark mode*), tipografi tajam, dan interaktivitas responsif berbasis React, Tailwind CSS, dan Swiper.

---

## 🚀 Fitur Utama & Struktur Halaman

1. **Navbar Sticky**:
   - Efek transisi ukuran dan latar navy semi-transparan dengan *backdrop blur* saat digulir (>20px).
   - Penanda menu aktif otomatis bergaris bawah cyan via `IntersectionObserver`.
   - Navigasi mulus (*smooth scroll*) dengan offset judul.
   - Menu *flyout hamburger* ramah sentuhan di perangkat *mobile* & *tablet* (tertutup saat klik tautan, tekan `Esc`, atau klik luar).
2. **Hero Section**:
   - Efek mengetik otomatis (*typewriter hook*) pada judul "Selamat Datang Di HIMAFORTIC" dengan sorotan cyan dan kursor kuning berkedip.
   - Tombol utama pil kuning (*scroll* ke Visi & Misi) dan tombol outline (*mailto* ke email resmi).
   - Indikator gulir halus ke bawah (*fades out* saat di-*scroll*).
3. **Visi & Misi**:
   - Dua kartu berdampingan: Paragraf visi dan 5 poin misi bernomor `01`–`05` dengan penanda kuning.
4. **Struktur Organisasi (6 Kartu)**:
   - Carousel *Coverflow* interaktif (geser/drag/swipe) tanpa loop:
     1. **BPH** (Badan Pengurus Harian)
     2. **Divisi Eksos**
     3. **Divisi PSDM**
     4. **Divisi Tekwan**
     5. **Divisi Kominfo**
     6. **Divisi Ekraf**
   - Kartu tengah lebih besar, terang, dan berbayang aksen; kartu samping lebih kecil dan redup (opacity).
   - Kontrol sejajar dalam satu baris di tengah: tombol panah kiri (min 44x44px), titik indikator memanjang, dan panah kanan.
   - Label dinamis "KENALI LEBIH DALAM" dan judul "Tentang BPH" atau "Tentang Divisi {nama}".
5. **Frame Divisi Terpadu**:
   - **Detail Divisi**:
     - **BPH**: 4 kartu pimpinan (Ketua, Wakil Ketua, Sekretaris, Bendahara) dengan posisi foto bergantian kiri-kanan pada desktop dan daftar wewenang/peran 2 kolom bercentang.
     - **Divisi Lain**: Kartu profil divisi dengan judul, deskripsi, serta foto dan nama Ketua Divisi di sisi kanan (tanpa baris departemen).
   - **Anggota Divisi**:
     - Grid foto anggota potret (2 kolom mobile, 3 kolom tablet, 4 kolom desktop) dengan kata pertama nama disorot aksen cyan dan jabatan di bawahnya.
     - Disembunyikan otomatis untuk BPH.
   - **Program Kerja Unggulan**:
     - Kartu lebar berlatar foto kegiatan penuh dengan crossfade gambar halus.
     - Sisi kiri: label pemilik program (tanpa awalan "Dept."), judul program, penanggung jawab, deskripsi, dan tombol "Lihat Program".
     - Sisi kanan: deretan thumbnail program (border kuning untuk program aktif, bisa digulir horizontal untuk divisi dengan banyak program seperti BPH), indikator progres "Program Kerja n/total", dan tombol panah bulat kuning.
     - Indeks kembali otomatis ke program 1 saat divisi berganti.
6. **Dokumentasi**:
   - Carousel foto dokumentasi kegiatan berformat *coverflow* dengan keterangan tanggal, judul, dan subjudul kegiatan.
7. **Footer & Back to Top**:
   - Identitas lengkap, navigasi cepat, kontak resmi (email, kampus UNUGHA, situs web), dan ikon inline SVG Instagram serta TikTok.
   - Tombol mengambang bulat kuning di kanan bawah untuk kembali ke atas halaman dengan halus.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/) (JavaScript)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) dengan custom color tokens
- **Carousel**: [Swiper](https://swiperjs.com/) (Modules: `EffectCoverflow`, `Navigation`)
- **Icons**: [Lucide React](https://lucide.dev/) + Inline SVG untuk Instagram & TikTok
- **Font**: Inter (Google Fonts)

---

## 💻 Panduan Menjalankan Proyek

### 1. Instalasi Dependensi
```bash
npm install
```

### 2. Menjalankan Server Pengembangan (Dev)
```bash
npm run dev
```
Buka browser di alamat yang muncul di terminal (biasanya `http://localhost:5173`).

### 3. Build untuk Produksi
```bash
npm run build
```
Hasil build statis yang siap di-hosting akan tersimpan di folder `dist/`.

### 4. Pratinjau Build Lokal
```bash
npm run preview
```

---

## 📸 Panduan Mengganti Foto Placeholder ke Foto Asli

Seluruh foto saat ini menggunakan gambar vektor SVG lokal berformat tajam dan ringan yang berada di direktori `public/images/`.

Sistem dirancang agar Anda dapat mengganti seluruh foto placeholder ke foto asli secara instan **tanpa mengubah path file di data satu per satu**:

### Langkah Mengganti Foto:
1. **Siapkan Foto Asli** dengan format **WebP** (rasio potret 3:4 untuk anggota, 4:5 untuk kartu divisi, 16:9 untuk program).
2. **Beri Nama File Sama Persis** dengan slug placeholder yang bersangkutan:
   - **Foto Anggota (33 foto)**: simpan di `public/images/anggota/{slug}.png` (saat ini aktif memakai `.png`: `sobri-iqbal.png`, `farid-donovant.png`, dst.)
   - **Foto Kartu Divisi (6 foto)**: simpan di `public/images/divisi/{id}.png` (saat ini aktif memakai `.png`: `bph.png`, `eksos.png`, `psdm.png`, `tekwan.png`, `kominfo.png`, `ekraf.png`)
   - **Foto Program Kerja (14 foto)**: simpan di `public/images/program/{id}.svg` (atau `.png` / `.webp` / `.jpeg`)  
     *Contoh*: `pelantikan.svg`, `mushim.svg`, `sosialisasi-prodi-igts.jpeg`, `ldko.jpg`, dst.
3. **Ubah Ekstensi di Berkas Data**:
   Buka file `src/data/divisi.js` dan sesuaikan konstanta ekstensi di baris atas sesuai kebutuhan format:
   ```javascript
   export const FOTO_EXT = "svg"; // fallback / program
   export const FOTO_DIVISI_EXT = "png"; // untuk foto kartu divisi (.png)
   export const FOTO_ANGGOTA_EXT = "png"; // untuk foto anggota & pimpinan (.png)
   ```
4. **Selesai!** Seluruh kartu divisi, detail pimpinan, grid anggota, dan program kerja akan otomatis menampilkan foto asli. Jika ada berkas yang belum tersedia, komponen dilengkapi *fallback* otomatis.

---

## 📝 Panduan Mengganti Konten & Data Lain

Seluruh konten teks dipisahkan dari komponen tampilan dan dapat diperbarui langsung pada berkas di dalam folder `src/data/`:

| Berkas | Deskripsi Konten yang Dapat Diganti |
| :--- | :--- |
| `src/data/site.js` | Nama organisasi, slogan, email resmi, alamat kampus UNUGHA, tautan Instagram & TikTok. |
| `src/data/visiMisi.js` | Teks paragraf Visi resmi dan poin-poin Misi organisasi. |
| `src/data/divisi.js` | Data 6 divisi (BPH, Eksos, PSDM, Tekwan, Kominfo, Ekraf): nama, pimpinan, anggota, dan program kerja. |
| `src/data/dokumentasi.js` | Judul, tanggal, keterangan, dan tautan gambar kegiatan dokumentasi. |

---

## 🌐 Panduan Deployment

### Deploy ke Vercel
1. Unggah kode ke repositori GitHub / GitLab.
2. Buka dashboard [Vercel](https://vercel.com/) dan pilih **Add New Project**.
3. Hubungkan repositori proyek ini. Vercel akan otomatis mengenali Vite:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Klik **Deploy**. Website akan langsung aktif dalam hitungan detik.

### Deploy ke Netlify
1. Buka dashboard [Netlify](https://www.netlify.com/) dan pilih **Add new site > Import an existing project**.
2. Hubungkan ke repositori proyek:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. Klik **Deploy site**.

---

## 📄 Lisensi & Hak Cipta
© 2026 HIMAFORTIC - Himpunan Mahasiswa Informatika Universitas Nahdlatul Ulama Al Ghazali (UNUGHA) Cilacap.
