# PRD — bar.movie

> Dokumen kebutuhan produk dan konteks teknis untuk pengembangan `bar.movie`.
> Dokumen ini dibuat dari inspeksi implementasi repository saat ini, bukan dari
> wawancara pengguna atau spesifikasi bisnis eksternal. Bedakan bagian
> **Kondisi saat ini** dari **Rekomendasi**: rekomendasi belum menjadi fitur
> aplikasi dan tidak boleh diasumsikan telah disetujui sebagai kebutuhan bisnis.

## 1. Ringkasan dokumen

| Atribut | Nilai |
| --- | --- |
| Nama produk | bar.movie |
| Jenis produk | Aplikasi web katalog film dan simulasi pemesanan tiket bioskop |
| Status | Prototype / tugas praktikum; belum merupakan layanan transaksi nyata |
| Bahasa antarmuka | Bahasa Indonesia, dengan beberapa label navigasi/produk berbahasa Inggris |
| Platform | Web responsif, Single Page Application (SPA) |
| Pengguna utama | Pengunjung yang ingin melihat film dan mencoba alur pemilihan jadwal/kursi |
| Tujuan repository yang diketahui | Praktikum 9 Mata Kuliah Teknologi Web |
| Dokumen ini | PRD kontekstual untuk membantu pengembang dan AI memahami produk sebelum mengubahnya |

## 2. Ikhtisar produk

bar.movie adalah antarmuka bertema bioskop yang menampilkan trailer lokal,
daftar enam film/series, informasi detail, pilihan jam tayang, denah kursi,
halaman anggota VIP berbasis data API contoh, halaman informasi, dan formulir
kontak demonstrasi.

Pengunjung dapat membuka detail suatu film, memilih jam, memilih kursi yang
belum ditandai terisi, lalu menekan tombol ringkasan order. Aplikasi kemudian
menampilkan pesan konfirmasi tiket pada sisi klien. Saat ini **tidak ada akun,
server aplikasi, basis data, layanan pembayaran, pengiriman tiket, penguncian
kursi lintas pengguna, atau pengiriman pesan kontak**. Oleh sebab itu, produk
harus dipahami sebagai prototype interaktif dan sarana demonstrasi React,
bukan sistem pemesanan produksi.

### Pernyataan produk

> Memberi pengunjung demo bioskop yang mudah dijelajahi untuk melihat pilihan
> film dan memahami alur dasar pemilihan jadwal serta kursi melalui antarmuka
> web yang konsisten.

## 3. Latar belakang dan masalah

Repository berawal sebagai aplikasi React/Vite dan telah diarahkan menjadi
pengalaman katalog bioskop bernama bar.movie. Kebutuhan yang terlihat dari
implementasi adalah:

1. Menyediakan landing page dengan film unggulan dan trailer.
2. Memungkinkan pengunjung menjelajahi katalog dan menyaring film.
3. Menunjukkan detail film dan simulasi alur memilih waktu serta kursi.
4. Mendemonstrasikan routing client-side, komponen React, state, dan pengambilan
   data asinkron menggunakan `useEffect`.
5. Menyediakan halaman About, Contact, dan penanganan rute yang tidak ditemukan.

Implementasi saat ini memenuhi alur demonstrasi tersebut, tetapi beberapa
elemen UI (tombol order, e-ticket, kontak, data member) belum terhubung ke
layanan nyata. Kesenjangan ini penting dipertimbangkan setiap kali aplikasi
dikembangkan atau dipresentasikan.

## 4. Tujuan dan ukuran keberhasilan

### Tujuan produk saat ini

- Pengunjung dapat berpindah ke seluruh halaman utama menggunakan navigasi SPA.
- Pengunjung dapat melihat enam item katalog dan menemukan item dengan
  pencarian judul atau filter genre.
- Halaman detail menampilkan informasi film, empat jam tayang contoh, denah
  kursi, total harga simulasi, dan konfirmasi pada sisi klien.
- Halaman Members menampilkan sepuluh kursi dengan data yang diperoleh dari API
  publik contoh, termasuk status loading dan error.
- Tampilan mempertahankan identitas visual bar.movie pada halaman-halaman utama.

### Indikator keberhasilan fungsional (untuk QA)

1. Rute `/`, `/products`, `/products/:id`, `/users`, `/about`, dan `/contact`
   dapat dibuka; rute lain menampilkan halaman 404.
2. Katalog awal menampilkan enam film. Pencarian dan filter genre bekerja
   bersamaan dan hasil kosong memiliki pesan yang jelas.
3. ID film yang valid menampilkan detail film yang sesuai; ID tidak valid
   menampilkan keadaan film tidak ditemukan.
4. Kursi yang ditandai terisi tidak dapat dipilih. Jumlah kursi terpilih dan
   nilai total mengikuti jumlah kursi dan harga film.
5. API Members memiliki keadaan loading dan error yang dapat dipahami; setelah
   berhasil, menampilkan data yang diterima.
6. Form kontak mewajibkan nama, email, dan isi pesan pada validasi browser,
   lalu menampilkan konfirmasi demo setelah submit.

Ukuran di atas menguji perilaku yang ada dan tidak menyatakan bahwa transaksi
atau pengiriman data benar-benar berlangsung.

## 5. Batas ruang lingkup

### Termasuk dalam prototype saat ini

- Landing page dan trailer unggulan.
- Katalog film dengan pencarian teks dan filter genre.
- Halaman detail film berdasarkan parameter URL.
- Pilihan jam tayang dan kursi dalam satu denah studio contoh.
- Perhitungan harga ringkasan berdasarkan harga per kursi.
- Pesan konfirmasi simulasi pemesanan.
- Denah/member VIP dari JSONPlaceholder.
- Informasi platform, formulir kontak demo, navigasi bersama, footer, dan 404.
- Video lokal yang disimpan dalam folder `public`.

### Tidak termasuk / belum tersedia

- Pembuatan akun, login, profil pengguna, atau otorisasi.
- Data film, harga, jadwal, studio, dan kursi dari backend produk.
- Pemesanan yang disimpan atau dapat dipulihkan setelah halaman dimuat ulang.
- Reservasi kursi atomik, kedaluwarsa reservasi, atau pencegahan double-booking
  lintas pengguna/perangkat.
- Checkout, pembayaran, refund, pajak, biaya layanan, atau invoice.
- E-ticket sungguhan, kode QR, email/SMS, dan validasi tiket.
- Pengiriman form kontak ke server, email, CRM, atau layanan dukungan.
- Panel admin/CMS, manajemen katalog, analitik produk, atau lokalisasi penuh.
- Kebijakan/ketentuan bisnis seperti kota bioskop, tanggal tayang, mata uang
  alternatif, atau kebijakan pembatalan.

Jangan menampilkan atau mendeskripsikan fitur yang belum ada sebagai fakta
produk. Jika akan menambahkannya, sepakati kebutuhan dan integrasi terlebih
dahulu.

## 6. Pengguna dan kebutuhan

### Persona utama: calon penonton

- Ingin melihat film yang tersedia dan informasi dasarnya.
- Ingin mencari judul atau mempersempit katalog menurut genre.
- Ingin memahami simulasi pemilihan jadwal dan kursi sebelum memesan.
- Mengharapkan navigasi, status pilihan, harga, dan umpan balik yang jelas.

### Persona sekunder: pengunjung demo/evaluator

- Ingin melihat penggunaan React, React Router, state lokal, dan API eksternal.
- Membutuhkan setiap halaman dapat dicoba tanpa alur yang membingungkan.
- Memerlukan pembedaan jelas antara data contoh dan transaksi nyata.

### Kebutuhan admin/operator (belum didukung)

Belum ada peran admin atau kebutuhan operasional yang terimplementasi.
Pengelolaan film, jadwal, inventori kursi, dan pemesanan membutuhkan keputusan
produk serta sistem backend tersendiri.

## 7. Informasi arsitektur dan struktur aplikasi

### Teknologi yang terkonfirmasi

- React 19 dengan JavaScript dan JSX.
- Vite sebagai development server dan bundler.
- React Router DOM 7 untuk routing browser.
- Tailwind CSS 4 melalui plugin Vite.
- ESLint dengan aturan JavaScript, React Hooks, dan React Refresh.
- Google Fonts: Montserrat dan Plus Jakarta Sans (dimuat dari `index.html`).
- `BrowserRouter` membungkus aplikasi di `src/main.jsx`; `App.jsx` menentukan
  rute dan layout bersama.

Tidak ada backend atau framework pengujian yang terkonfigurasi dalam
`package.json` saat dokumen ini dibuat.

### Struktur source utama

```text
src/
  main.jsx                 Entry point; BrowserRouter dan global CSS
  App.jsx                  Definisi rute dan Layout dengan Navbar/Footer
  index.css                Tailwind dan aturan dasar global
  App.css                  Sisa stylesheet template Vite
  components/
    Navbar.jsx             Navigasi utama dan CTA Beli Tiket
    Footer.jsx             Footer dan tautan navigasi
    MovieCard.jsx          Kartu film reusable pada katalog
  pages/
    Home.jsx               Trailer unggulan dan spotlight katalog
    ProductList.jsx        Katalog, pencarian, filter genre
    ProductDetail.jsx      Detail film dan simulasi pemesanan
    UserAPI.jsx             Denah VIP dari JSONPlaceholder
    About.jsx              Penjelasan platform/praktikum
    Contact.jsx            Form kontak demo
    NotFound.jsx           Tampilan 404
public/
  *.mp4                    Video trailer lokal
```

### Konvensi visual

- Identitas produk menggunakan navy `#001b3a`, aksen emas `#dfb55b` / `#b88928`,
  latar putih, serta warna slate.
- Judul memakai Montserrat (`font-display`); teks utama memakai Plus Jakarta
  Sans.
- Elemen berulang menggunakan kartu bersudut bundar, border tipis, bayangan,
  label uppercase, dan rasio video 16:9.
- Styling komponen terutama memakai utility Tailwind langsung di JSX.
- Navigasi berlabel campuran: `Home`, `Movies`, `Members`, `About`, `Contact`;
  konten dan tindakan utama banyak memakai Bahasa Indonesia.

Pertahankan konsistensi ini ketika membuat halaman atau komponen baru kecuali
ada keputusan desain yang secara eksplisit mengubahnya.

## 8. Rute dan navigasi

Semua halaman dibungkus `Layout` yang memuat Navbar, area `<main>`, dan Footer.

| Rute | Halaman | Tujuan dan perilaku |
| --- | --- | --- |
| `/` | Home | Menampilkan dua trailer unggulan dan CTA menuju katalog/detail. |
| `/products` | Movies / katalog | Menampilkan enam film, pencarian, filter genre, serta empty state. |
| `/products/:id` | Detail film | Mengambil film berdasarkan ID dari daftar lokal, menampilkan detail dan simulasi booking. |
| `/users` | Members | Memuat data pengguna JSONPlaceholder dan memvisualisasikannya sebagai kursi VIP. |
| `/about` | About | Menjelaskan platform dan konsep teknis praktikum. |
| `/contact` | Contact | Form nama/email/pesan; submit hanya mengubah state lokal dan menampilkan konfirmasi. |
| `*` | 404 | Pesan rute tidak tersedia dan tautan kembali ke Home. |

Navbar memiliki CTA `Beli Tiket` menuju `/products`; footer mengulang tautan
halaman. Detail film juga menyediakan tautan katalog dan tombol kembali.

## 9. Kebutuhan fungsional terperinci

Prioritas pada tabel adalah interpretasi praktis untuk prototype, bukan
komitmen roadmap bisnis.

### FR-01 — Navigasi dan layout

- **Prioritas:** P0
- Aplikasi harus menggunakan URL browser untuk berpindah antarhalaman tanpa
  reload penuh ketika navigasi memakai tautan internal.
- Navbar menunjukkan item aktif melalui style `NavLink`.
- Halaman menggunakan layout bersama dan memiliki jalur kembali yang dapat
  dipahami.
- Rute yang tidak cocok harus menampilkan halaman 404, bukan halaman kosong.
- **Kriteria penerimaan:** seluruh rute yang terdaftar dapat dicapai dari
  navigasi atau tautan internal; rute tak dikenal menampilkan tombol Home.

### FR-02 — Beranda dan trailer unggulan

- **Prioritas:** P0
- Beranda menampilkan dua film unggulan: Avengers: Doomsday (ID 1) dan Superman
  (ID 2), masing-masing dengan video, judul, genre, rating, teks promosi, dan
  tautan ke detail.
- Banner spotlight mengarahkan pengguna ke katalog.
- Video unggulan diputar otomatis, berulang, muted, dan inline sesuai properti
  video saat ini; pemutaran dapat dibatasi browser/perangkat.
- **Kriteria penerimaan:** kartu unggulan menuju `/products/1` dan
  `/products/2`; CTA katalog menuju `/products`.

### FR-03 — Katalog, pencarian, dan filter

- **Prioritas:** P0
- Katalog berisi enam film dengan ID 1–6, harga dalam Rupiah, genre, rating,
  durasi, dan file video.
- Pencarian mencocokkan substring judul tanpa membedakan huruf besar/kecil.
- Filter genre yang tersedia: Semua, Action, Sci-Fi, Thriller, Drama.
- Pencarian dan filter diterapkan bersamaan.
- Bila hasil kosong, tampilkan pesan tidak ditemukan.
- Setiap kartu memiliki tautan `Pilih Jadwal & Kursi` menuju detail film.
- **Kriteria penerimaan:** mengosongkan pencarian dan memilih `Semua`
  menampilkan keenam item; kombinasi pencarian/filter hanya menampilkan item
  yang memenuhi kedua kondisi.

### FR-04 — Detail film

- **Prioritas:** P0
- Rute `/products/:id` menampilkan film yang ID-nya cocok dengan parameter
  numerik.
- Detail menampilkan video, judul, rating, genre, durasi, deskripsi, spesifikasi
  studio/bahasa/subtitle/rating, dan harga per kursi.
- Jam tayang contoh: `13:00`, `16:10`, `19:15`, `21:45`; pilihan awal adalah
  `19:15`.
- ID yang tidak cocok menampilkan keadaan `Film tidak ditemukan` dan tombol
  kembali ke katalog.
- **Kriteria penerimaan:** mengunjungi ID valid menampilkan data item yang
  benar; ID tidak valid tidak menyebabkan halaman crash.

### FR-05 — Pemilihan kursi dan ringkasan demo

- **Prioritas:** P0 untuk simulasi, bukan transaksi produksi
- Denah contoh terdiri dari baris A–D dan kolom 1–6 (24 kursi).
- Kursi terisi statis: A3, B2, B3, C5, D1. Kursi terisi disabled.
- Kursi yang tersedia dapat dipilih dan dibatalkan; keadaan pilihan ditandai
  visual dan jumlah kursi terpilih ditampilkan.
- Kursi awal terpilih: C4. Harga ringkasan dihitung sebagai jumlah kursi
  terpilih dikalikan harga film, diformat dengan locale `id-ID` dan mata uang
  IDR tanpa pecahan.
- Klik tombol ringkasan menampilkan konfirmasi e-ticket simulasi untuk judul,
  jam, dan kursi terpilih; tidak ada pemrosesan server.
- **Kriteria penerimaan:** kursi terisi tidak dapat dipilih; jumlah dan total
  berubah sesuai pilihan; konfirmasi menampilkan pilihan saat itu.
- **Batasan penting:** kursi awal dan daftar kursi terisi bersifat contoh;
  belum dikaitkan dengan tanggal, studio nyata, atau pengguna lain. State kursi
  belum menjadi inventori global.

### FR-06 — Halaman Members dan API

- **Prioritas:** P1 (fitur demonstrasi API)
- Saat halaman dibuka, aplikasi melakukan `GET
  https://jsonplaceholder.typicode.com/users` menggunakan `useEffect`.
- Respons non-OK dianggap gagal; parsing respons menghasilkan daftar data.
- Data JSONPlaceholder dipetakan ke nama tampilan khusus untuk sepuluh pengguna
  pertama, dengan fallback ke nama API.
- Setiap record divisualisasikan sebagai kursi; pemilihan kursi menampilkan
  detail nama, label email, dan nama perusahaan; klik lagi atau tombol tutup
  menyembunyikan detail.
- Halaman menampilkan loading dan pesan error ketika fetch gagal.
- **Kriteria penerimaan:** pada respons sukses tampak sepuluh item (API contoh
  mengembalikan sepuluh pengguna); pada kegagalan tampilkan error, bukan
  menganggap data sebagai reservasi nyata.
- **Catatan data:** nama custom, email yang dibentuk dari nama tampilan, posisi
  kursi, dan konsep VIP adalah presentasi demo. Jangan menyebutnya sebagai
  identitas pelanggan bar.movie yang terverifikasi.

### FR-07 — About

- **Prioritas:** P2
- Menjelaskan bar.movie sebagai SPA untuk praktikum serta konsep client-side
  routing, parameter dinamis, dan integrasi API.
- **Kriteria penerimaan:** deskripsi tetap sesuai implementasi; jika fitur
  teknis berubah, konten halaman diperbarui.

### FR-08 — Contact demo

- **Prioritas:** P1 untuk demonstrasi form
- Field nama lengkap, email, dan pesan wajib diisi; email menggunakan validasi
  tipe email browser.
- Submit tidak me-reload halaman dan menampilkan keadaan konfirmasi.
- Aksi `Kirim Pesan Lagi` mengembalikan tampilan form.
- **Batasan:** data tidak disimpan atau dikirim ke layanan mana pun. Pesan
  `Pesan Terkirim!` adalah umpan balik demo, bukan bukti terkirim ke tim.

### FR-09 — Media lokal

- **Prioritas:** P0
- Trailer diambil dari file dalam `public` melalui URL absolut root.
- Nama file yang mengandung spasi perlu dipertahankan tepat atau di-encode bila
  cara referensinya diubah.
- **Kriteria penerimaan:** seluruh video yang dirujuk dapat diakses ketika
  server lokal berjalan dan ketika hasil build disajikan.

## 10. Data katalog yang ada

Data ini ditanam langsung dalam array di halaman katalog/detail dan saat ini
belum menjadi satu sumber data kanonis.

| ID | Judul | Harga contoh/kursi | Genre katalog | Genre detail | Rating | Durasi | Video |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| 1 | Avengers: Doomsday | Rp55.000 | Sci-Fi | Action • Sci-Fi | 13+ | 158 menit | `/dr doom.mp4` |
| 2 | Superman | Rp50.000 | Action | Action • Adventure | SU | 142 menit | `/superman.mp4` |
| 3 | Spider-Man: Brand New Day | Rp50.000 | Action | Action • Superhero | SU | 148 menit | `/spider man.mp4` |
| 4 | Dune: Part Three | Rp60.000 | Sci-Fi | Adventure • Sci-Fi | 13+ | 165 menit | `/dune 3.mp4` |
| 5 | James Bond: No Time Left | Rp55.000 | Thriller | Action • Thriller | 17+ | 150 menit | `/james bond.mp4` |
| 6 | Breaking Bad: The Movie | Rp50.000 | Drama | Crime • Drama | 17+ | 138 menit | `/breaking bad.mp4` |

Genre katalog dan genre detail memang berbeda dalam data saat ini; jangan
menganggap label tersebut sudah diselaraskan. Rating `SU` ditampilkan sebagai
label pada katalog, sedangkan spesifikasi detail menjelaskannya sebagai Semua
Umur.

## 11. Alur pengguna utama

### A. Menjelajahi dan mencari film

1. Pengunjung membuka Home.
2. Pengunjung melihat trailer unggulan atau menekan `Lihat Semua Film`.
3. Pada `/products`, pengunjung mengetik judul dan/atau memilih genre.
4. Pengunjung memilih kartu film dan diarahkan ke `/products/:id`.

### B. Simulasi pemilihan tiket

1. Pengunjung membuka detail film dari kartu atau trailer.
2. Pengunjung membaca informasi dan memilih satu dari empat jam contoh.
3. Pengunjung memilih/melepas kursi yang tersedia.
4. Pengunjung meninjau jumlah dan total pada tombol ringkasan.
5. Pengunjung menekan tombol dan melihat konfirmasi lokal.

Alur saat ini berakhir pada konfirmasi di browser. Tidak ada tahap pembayaran
atau pengiriman tiket.

### C. Melihat data Members

1. Pengunjung membuka `/users`.
2. Halaman menampilkan loading selama request.
3. Saat request berhasil, denah kursi muncul dari daftar API.
4. Pengunjung memilih kursi untuk membaca detail record, lalu menutupnya.
5. Saat request gagal, halaman menampilkan pesan error.

### D. Mengirim pesan demo

1. Pengunjung membuka Contact dan mengisi ketiga field.
2. Validasi browser memeriksa field wajib dan format email.
3. Submit mengubah UI ke konfirmasi lokal.
4. Pengunjung dapat mengembalikan form melalui `Kirim Pesan Lagi`.

## 12. Model data konseptual saat ini

### Movie (di-hardcode)

```text
Movie {
  id: number
  title: string
  price: number                 // Rupiah per kursi, nilai contoh
  genre: string
  rating: string
  duration: string
  video: string                 // URL asset lokal
  description: string           // dipakai di detail
  specs: string[]               // dipakai di detail
}
```

Representasi katalog tidak memuat `description`/`specs`; detail menggunakan
daftar film terpisah. Data yang sama dapat berbeda antarhalaman. Jika kelak
menyatukan katalog, pertahankan struktur yang eksplisit dan validasi tautan
media.

### Booking UI state (lokal, tidak persisten)

```text
selectedTime: string            // salah satu jam tayang contoh
selectedSeats: string[]         // contoh: ["C4"]
booked: boolean                 // hanya status tampilan konfirmasi
```

Tidak ada entitas booking persisten. Representasi produksi (jika disetujui
kelak) akan membutuhkan sekurangnya identitas jadwal/studio/tanggal, kursi,
status booking, harga yang dikunci, waktu kedaluwarsa, dan identitas transaksi;
ini adalah kebutuhan desain masa depan, bukan model yang ada sekarang.

### User/member demo (JSONPlaceholder + pemetaan tampilan)

Respons API memuat data pengguna contoh termasuk `id`, `name`, `email`,
`company`. Frontend menambahkan `displayName` dari daftar nama custom dan
menggunakan ID urutan data untuk memasangkan kursi. Data ini tidak menunjukkan
anggota berbayar yang sebenarnya.

## 13. Persyaratan nonfungsional dan kualitas

### Kompatibilitas dan responsivitas

- Layout menggunakan breakpoint Tailwind dan pola grid satu/dua/tiga kolom
  pada halaman katalog.
- Pertahankan usability pada lebar ponsel dan desktop ketika mengubah tampilan.
- `playsInline` dan `muted` telah dipakai untuk video; autoplay tetap dapat
  dibatasi oleh browser dan harus memiliki fallback yang tidak merusak halaman.

### Performa

- Hindari mengunduh media berat yang tidak diperlukan bila optimisasi media
  dilakukan; video lokal dapat memengaruhi ukuran unduhan dan waktu tampil.
- Hindari memindahkan file video besar atau menambahkan dependency tanpa alasan
  yang jelas.
- Data statis sebaiknya tetap ringan; jika katalog menjadi besar, evaluasi
  sumber data dan strategi pemuatan terlebih dahulu.

### Aksesibilitas

- Pertahankan elemen semantik seperti `nav`, `main`, `footer`, `form`, `label`,
  `button`, dan tautan untuk tindakan yang sesuai.
- Input kontak mempunyai label visual; penambahan field harus menjaga asosiasi
  label dengan input.
- Kontrol kursi saat ini berupa `<button>` dan kursi terisi `disabled`.
- Untuk pengembangan berikutnya, beri nama aksesibel pada kontrol kursi, status
  pilihan/terisi yang dapat dibaca screen reader, indikator fokus keyboard,
  kontras memadai, serta fokus yang jelas.
- Jangan menyampaikan status booking hanya melalui warna atau emoji.

### Keandalan dan error

- Request Members bergantung pada ketersediaan jaringan dan JSONPlaceholder.
- Pertahankan loading dan error state; jika menambah request, tangani respons
  non-OK, kegagalan jaringan, dan data tak valid secara eksplisit.
- Jangan mengganti kegagalan menjadi data sukses palsu.
- Untuk transaksi sungguhan, keputusan final harus dibuat backend; state UI
  tidak dapat menjamin konsistensi kursi.

### Keamanan dan privasi

- Jangan menaruh secret, API key privat, atau kredensial di bundle frontend.
- Data JSONPlaceholder harus tetap diperlakukan sebagai data demonstrasi.
- Jika form kelak benar-benar dikirim, tentukan retensi, persetujuan, proteksi
  spam, validasi server, dan penanganan data pribadi sebelum implementasi.
- Jangan mengumpulkan atau menampilkan informasi pelanggan nyata tanpa dasar
  dan integrasi yang sah.

### Maintainability

- Ikuti pola React function component, hooks, dan komponen JSX yang sudah ada.
- Perubahan rute harus konsisten dengan `App.jsx`, Navbar, dan Footer.
- Karena data film diduplikasi, sinkronisasi harga/genre/deskripsi/video perlu
  diperiksa saat perubahan katalog.
- Hindari menambah framework/state management sebelum kebutuhan melampaui
  state lokal yang sederhana.

## 14. Batasan dan keputusan yang belum ditentukan

Hal-hal berikut tidak dapat dipastikan dari source; jangan mengarang jawaban
sebagai fakta:

- Apakah target akhir tetap tugas praktikum atau akan menjadi produk bisnis.
- Nama dan jumlah bioskop, kota, studio, kursi, tanggal, dan zona waktu.
- Apakah harga termasuk pajak/biaya layanan atau berbeda menurut jadwal.
- Sumber resmi metadata, poster, trailer, hak penggunaan konten, dan rating.
- Apakah checkout nyata direncanakan, metode pembayaran, refund, dan aturan
  pembatalan.
- Apakah diperlukan login, guest checkout, akun member, atau role admin.
- Backend, database, API kontrak, hosting, SLA, logging, dan monitoring.
- Dukungan browser minimum, target aksesibilitas formal, dan metrik performa.
- Persyaratan privasi/retensi atas informasi pengguna dan form kontak.

Sebelum mengambil keputusan yang mengubah perilaku, minta klarifikasi pemilik
produk bila jawabannya berdampak pada arsitektur, data pribadi, pembayaran,
atau aturan bisnis.

## 15. Backlog rekomendasi (belum disetujui)

### P0 — Stabilitas prototype

- Jadikan satu sumber data film untuk katalog dan detail agar metadata tidak
  drift; tambahkan pemeriksaan sederhana untuk ID dan asset yang valid.
- Tentukan perilaku reset kursi/jadwal saat film atau jam berubah; saat ini
  state kursi terpilih dapat bertahan karena state tidak diinisialisasi ulang
  berdasarkan jadwal dan kursi awal selalu C4.
- Selaraskan label genre/rating katalog dengan detail atau dokumentasikan
  perbedaan yang memang disengaja.
- Buat pesan UI yang secara jujur menyebut booking dan pesan kontak sebagai
  simulasi.
- Pastikan video mempunyai poster/fallback dan cek ukuran media untuk
  pengalaman mobile.

### P1 — Pengalaman katalog

- Tambahkan empty state yang mencakup kombinasi filter tanpa bergantung pada
  nilai pencarian saja.
- Pertimbangkan sorting atau kategori hanya jika disepakati sebagai kebutuhan.
- Tingkatkan aksesibilitas keyboard/screen reader pada denah kursi dan kontrol.
- Pertimbangkan pemuatan video sesuai kebutuhan agar seluruh katalog tidak
  memainkan banyak video sekaligus.

### P2 — Integrasi layanan nyata (hanya bila tujuan produk berubah)

- Definisikan API dan model domain film, jadwal, studio, kursi, booking, dan
  status pembayaran sebelum memilih implementasi.
- Rancang reservasi kursi server-side dengan perlindungan konflik dan masa
  berlaku.
- Integrasikan penyedia pembayaran melalui backend aman; jangan memproses
  pembayaran dengan state frontend saja.
- Kirim e-ticket melalui sistem terpercaya dan simpan status yang dapat
  ditelusuri.
- Implementasikan pengiriman form kontak, validasi server, proteksi spam, dan
  kebijakan privasi.
- Tentukan autentikasi/member hanya berdasarkan keputusan produk dan keamanan.

Prioritas dan urutan ini adalah saran teknis, bukan komitmen tanggal rilis.

## 16. Risiko utama

| Risiko | Dampak | Mitigasi/konteks |
| --- | --- | --- |
| UI memberi kesan tiket sungguhan padahal hanya state lokal | Pengunjung salah paham bahwa booking/pesan sudah diproses | Gunakan label simulasi sampai backend nyata tersedia. |
| Kursi statis tidak sinkron antar pengguna | Dua sesi dapat memilih kursi yang sama | Jangan gunakan untuk penjualan nyata; inventori harus divalidasi atomik di server. |
| API eksternal tidak tersedia | Halaman Members gagal dimuat | Pertahankan error state; jangan menyamakan API contoh dengan data member produksi. |
| Metadata diduplikasi | Katalog dan detail menampilkan genre/harga berbeda | Gunakan satu sumber data setelah perubahan disetujui. |
| Video besar atau autoplay | Beban jaringan, konsumsi data, gangguan aksesibilitas | Evaluasi ukuran, poster, kontrol, dan loading bila mengoptimalkan media. |
| Nama/email pada Members direkayasa untuk tampilan | Risiko klaim data pelanggan palsu | Tegaskan sifat data demo dan hindari penggunaan operasional. |

## 17. Definisi selesai untuk perubahan berikutnya

Untuk perubahan yang sesuai ruang lingkup prototype:

- Perilaku dan kriteria penerimaan terkait terpenuhi.
- Perubahan mengikuti pola dan gaya aplikasi, tanpa menghapus perubahan lokal
  yang sudah ada.
- Rute, navigasi, keadaan kosong/loading/error, serta tampilan mobile yang
  terdampak telah diperiksa.
- Perintah validasi yang relevan berhasil (minimal build atau lint sesuai jenis
  perubahan); kegagalan yang sudah ada dilaporkan, tidak disembunyikan.
- Dokumentasi produk diperbarui bila fakta fitur, rute, teknologi, atau batasan
  berubah.
- UI dan dokumentasi tidak mengklaim transaksi nyata tanpa sistem pendukung.

## 18. Panduan handoff untuk AI/pengembang berikutnya

Sebelum mengubah repository:

1. Baca PRD ini, lalu verifikasi kondisi aktual di source; source adalah
   kebenaran untuk perilaku yang sudah diimplementasikan.
2. Periksa `git status` dan pertahankan perubahan pengguna yang belum di-commit.
   Jangan menimpa atau meresetnya.
3. Jangan menganggap backlog rekomendasi sebagai permintaan implementasi.
   Kerjakan hanya scope yang diminta pengguna.
4. Jangan menganggap tombol order, e-ticket, kontak, atau data Members sebagai
   layanan produksi.
5. Perubahan fitur harus memperbarui bagian PRD yang terkait, serta menjaga
   konsistensi `App.jsx`, Navbar, Footer, halaman, dan data film.
6. Gunakan Bahasa Indonesia untuk teks UI baru kecuali pola atau permintaan
   spesifik mengharuskan bahasa lain.
7. Jalankan script yang tersedia dari direktori proyek: `npm run build` dan
   `npm run lint`. Script test khusus belum didefinisikan di `package.json`.

## 19. Peta source untuk verifikasi

| Topik | Source of truth |
| --- | --- |
| Entry point, router, layout, rute | `src/main.jsx`, `src/App.jsx` |
| Branding dan navigasi | `src/components/Navbar.jsx`, `src/components/Footer.jsx` |
| Beranda dan trailer | `src/pages/Home.jsx` |
| Katalog dan filter | `src/pages/ProductList.jsx`, `src/components/MovieCard.jsx` |
| Detail, jadwal, kursi, ringkasan | `src/pages/ProductDetail.jsx` |
| Integrasi API demo | `src/pages/UserAPI.jsx` |
| About, Contact, 404 | `src/pages/About.jsx`, `src/pages/Contact.jsx`, `src/pages/NotFound.jsx` |
| Styling dan font global | `src/index.css`, `index.html` |
| Dependensi dan perintah | `package.json` |
| Media | `public/` |

