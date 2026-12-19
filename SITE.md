# Antarmuka Publik

Situs berupa HTML/CSS/JavaScript statis tanpa framework atau ketergantungan eksternal. Root `index.html` membaca `catalog.json` dan menampilkan jumlah ide aktif, kategori, pencarian, filter tingkat kesulitan/status, serta uraian ringkas yang terhubung ke Markdown lengkap pada GitHub. Jika katalog kosong, tampilkan kondisi kosong yang jujur.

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

## Pemeliharaan

Tidak perlu mengedit `index.html` setiap kali menambahkan ide. Gunakan [CONTRIBUTING.md](CONTRIBUTING.md); buat Markdown dan sinkronkan satu entri `catalog.json`. Field metadata serta skema yang dibaca HTML ditetapkan di sana. Link detail memakai path sumber pada GitHub branch `main`; bila nama repo, pemilik, atau branch berpindah, perbarui tautan di HTML dan JavaScript sesuai lokasi baru.

Jalankan `python scripts/validate_catalog.py` sebelum commit. Validator tidak memeriksa ketepatan ilmiah. Perubahan tampilan diuji dengan katalog kosong, katalog berisi beberapa bidang, pencarian tanpa hasil, filter, tampilan layar kecil, dan kegagalan memuat data. Teks dari JSON dirender sebagai teks, bukan HTML yang dieksekusi.
