# Antarmuka Publik

Situs berupa HTML/CSS/JavaScript statis tanpa framework dan tanpa langkah build. Root `index.html` membaca `catalog.json` dan menampilkan daftar ide yang ringkas. Prinsip tampilan: pencarian langsung di bilah atas, saringan dalam satu baris, satu ide satu baris, dan informasi penentu ("Butuh" dan "Luaran") terlihat tanpa membuka ide. Jika katalog kosong, tampilkan kondisi kosong yang jujur.

## Daftar dan Saringan

- **Bidang** berupa chip beserta jumlah ide untuk status yang sedang dipilih. **Tingkat** (●○○ dasar, ●●○ menengah, ●●● lanjut) dan **status** berupa dropdown.
- Status bawaan adalah `ready` ("Siap dipilih"). Jika tidak ada ide siap yang cocok tetapi ada ide `draft`, halaman menawarkan untuk menampilkannya. Label status sengaja memakai bahasa mahasiswa: `draft` = "Masih dipertajam", `ready` = "Siap dipilih" (bersama pembimbing), `archived` = "Arsip". Bagian "Arti label" di bawah daftar menjelaskan semuanya.
- Saringan tersimpan di URL: `?bidang=graf&tingkat=dasar&status=active&q=pewarnaan`. Nilai bawaan tidak ditulis. Tautan ini dapat dibagikan dosen.
- Tombol `/` memfokuskan pencarian. Pencarian tidak peka huruf besar dan aksen, dan mencakup ID, judul, ringkasan, objek, luaran, prasyarat, tag, dan bidang.
- Mode gelap mengikuti pengaturan perangkat (`prefers-color-scheme`).

## Pembaca Ide

Setiap baris membuka uraian lengkap langsung di situs pada alamat `#ide/S1-xxxx` (dapat dibagikan). Bagian atas pembaca adalah ringkasan 30 detik dari katalog: Pertanyaan inti (`summary`), Kamu perlu (`prerequisites`), Dianggap selesai jika (`minimum_output`), dan Data. Pembaca mengambil berkas Markdown dari `path` di katalog, merendernya dengan pengurai kecil di `assets/app.js` (judul, paragraf, daftar, tabel, kutipan, kode, tautan), lalu membangun daftar isi (deretan tombol yang menempel di atas) dari heading `##`. Tabel `| Metadata |` tidak ditampilkan karena metadata sudah tampil sebagai lencana. Semua teks Markdown di-escape; HTML mentah di Markdown tidak dieksekusi.

Rumus `$...$` dan `$$...$$` dirender KaTeX dari cdn.jsdelivr.net, satu-satunya sumber eksternal, dan hanya dimuat saat pembaca dibuka. Jika CDN gagal, rumus tetap tampil sebagai teks TeX. Karena itu tulis Markdown ide hanya dengan fitur yang didukung: hindari HTML mentah, catatan kaki, dan daftar bersarang lebih dari satu tingkat.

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

Katalog harus ringkas dan berorientasi pada isi. Tampilkan judul, kategori, pencarian, filter, dan ide segera setelah header yang kecil. Jangan menambahkan hero, ilustrasi dekoratif besar, banner promosi, atau bagian pengantar yang mengulang fungsi katalog. Gunakan tombol serta kontrol yang ringkas namun tetap terbaca dan mudah digunakan pada layar kecil. Gunakan ruang layar terutama untuk daftar ide; pada pembaca ide, pertahankan keterbacaan uraian ilmiah. Setiap baris ide harus menjawab "apakah ide ini cocok untuk saya?" (Butuh, Luaran, tingkat) tanpa perlu dibuka. Label status dan istilah harus jujur dan dapat dipahami mahasiswa; jangan memakai kata yang menyiratkan judul sudah disetujui, kebaruan, atau publikasi pasti.

## Pemeliharaan

Tidak perlu mengedit `index.html` setiap kali menambahkan ide. Gunakan [CONTRIBUTING.md](CONTRIBUTING.md); buat Markdown dan sinkronkan satu entri `catalog.json`. Field metadata serta skema yang dibaca HTML ditetapkan di sana. Link detail memakai path sumber pada GitHub branch `main`; bila nama repo, pemilik, atau branch berpindah, perbarui tautan di HTML dan JavaScript sesuai lokasi baru.

Jalankan `python scripts/validate_catalog.py` sebelum commit. Validator juga menolak sisa placeholder template (misalnya `YYYY-MM-DD` atau `S1-0000`), tetapi tidak memeriksa ketepatan ilmiah. Perubahan tampilan diuji dengan katalog kosong, pembaca ide (desktop dan layar kecil), katalog berisi beberapa bidang, pencarian tanpa hasil, filter, tampilan layar kecil, dan kegagalan memuat data. Teks dari JSON dirender sebagai teks, bukan HTML yang dieksekusi.
