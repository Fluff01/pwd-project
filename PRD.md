# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## APOLLO CLOTHING CO. — Luxury Fashion E-Commerce Platform

- *Versi Dokumen:* 2.0 (Final Production Spec)
- *Nama Brand:* APOLLO / APOLLO CLOTHING CO.
- *Konsep Utama:* Classical Luxury Streetwear & Elevated Essentials
- *Arah Estetika:* Perpaduan Quiet Luxury (ketenangan ruang kosong, proporsi presisi, dan elegansi abadi khas *Hermès) dengan *Classical Artistry (kontras dramatis, referensi seni patung Yunani-Romawi, dan editorial storytelling khas *Gucci*).

---

## 1. Visi Produk & Tujuan
Membangun website e-commerce butik digital kelas atas untuk brand *APOLLO CLOTHING CO.* yang terasa seperti galeri mode internasional—bukan toko online massal dan bukan template Bootstrap standar. Website harus mampu menonjolkan detail fisik produk (craftsmanship), filosofi brand, serta menyediakan pengalaman belanja interaktif yang mulus dari pemilihan varian hingga checkout.

---

## 2. Protokol Eksekusi Agent & Tech Stack (WAJIB)
Agent *wajib* mengikuti aturan berikut sebelum dan selama menulis kode:
1. *Dokumen Acuan:* Baca dan patuhi seluruh instruksi di AGENTS.md dan BRAND.md.
2. *Pemanfaatan Skill:* Gunakan skill aktif (ui-ux-pro-max, frontend-design, design-system, ui-styling) untuk arsitektur visual, proporsi grid, dan tipografi, *lalu terapkan 100% menggunakan Bootstrap 5 + Custom CSS*.
3. *Framework Wajib:* *Bootstrap 5.3* (melalui CDN resmi CSS & JS Bundle) untuk seluruh sistem responsive grid (container, row, col-*), Navbar, Modal, Offcanvas, Tabs, dan Accordion.
4. *Larangan Mutlak:* Dilarang menggunakan Tailwind CSS atau framework CSS lain.
5. *Custom Luxury Override:* Wajib membuat css/style.css yang dimuat setelah Bootstrap CSS guna menimpa seluruh gaya bawaan Bootstrap (warna biru primary, sudut bulat besar, shadow berat, dan font default).
6. *Interaktivitas:* Vanilla JavaScript (js/script.js) yang bersih, terstruktur, dan bebas console error.
7. *Aset Gambar Lokal:* Cek folder images/ terlebih dahulu. Prioritaskan foto asli produk APOLLO yang tersedia di folder tersebut. Jika ada slot foto yang belum memiliki file lokal, gunakan placeholder visual bernuansa editorial luxury yang serasi dan tidak pecah.

---

## 3. Sistem Desain & Arsitektur Visual

### 3.1. Palet Warna (:root CSS Custom Properties)
| Token CSS | Nama Warna | Kode Hex | Fungsi Utama |
| :--- | :--- | :--- | :--- |
| --bg-alabaster | Warm Cream / Alabaster | #F3EFEA | Latar belakang utama area terang (katalog, detail) |
| --bg-stone | Soft Stone | #E6DFD5 | Surface kartu, kotak info, dan panel sekunder terang |
| --bg-obsidian | Deep Obsidian | #121110 | Latar Hero editorial, bagian The Maison, dan Footer |
| --bg-charcoal | Washed Charcoal | #262523 | Surface sekunder di area gelap |
| --text-dark | Deep Espresso | #161514 | Teks utama di latar terang |
| --text-light | Ivory White | #F3EFEA | Teks utama di latar gelap |
| --text-muted | Warm Taupe | #7A736A | Teks deskripsi, label kecil, metadata |
| --accent-gold | Antique Gold / Bronze | #B39362 | Aksen sangat hemat: simbol bintang 8 sudut, garis tipis, hover |
| --border-light | Hairline Sand | #D8D0C5 | Garis pemisah 1px di latar terang |
| --border-dark | Hairline Charcoal | #2E2C29 | Garis pemisah 1px di latar gelap |

### 3.2. Sistem Tipografi (Google Fonts)
| Elemen | Font Family | Karakteristik |
| :--- | :--- | :--- |
| *Wordmark & Judul Besar* | Cinzel atau Cormorant Garamond | Weight 400–500, uppercase, letter-spacing: 0.16em – 0.24em |
| *Editorial Quote* | Cormorant Garamond (Italic) | Ukuran lega, kontras elegan untuk filosofi brand |
| *Navigasi, Label, Tombol, Body* | Plus Jakarta Sans atau Inter | Weight 300–400; label & tombol uppercase dengan letter-spacing: 0.14em |

### 3.3. Aturan Anti-AI-Slop & Ciri Khas Luxury UI
- *Simbol Brand:* Ikon bintang 8 sudut tipis (SVG custom) wajib hadir di bawah wordmark APOLLO dan sebagai pemisah dekoratif halus antar-section.
- *Geometri Tegas:* Gunakan border-radius: 0px (atau maksimal 2px) pada tombol, kartu, input, dan modal.
- *Tanpa Shadow Murahan:* Dilarang menggunakan drop shadow tebal. Gunakan kontras blok warna (Obsidian vs Cream) dan garis tipis 1px.
- *Copywriting Eksklusif:* Tenang, puitis, dan elegan. Dilarang keras menampilkan badge promo massal ("DISKON 50%", "BEST SELLER!", "FLASH SALE"), timer hitung mundur, atau emoji.
- *Animasi Halus:* Transisi CSS lambat dan elegan (0.4s – 0.6s cubic-bezier(0.22, 1, 0.36, 1)) untuk efek zoom gambar dan hover tautan.

---

## 4. Arsitektur Halaman & Pemetaan Komponen Bootstrap 5

### 4.1. Header Minimalis Sticky (Bootstrap Navbar + Offcanvas Mobile)
- *Struktur 3 Kolom Simetris:*
  - *Kiri:* Collection, Craftsmanship, Fit Guide, The Maison
  - *Tengah:* Wordmark APOLLO + ikon bintang 8 sudut SVG (kembali ke atas halaman)
  - *Kanan:* Ikon minimalis Search, Size Guide, dan Bag (0) dengan counter dinamis.
- *Perilaku Scroll:* Transparan di atas Hero Section (teks putih gading), lalu bertransisi halus menjadi latar solid (#121110 atau #F3EFEA dengan garis bawah 1px) saat halaman di-scroll.
- *Versi Mobile:* Menu samping menggunakan *Bootstrap Offcanvas* dari kiri yang bersih dan lega.

### 4.2. Full-Screen Editorial Hero (100vh)
- Latar gelap dramatis (#121110) dengan foto editorial model mengenakan kaos *APOLLO* berlatar pilar/arsitektur batu klasik.
- Overlay gradasi tipis yang menjaga keterbacaan teks tanpa menutupi detail foto.
- Konten teks rata kiri atau tengah bergaya majalah:
  - Eyebrow kecil: COLLECTION 01 — CLASSICAL ESSENTIALS
  - Judul utama: APOLLO + ikon bintang 8 sudut
  - Subjudul / Tagline: "Light Guides Those Who Seek More."
  - CTA Minimalis: Tombol garis tipis / bergaris bawah DISCOVER THE COLLECTION (smooth scroll ke katalog).

### 4.3. Manifesto Strip (Pernyataan Singkat)
- Pita tipis berlatar Warm Cream (#F3EFEA) dengan garis pembatas 1px atas-bawah.
- Menampilkan kalimat singkat bergaya serif italic: "God of Light, Music and Truth — Crafted as Modern Relics."

### 4.4. Katalog Koleksi Utama (Bootstrap Grid + Filter + Interactive Cards)
- Judul section: THE COLLECTION disertai filter minimalis bergaris bawah (All, Oversized Tees, Outerwear & Essentials, serta filter warna Cream, Charcoal, Black).
- *Desain Kartu Produk (Tanpa Kotak Border Tebal):*
  - Rasio gambar potret editorial (3:4 atau 4:5) dengan latar studio netral.
  - *Fitur Front / Back Switch:* Pengguna dapat mengklik tombol kecil FRONT / BACK (atau efek hover halus) untuk melihat sablon depan minimalis dan grafis patung Dewa Apollo di bagian belakang.
  - *Color Swatches:* Titik warna kecil presisi (Cream, Charcoal, Black) yang bisa diklik untuk mengganti preview warna.
  - Informasi rapi di bawah foto: Nama produk, keterangan kain singkat, harga dalam format Rupiah (Rp), dan tombol muncul halus QUICK VIEW + ADD TO BAG.

### 4.5. The Atelier — Craftsmanship & Micro-Details (Bootstrap 4-Col Grid)
- Menampilkan 4 foto close-up detail pengerjaan fisik APOLLO secara simetris:
  1. DETAIL SABLON DEPAN — Wordmark APOLLO dan simbol bintang 8 sudut presisi.
  2. DETAIL SABLON BELAKANG — Grafis artistik patung klasik Apollo & kutipan filosofis beresolusi tinggi.
  3. DETAIL LABEL DALAM — Printed inner neck label yang rata dan nyaman di kulit.
  4. DETAIL TAG SAMPING — Woven side tag hitam matte dengan bordir bintang 8 sudut.
- Di bawahnya terdapat 3 pilar material dengan ikon line-art tipis (SVG):
  - 100% Cotton Premium (Heavyweight combed cotton terstruktur)
  - Breathable & Comfortable (Sirkulasi udara optimal untuk iklim tropis)
  - High Quality Print (Tinta presisi tinggi yang menyatu dengan serat kain)

### 4.6. Panduan Siluet & Ukuran — Oversized Fit (Bootstrap Grid + Table)
- Bagian editorial khusus bertajuk OVERSIZED FIT — ARCHITECTURAL DRAPE.
- Menampilkan 3 sudut foto siluet (tampak *Depan, **Samping, dan **Belakang) untuk memperlihatkan jatuhnya bahu (*drop shoulder) dan proporsi lengan.
- Disertai tabel ukuran minimalis (menggunakan .table Bootstrap yang di-override menjadi garis tipis transparan) untuk ukuran S, M, L, XL (Lebar Dada, Panjang Baju, Panjang Lengan dalam cm).

### 4.7. The Maison — Filosofi & Cerita Brand (Bootstrap Split 2-Col, Dark Section)
- Latar Deep Obsidian (#121110) dengan kontras tinggi ala kampanye Gucci & Hermès.
- Kolom kiri/kanan menampilkan visual patung marmer klasik Apollo dengan pencahayaan dramatis; kolom sebelahnya memuat narasi singkat:
  - Eyebrow: THE MAISON
  - Quote utama: "The sun rises not only to light the world, but to remind us that there is still beauty in every tomorrow."
  - Deskripsi singkat mengenai filosofi *APOLLO CLOTHING CO. — More Than Just Clothes.*

### 4.8. Editorial Lookbook Gallery (Bootstrap Asymmetric Grid)
- Galeri visual bergaya katalog high-fashion dengan kombinasi kolom asimetris (col-lg-7 & col-lg-5, diikuti baris selang-seling).
- Efek zoom lambat (transform: scale(1.03)) saat di-hover dan caption editorial kecil di sudut bawah.

### 4.9. Footer Mewah Minimalis (Bootstrap Grid, Dark Section)
- Latar #121110 dengan garis pemisah #2E2C29.
- Baris atas: Wordmark besar APOLLO CLOTHING CO. + simbol bintang + tagline "More Than Just Clothes."
- Kolom navigasi rapi:
  - COLLECTIONS (God of Light Tee, Classical Essentials, Lookbook)
  - CLIENT SERVICES (Size Guide, Care Instructions, Shipping & Returns, Contact Atelier)
  - THE MAISON (Philosophy, Craftsmanship, Authenticity)
  - PRIVATE NEWSLETTER (Input email bergaris bawah tipis tanpa kotak kaku + tombol panah/teks SUBSCRIBE dengan notifikasi sukses halus).
- Baris paling bawah: Hak cipta © 2026 APOLLO CLOTHING CO. All Rights Reserved.

---

## 5. Spesifikasi Fitur E-Commerce Interaktif

1. *Quick View Product (Bootstrap Modal):*
   - Terbuka saat pengguna mengklik kartu produk atau tombol Quick View.
   - Menampilkan galeri foto (dengan toggle Front / Back), nama produk, harga (Rp), deskripsi material, pilihan warna interaktif (Cream, Charcoal, Black), pilihan ukuran (S, M, L, XL), tautan ke Size Guide, kontrol jumlah (- / +), dan tombol utama ADD TO BAG.
   - Menampilkan notifikasi halus (toast minimalis bergaya luxury) saat barang masuk keranjang.
2. *Shopping Bag / Keranjang Belanja (Bootstrap Offcanvas — slide dari kanan):*
   - Menampilkan daftar produk lengkap (thumbnail, nama, warna, ukuran, harga satuan).
   - Mendukung ubah kuantitas (+ / -), hapus item, serta perhitungan *Subtotal otomatis* dalam format Rupiah (Rp 485.000).
   - Data tersimpan di localStorage sehingga tidak hilang saat halaman di-refresh.
   - Tampilan Empty State yang elegan jika keranjang masih kosong.
   - Tombol PROCEED TO CHECKOUT untuk melanjutkan ke ringkasan pesanan.
3. *Boutique Checkout Summary (Bootstrap Modal):*
   - Menampilkan ringkasan seluruh item yang dipesan + total akhir.
   - Form data pengiriman bersih (Nama Lengkap, Nomor WhatsApp, Alamat Pengiriman, Metode Pembayaran simulasi).
   - Saat disubmit, menampilkan layar konfirmasi pesanan elegan lengkap dengan nomor pesanan unik (misal: APL-2026-8841) dan mereset keranjang secara otomatis.
4. *Live Search Overlay (Bootstrap Modal):*
   - Input pencarian minimalis bergaris bawah dengan hasil real-time berdasarkan nama produk, kategori, atau warna.
5. *Size Guide (Bootstrap Modal):*
   - Dapat dibuka dari Navbar maupun dari dalam Quick View Modal agar pengguna mudah membandingkan ukuran sebelum membeli.

---

## 6. Katalog Data Produk Awal (Product Data Schema)
Gunakan data realistis berikut di js/script.js agar tampilan butik penuh dan autentik:

| ID | Nama Produk | Kategori | Varian Warna | Harga (IDR) | Highlight Material |
| :--- | :--- | :--- | :--- | :--- | :--- |
| APL-01 | *APOLLO "God of Light" Oversized Tee — Cream* | Oversized Tees | Cream | Rp 485.000 | 100% Heavyweight Cotton 240gsm, Classical Back Print |
| APL-02 | *APOLLO "God of Light" Oversized Tee — Charcoal* | Oversized Tees | Charcoal | Rp 485.000 | 100% Washed Heavyweight Cotton 240gsm, Matte Finish |
| APL-03 | *APOLLO "God of Light" Oversized Tee — Black* | Oversized Tees | Black | Rp 485.000 | 100% Deep Obsidian Cotton 240gsm, High-Definition Print |
| APL-04 | *APOLLO "Marble Silhouette" Boxy Tee* | Oversized Tees | Cream, Black | Rp 520.000 | Heavyweight Combed Cotton, Embroidered Starburst |
| APL-05 | *APOLLO "Solstice" Heavyweight Hoodie* | Outerwear & Essentials | Charcoal, Black | Rp 1.150.000 | 420gsm French Terry Cotton, Drop-Shoulder Cut |
| APL-06 | *APOLLO "Atrium" Pleated Wide Trousers* | Outerwear & Essentials | Black, Charcoal | Rp 980.000 | Structured Cotton Twill, Tailored Relaxed Drape |

(Catatan: Produk APL-01, APL-02, dan APL-03 adalah bintang utama katalog dan wajib tampil di baris pertama).

---

## 7. Struktur Folder Proyek
```text
pwd projek/
├── index.html          # Halaman utama e-commerce APOLLO (semantik HTML5 + Bootstrap 5)
├── css/
│   └── style.css       # Custom luxury design system & Bootstrap 5 overrides
├── js/
│   └── script.js       # Data katalog, filter, Front/Back toggle, Quick View, Cart, Search, Checkout
├── images/             # Folder aset foto asli produk APOLLO
├── AGENTS.md           # Aturan engineering & desain anti-AI-slop
├── BRAND.md            # Identitas visual & copywriting APOLLO
└── PRD.md              # Dokumen spesifikasi produk ini
```
