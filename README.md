# Kopi Bangsa — Profil & Katalog Interaktif UMKM Kopi Lokal Pekalongan

Website frontend statis multi-halaman untuk **Kopi Bangsa**, UMKM kopi lokal dan roastery yang berbasis di Jl. Kusuma Bangsa No. 27, Kel. Panjang Baru, Kec. Pekalongan Utara, Kota Pekalongan, Jawa Tengah 51141 (WhatsApp Admin: `0895380108669`).

## 1. Informasi Proyek & Target Pengguna
- **Topik Proyek:** Profil Usaha, Katalog Produk, Galeri Aktivitas, dan Simulasi Pemesanan UMKM Kopi Lokal.
- **Target Pengguna:** Penikmat kopi harian, mahasiswa, pekerja kantoran di Kota Pekalongan, serta pembeli luar kota yang mencari biji kopi sangrai Nusantara dan paket seduh rumahan.
- **Tujuan:** Menyajikan informasi produk secara interaktif (filter kategori, pencarian, pengurutan), menampilkan dokumentasi proses sangrai dan kedai, serta mempermudah penyusunan format pesanan simulasi ke WhatsApp admin.

## 2. Struktur Halaman & Folder
- `index.html` — **Beranda:** Hero pengenalan usaha, ringkasan nilai jual, dan kartu menu unggulan.
- `tentang.html` — **Profil / Tentang Kami:** Kisah pendirian oleh Lionel Messi & Mikail Sani, jejak langkah (2022–2026), dan komitmen kualitas bahan baku.
- `produk.html` — **Daftar Informasi / Katalog:** Katalog interaktif yang memuat data dari `data/products.json` dengan filter kategori, pencarian kata kunci, pengurutan, penyimpanan preferensi lokal, tabel ringkasan harga lengkap, dan FAQ.
- `galeri.html` — **Galeri & Detail:** Dokumentasi aktivitas sangrai, seduh manual V60, sajian menu, dan suasana kedai lengkap dengan modal detail interaktif.
- `kontak.html` — **Form Pemesanan Simulasi:** Informasi alamat, jam operasional, kontak WhatsApp resmi (`0895380108669`), dan formulir pemesanan dengan validasi aksesibel serta preview ringkasan pesanan.
- `css/style.css` — Custom CSS, *design tokens*, penyempurnaan estetika minimalis-elegan, dan animasi ringan yang menghormati `prefers-reduced-motion`.
- `js/` — `script.js` (praktikum P01–P08), `form.js` (validasi form kontak), dan `catalog-api.js` (fetch JSON, filter, pencarian, pengurutan, serta `localStorage`).
- `data/products.json` — Sumber data produk katalog dalam format JSON.
- `assets/images/` — Dokumentasi foto produk dan suasana kedai Kopi Bangsa.

## 3. Cara Menjalankan
1. **Secara Lokal:** Buka folder proyek di VS Code, klik kanan pada `index.html`, lalu pilih **Open with Live Server** (atau jalankan server statis lokal lain pada port HTTP agar `fetch("data/products.json")` berjalan tanpa hambatan CORS).
2. **Secara Online:** Akses langsung melalui **Live URL GitHub Pages** pada tautan di bagian publikasi di bawah.

## 4. Fondasi P01–P08 & Pengembangan P09–P15
Proyek akhir ini melanjutkan fondasi dari praktikum P01–P08 pada repository yang sama dengan tetap mempertahankan file praktikum (`js/script.js` dan `js/form.js`):
- **P01–P08 (Fondasi):** Struktur HTML5 semantik, custom CSS & design token (`css/style.css`), layout responsif Flexbox/Grid + Bootstrap 5, serta skrip dasar praktikum.
- **P09–P11 (Model Data & DOM):** Pemodelan data produk pada `data/products.json`, rendering kartu produk dinamis (`js/catalog-api.js`), filter kategori, pencarian real-time, pengurutan, dan *empty state*.
- **P12 (Validasi Form & Penyimpanan Lokal):** Validasi menggunakan Constraint Validation API dengan pesan error aksesibel dan fokus otomatis ke input invalid; penyimpanan preferensi kategori/urutan pengguna menggunakan `localStorage` + JSON (`try-catch`).
- **P13 (Asynchronous JSON & Fetch):** Pengambilan data `data/products.json` menggunakan `fetch()` dan `async/await` dengan pengecekan `response.ok` serta penanganan state *loading*, *success*, *empty*, dan *error*.
- **P14–P15 (Konsistensi Antarmuka, Estetika & QA):** Penyempurnaan gaya minimalis-elegan dan animasi ringan yang menghormati `prefers-reduced-motion`, penyeragaman navigasi/kontak resmi (`0895380108669`), serta pengujian lintas perangkat.

## 5. Ringkasan Pengujian (Quality Assurance)
- **Navigasi & Tautan:** Seluruh tautan antarhalaman, dropdown kategori, dan tombol pesan produk (`kontak.html?produk=...`) telah diuji dan berfungsi.
- **Responsive:** Diuji pada tampilan mobile (375px), tablet (768px), dan desktop (1280px+) tanpa *horizontal overflow*.
- **Aksesibilitas & Keyboard:** Setiap input form memiliki `<label>`, media memiliki atribut `alt`, tautan lewati konten (`skip-link`) tersedia, serta navigasi dan modal dapat diakses menggunakan keyboard (`Tab` / `Enter` / `Esc`).
- **Console:** Bebas dari error merah pada DevTools Console saat load awal maupun interaksi filter, pencarian, accordion, dan form.
- **Network & Storage:** Status `200 OK` saat memuat `data/products.json` serta seluruh aset statis, dan objek JSON preferensi non-sensitif (`kopibangsa_catalog_prefs_v1`) tersimpan rapi di `localStorage`.
- **Lighthouse:** Audit dasar dijalankan pada halaman utama dan katalog; kontras teks bagian hero serta atribut `alt` dan `loading="lazy"` pada gambar produk telah diperiksa dan dioptimalkan.

## 6. Keterbatasan Proyek & Sumber Aset
- **Keterbatasan:** Website berjalan sebagai frontend statis murni tanpa backend database atau payment gateway; formulir pemesanan menghasilkan ringkasan simulasi sisi klien untuk diteruskan secara manual ke WhatsApp (`0895380108669`).
- **Sumber Library & Aset:** Bootstrap 5.3.8 & Bootstrap Icons 1.11.3 (CDN jsDelivr), serta dokumentasi foto produk dan suasana kedai milik proyek Kopi Bangsa pada folder `assets/images/`.

## 7. Publikasi & Bukti Git
- **Repository GitHub:** https://github.com/mikasan2910-bot/website-umkm
- **Live URL GitHub Pages:** https://mikasan2910-bot.github.io/website-umkm/
- **Commit Hash Final:** *(759468c)*
