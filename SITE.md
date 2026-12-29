# Antarmuka Publik

Situs berupa HTML/CSS/JavaScript statis tanpa framework dan tanpa langkah build. Root `index.html` membaca `catalog.json` dan `history/catalog.json` bersama, menampilkan seluruh judul dalam Cards (default) atau List ringkas dengan informasi Judul, Penulis/Tahun, Bidang, dan Status. Mode List memakai detail inline (expand); klik kartu pada mode Cards membuka modal tanpa memperlebar kartu atau mengubah grid, menampilkan Markdown lengkap untuk ide baru dan ringkasan serta arah pengembangan untuk karya terdahulu. Pin tetap berfungsi tersendiri. Deep link riwayat membuka modal dalam Cards dan expand pada List. Pencarian mencakup judul, kata kunci, nama penulis, ringkasan/objek, kategori dan usulan pengembangan. Filter bidang, status, dan tahun tersedia; filter serta label tingkat kesulitan tidak ditampilkan. Jika salah satu sumber gagal dimuat, tampilkan peringatan bahwa daftar parsial, bukan angka yang menyesatkan.

## Pembaca Ide

Setiap kartu/baris ide menyediakan tautan uraian lengkap langsung di situs pada alamat `#ide/S1-xxxx` (dapat dibagikan). Pembaca mengambil berkas Markdown dari `path` di katalog, merendernya dengan pengurai kecil di `assets/app.js` (judul, paragraf, daftar, tabel, kutipan, kode, tautan), lalu membangun daftar isi dari heading `##`. Kepala pembaca ide hanya memuat judul (tanpa ID, label bidang, status, data, atau tanggal); pembaca karya terdahulu memuat judul serta penulis dan tahun. Bagian `## Sekilas` dirender sebagai kotak ringkasan di awal pembaca (masalah, penerapan, ruang eksplorasi), dan tautan Markdown ke berkas ide lain (`S1-xxxx-slug.md`) dibuka di pembaca melalui `#ide/S1-xxxx`. Pada mode List, detail inline menampilkan Masalah, Kontribusi, Arah Eksplorasi, dan Ide Terkait bila field tersebut ada di katalog. Tabel `| Metadata |` tidak ditampilkan karena metadata yang relevan sudah tampil sebagai lencana; klasifikasi kesulitan sengaja disembunyikan. Bagian opsional `## Referensi` dirender sebagai `<details>` yang tertutup secara default dan terbuka saat tulisan Referensi diklik; tautan daftar isi ke bagian ini ikut membukanya. Bagian `Riwayat Revisi` dipertahankan di berkas Markdown untuk perawatan internal, tetapi tidak tampil di pembaca atau daftar isinya. Hindari penyebutan agent/AI dan proses penyusunan internal pada antarmuka publik; metadata asal usulan `agent`/`pemilik` ditampilkan sebagai “Usulan pengembangan”. Semua teks Markdown di-escape; HTML mentah di Markdown tidak dieksekusi.

Unordered list pada pembaca menggunakan aset lokal Font Awesome Free 6.7.2 `angle-right` berlisensi CC BY 4.0; ordered list tetap bernomor. Atribusi lisensi terdapat di `assets/angle-right.svg` (sumber: https://github.com/FortAwesome/Font-Awesome/blob/6.7.2/svgs/solid/angle-right.svg).

Rumus `$...$` dan `$$...$$` dirender KaTeX dari cdn.jsdelivr.net, satu-satunya sumber eksternal, dan dimuat hanya bila halaman menampilkan rumus. KaTeX dijalankan pada kartu, ringkasan, detail mode List, kedua pembaca, dan `history.html`; pencarian mengabaikan nama perintah LaTeX sehingga mengetik `Z_4p` tetap menemukan `$\mathbb{Z}_{4p}$`. Jika CDN gagal, rumus tetap tampil sebagai teks TeX. Karena itu tulis Markdown ide hanya dengan fitur yang didukung: hindari HTML mentah, catatan kaki, dan daftar bersarang lebih dari satu tingkat.

## Tab Riwayat Kartu

Pembaca memiliki tab **Uraian** dan **Riwayat (n)** bila kartu itu memiliki catatan pada `riwayat.json`; tanpa catatan, tab tidak ditampilkan. Pada mode List, riwayat dibuka-tutup di bawah detail setiap judul. Isinya dirender `timelineNode` di `assets/app.js`: masalah yang dikejar, pembatasan, dan yang belum terjawab di bagian atas, lalu linimasa dari yang terlama. Teksnya boleh memuat LaTeX dan tautan Markdown. Bila `riwayat.json` gagal dimuat, katalog tetap berjalan tanpa tab. Aturan pengisian ada di AGENTS.md bagian 11.

## Riwayat Bimbingan

Halaman utama menampilkan karya mahasiswa yang telah dikerjakan secara historis bersama usulan topik; `history.html` tetap tersedia sebagai tampilan riwayat saja untuk kompatibilitas tautan lama, dengan judul, penulis, tahun, bidang, ringkasan berdasarkan abstrak, sumber E-Theses, dan usulan pengembangan. Data dibaca dari `history/catalog.json`; pencarian dan filter utama dikelola oleh `assets/app.js`, sementara tampilan riwayat lama oleh `assets/history.js`. Riwayat dapat dibagikan melalui `#RB-<eprint>` pada halaman utama atau tautan lama `history.html#RB-<eprint>`. Ide aktif `draft` dan `ready` tampil sebagai **Usulan Topik**; `archived` tampil sebagai **Arsip**. Status **Selesai** atau **Peluang Lanjutan** dihitung otomatis dari keberadaan arah `open`, bukan dari status penyelesaian skripsi. Bila satu karya memiliki dua arah `open` atau lebih, label status diberi lencana angka bulat (misalnya label **Peluang Lanjutan** disertai lencana berisi angka 4); dengan satu arah, label tampil tanpa angka. Di pembaca, setiap arah pengembangan menjadi kotak tersendiri dengan warna latar dan garis kiri bergiliran (ungu, teal, oranye, biru, lalu berulang; versi redup pada tema gelap) serta label **Arah 1**, **Arah 2**, dan seterusnya bila arahnya lebih dari satu. Bila arah memiliki field `references`, bagian **Referensi** tampil di bawah Luaran Minimum sebagai `<details>` yang tertutup secara default; mengeklik tulisan Referensi membuka daftar tautan yang dibuka di tab baru (`target="_blank"`, `rel="noopener noreferrer"`). Pemasukan dan pemutakhiran data mengikuti [HISTORY-GUIDELINES.md](HISTORY-GUIDELINES.md).

## Preferensi Tampilan dan Pin Lokal

Nama publik: **Animathics Academy | Ide Riset S1**. Header hanya memuat merek serta kontrol **Light/Dark** dan **Cards/List**. Kontrol ini, tombol Pin dan Fullscreen menggunakan ikon garis tanpa teks terlihat, dengan tooltip dan `aria-label`; filter pin memakai ikon dan jumlah. Light memakai biru-keabu-abuan lembut, permukaan nyaris putih dan aksen biru; Dark menggunakan palet netral charcoal, bukan latar hijau. Warna pada badge bersifat semantik. Default Light dan Cards; preferensi disimpan di localStorage melalui `assets/preferences.js`. Pin menyimpan daftar ID `S1-...` dan `RB-...` pada browser/perangkat yang sama (key `bank-ide-s1:pins:v1`); tidak dikirim ke server, tidak mengubah JSON atau GitHub, dan bukan tanda bahwa mahasiswa mengambil suatu judul. Filter Dipin menampilkan judul tersimpan bersama filter lainnya. Judul yang dipin selalu tampil paling atas (urutan lainnya tetap), sehingga urutan katalog dapat berbeda antarpengguna; menekan atau melepas pin langsung memindahkan judul. Reset mengatur ulang filter, bukan menghapus pin atau preferensi. Modal pembaca menyediakan Pin, Fullscreen (memenuhi viewport), dan ikon Close (X) pada pojok kanan atas; jangan menambahkan kembali tombol Salin Tautan atau Lihat di GitHub. Detail riwayat mempertahankan tautan eksternal Sumber E-Theses yang selalu membuka tab baru (`target="_blank"` dan `rel="noopener noreferrer"`); tautan yang hanya mengulang judul yang sama tidak ditampilkan. Deep link tetap berfungsi. Jika storage diblokir, pilihan tetap berlaku selama sesi halaman.

## Perilaku Pembaca dan Pembaruan Aset

- Kepala pembaca ide hanya memuat judul; pembaca karya terdahulu memuat judul serta penulis dan tahun.
- Hanya panel isi (`.reader-layout`) yang menggulir. Jendela dialog dan `.reader-shell` memakai `overflow: clip` agar tidak muncul scroll bar ganda dan header tidak terdorong keluar. Klik daftar isi dan tautan jangkar di dalam uraian menggeser panel isi melalui `scrollReaderTo`, bukan `scrollIntoView`.
- Setiap kali `assets/*.js` atau `assets/*.css` berubah, naikkan parameter versi (`?v=...`) pada `index.html` dan `history.html` agar browser tidak memakai berkas lama dari cache.

## Menjalankan Lokal

Dari root repositori:

```sh
python -m http.server 8000
```

Buka http://localhost:8000. Gunakan HTTP, bukan membuka berkas langsung melalui file://, karena browser dapat menolak pembacaan JSON lokal.

## GitHub Pages

Untuk mengaktifkan publikasi jika belum aktif:
1. Buka Settings > Pages pada repositori.
2. Pada Build and deployment, pilih Deploy from a branch.
3. Pilih branch `main`, folder `/ (root)`, dan simpan.
4. Tunggu proses deployment GitHub dan gunakan URL yang ditampilkan di Settings > Pages.

Alamat lazim project Pages: https://aryafilan.github.io/ide-riset-s1/ . Alamat ini belum berarti deployment berhasil; verifikasi setelah GitHub Pages aktif.

## Prinsip Tampilan

Katalog harus ringkas dan berorientasi pada isi. Tampilkan judul, kategori, pencarian, filter, serta seluruh penelitian segera setelah header yang kecil. Jangan menambahkan hero, ilustrasi dekoratif besar, banner promosi, atau bagian pengantar yang mengulang fungsi katalog. Gunakan tombol serta kontrol yang ringkas namun tetap terbaca dan mudah digunakan pada layar kecil. Gunakan ruang layar terutama untuk daftar ide; pada pembaca ide, pertahankan keterbacaan uraian ilmiah. Pada layar ≤620px: header tetap satu baris (merek dua baris: "Animathics Academy" dan "Ide Riset S1" kecil), tombol bidang berupa satu baris pil yang digeser horizontal, kolom cari berikon dan selebar layar, dropdown tanpa label awalan (label tetap tersedia untuk pembaca layar), serta tombol Hapus filter berupa ikon X yang hanya muncul ketika ada filter aktif.

## Pemeliharaan

Tidak perlu mengedit `index.html` setiap kali menambahkan ide. Gunakan [CONTRIBUTING.md](CONTRIBUTING.md); buat Markdown dan sinkronkan satu entri `catalog.json`. Field metadata serta skema yang dibaca HTML ditetapkan di sana. Link detail memakai path sumber pada GitHub branch `main`; bila nama repo, pemilik, atau branch berpindah, perbarui tautan di HTML dan JavaScript sesuai lokasi baru.

Jalankan `python scripts/validate_catalog.py` sebelum commit. Validator juga menolak sisa placeholder template (misalnya `YYYY-MM-DD` atau `S1-0000`), tetapi tidak memeriksa ketepatan ilmiah. Perubahan tampilan diuji dengan katalog kosong, pembaca ide (desktop dan layar kecil), katalog berisi beberapa bidang, pencarian tanpa hasil, filter, tampilan layar kecil, dan kegagalan memuat data. Teks dari JSON dirender sebagai teks, bukan HTML yang dieksekusi.
