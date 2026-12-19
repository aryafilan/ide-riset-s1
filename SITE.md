# Antarmuka Publik

Situs berupa HTML/CSS/JavaScript statis tanpa framework dan tanpa langkah build. Root `index.html` membaca `catalog.json` dan menampilkan jumlah ide aktif, kategori, pencarian, filter tingkat kesulitan/status, serta uraian ringkas. Jika katalog kosong, tampilkan kondisi kosong yang jujur.

## Pembaca Ide

Setiap kartu membuka uraian lengkap langsung di situs pada alamat `#ide/S1-xxxx` (dapat dibagikan). Pembaca mengambil berkas Markdown dari `path` di katalog, merendernya dengan pengurai kecil di `assets/app.js` (judul, paragraf, daftar, tabel, kutipan, kode, tautan), lalu membangun daftar isi dari heading `##`. Tabel `| Metadata |` tidak ditampilkan karena metadata sudah tampil sebagai lencana. Semua teks Markdown di-escape; HTML mentah di Markdown tidak dieksekusi.

Rumus `$...$` dan `$$...$$` dirender KaTeX dari cdn.jsdelivr.net, satu-satunya sumber eksternal, dan hanya dimuat saat pembaca dibuka. Jika CDN gagal, rumus tetap tampil sebagai teks TeX. Karena itu tulis Markdown ide hanya dengan fitur yang didukung: hindari HTML mentah, catatan kaki, dan daftar bersarang lebih dari satu tingkat.

## Riwayat Bimbingan

`history.html` menampilkan karya mahasiswa yang telah dikerjakan secara historis, dengan judul, penulis, tahun, bidang, ringkasan berdasarkan abstrak, sumber E-Theses, dan usulan pengembangan. Data dibaca dari `history/catalog.json`; pencarian dan filter dikelola oleh `assets/history.js`. Riwayat dapat dibagikan melalui `history.html#RB-<eprint>`. Status **Selesai** atau **Bisa Dikembangkan** dihitung otomatis dari keberadaan arah `open`, bukan dari status penyelesaian skripsi. Pemasukan dan pemutakhiran data mengikuti [HISTORY-GUIDELINES.md](HISTORY-GUIDELINES.md).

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

Katalog harus ringkas dan berorientasi pada isi. Tampilkan judul, kategori, pencarian, filter, dan ide segera setelah header yang kecil. Jangan menambahkan hero, ilustrasi dekoratif besar, banner promosi, atau bagian pengantar yang mengulang fungsi katalog. Gunakan tombol serta kontrol yang ringkas namun tetap terbaca dan mudah digunakan pada layar kecil. Gunakan ruang layar terutama untuk daftar ide; pada pembaca ide, pertahankan keterbacaan uraian ilmiah.

## Pemeliharaan

Tidak perlu mengedit `index.html` setiap kali menambahkan ide. Gunakan [CONTRIBUTING.md](CONTRIBUTING.md); buat Markdown dan sinkronkan satu entri `catalog.json`. Field metadata serta skema yang dibaca HTML ditetapkan di sana. Link detail memakai path sumber pada GitHub branch `main`; bila nama repo, pemilik, atau branch berpindah, perbarui tautan di HTML dan JavaScript sesuai lokasi baru.

Jalankan `python scripts/validate_catalog.py` sebelum commit. Validator juga menolak sisa placeholder template (misalnya `YYYY-MM-DD` atau `S1-0000`), tetapi tidak memeriksa ketepatan ilmiah. Perubahan tampilan diuji dengan katalog kosong, pembaca ide (desktop dan layar kecil), katalog berisi beberapa bidang, pencarian tanpa hasil, filter, tampilan layar kecil, dan kegagalan memuat data. Teks dari JSON dirender sebagai teks, bukan HTML yang dieksekusi.
