# Rekonstruksi Pola dengan Masukan Tidak Lengkap pada Fuzzy Associative Memory

| Metadata | Nilai |
| --- | --- |
| ID | S1-0014 |
| Bidang utama | fuzzy |
| Bidang terkait | Tidak ada |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Inti Ide

Jika suatu pola memiliki sepuluh komponen tetapi tiga nilainya tidak terbaca, tiga komponen itu bukan berarti memiliki derajat keanggotaan nol. Nilainya belum diketahui. Pada FAM, setiap nilai tidak diketahui dapat diwakili oleh semua kemungkinan dari 0 sampai 1. Mahasiswa dapat menguji apakah informasi yang tersisa cukup untuk membatasi keluaran dan kapan pengisian sederhana menghasilkan galat besar.

## Objek Penelitian

- **Objek matematika:** FAM max-min dengan matriks tetap dan sebagian komponen input tidak diketahui, direpresentasikan sebagai interval [0,1].
- **Input/kondisi:** pasangan pola latih dan input recall.
- **Fokus analisis:** Proporsi dan lokasi komponen yang hilang saat recall; encoding menggunakan data lengkap dan W tidak berubah.
- **Keluaran:** Vektor batas bawah dan atas keluaran, lebar interval, galat point estimate terhadap target dan keluaran lengkap.

### Mengenal FAM dari Dasar

Fuzzy Associative Memory (FAM) adalah model yang menyimpan pasangan pola. Pola direpresentasikan sebagai vektor fuzzy: $a^r\in[0,1]^n$ adalah input ke-$r$, sedangkan $b^r\in[0,1]^m$ adalah target output-nya. Heteroasosiatif berarti target dapat berbeda dari input dan kedua dimensi tidak harus sama. Angka 0 hingga 1 menyatakan derajat keanggotaan, bukan peluang. Misalkan terdapat $K$ pasangan. Untuk suatu t-norm $T$ (operasi irisan fuzzy), matriks memori berukuran $m\times n$ dibangun dan dibaca dengan

$$
w_{ij}=\max_{1\le r\le K}T(b_i^r,a_j^r),\qquad
F_W(x)_i=\max_{1\le j\le n}T(w_{ij},x_j).
$$

Proses membentuk matriks disebut encoding, sedangkan proses memperoleh keluaran disebut recall. Pada FAM max-min, $T(u,v)=\min(u,v)$. Model max-product memakai $T(u,v)=uv$. Untuk mengukur perbedaan dua vektor berdimensi $d$, gunakan $\operatorname{MAE}(y,z)=\frac1d\sum_{i=1}^d |y_i-z_i|$. MAE bernilai nol tepat ketika seluruh komponennya sama.

### Contoh Numerik

Gunakan $W=\begin{pmatrix}1&0.2\\0.3&1\end{pmatrix}$ dan input $(0.8,?)$. Jika komponen kedua diisi 0, keluaran $(0.8,0.3)$; jika diisi 1, keluaran $(0.8,1)$. Jadi keluaran pertama pasti 0.8, sedangkan keluaran kedua dapat berkisar dari 0.3 sampai 1. Jika nilai sebenarnya 0.4, recall lengkap $(0.8,0.4)$ berada dalam kedua batas. Nilai pengisian tengah 0.5 menghasilkan $(0.8,0.5)$, bukan jaminan prediksi yang tepat.

## Mengapa Masalah Ini Penting?

Memperlakukan data yang hilang sebagai angka nol dapat mengubah makna fuzzy. Mengetahui rentang keluaran membantu memisahkan hasil yang tetap stabil dari hasil yang belum dapat ditentukan.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana jumlah dan posisi komponen yang hilang memengaruhi lebar batas keluaran dan galat rekonstruksi pada FAM max-min?

## Ruang Lingkup

- Matriks dilatih hanya dari pola lengkap; nilai hilang hanya pada input recall.
- Gunakan kehilangan acak dan kehilangan komponen berderajat tinggi; simpan nilai lengkap sebagai pembanding, bukan sebagai bagian input metode.
- Batas interval adalah batas komponen keluaran, bukan jaminan bahwa target asli berada di interval, dan bukan model probabilistik.

## Arah Metode

1. Definisikan mask komponen teramati dan hilang. Bentuk $x^-$ dengan mengisi komponen hilang dengan 0 serta $x^+$ dengan 1. Hitung $y^-=F_W(x^-)$ dan $y^+=F_W(x^+)$.
2. Buktikan batas $y^-\le F_W(x)\le y^+$ secara komponen dengan monotonisitas min dan max; batas tiap komponen tercapai pada kedua isian ekstrem. Periksa contoh manual.
3. Bentuk data uji dengan persentase hilang 10%, 20%, 40%, dan 60%, dibulatkan ke jumlah komponen yang masuk akal. Uji mask acak (seed tercatat) dan mask yang menutup komponen input terbesar.
4. Bandingkan recall dengan imputasi nol dan imputasi 0.5 pada mask yang persis sama. Hitung MAE terhadap target dan recall lengkap, rata-rata lebar $(1/m)\sum_i(y_i^+-y_i^-)$, dan proporsi komponen yang tidak berubah. Cek recall lengkap selalu berada dalam interval.
5. Jelaskan kaitan letak nilai hilang dengan komponen yang menentukan maksimum pada recall; laporkan jika interval justru terlalu lebar untuk membantu.

## Data dan Perangkat

- **Jenis dan sumber data:** Pasangan fuzzy sintetis berdimensi sekitar 10–20 input dan 3–8 output, mask hilang dibuat secara terkontrol. Tidak menyimpan informasi individu.
- **Perangkat:** Python (NumPy dan Matplotlib) atau implementasi operasi langsung; spreadsheet untuk menghitung contoh kecil.
- **Keterulangan:** simpan parameter, pola, skrip, seed dan hasil mentah; cek hasil komputasi terhadap contoh manual.

## Prasyarat

Himpunan fuzzy, matriks, urutan komponen vektor, interval, monotonisitas, rata-rata galat, Python dasar. Materi FAM dapat dipelajari di tahap awal; tidak memerlukan pengalaman melatih jaringan saraf atau perangkat keras khusus.

## Luaran Minimum

Metode batas keluaran, dua pembanding pengisian nilai, evaluasi ketepatan dan lebar interval, serta contoh yang dihitung manual. Penelitian selesai secara substantif apabila prosedur, kasus uji, hasil, dan alasan matematis yang mendukung interpretasi terdokumentasi, terlepas dari apakah dugaan awal sesuai hasil.

## Potensi Temuan

- Sebagian keluaran dapat tetap pasti walaupun ada data hilang; komponen penentu maksimum yang hilang dapat memperlebar batas.
- Pengisian 0.5 tidak harus lebih baik daripada nol. Interval lebar tetap berguna untuk menunjukkan bahwa informasi yang tersisa kurang.
- Opsional: bandingkan imputasi median dari data latih, tanpa menggunakan data lengkap uji untuk menentukan nilai isian.

Potensi hasil di atas bukan temuan penelitian yang telah diverifikasi; contoh numerik hanya ilustrasi.

## Kelayakan untuk S1

Operasi dasar FAM berupa minimum/perkalian dan maksimum pada matriks kecil. Data sintetis memungkinkan mahasiswa mengendalikan variabel tanpa menunggu akses data. Mulai dari contoh manual, lalu implementasikan satu model utama dan eksperimen terbatas sebelum menambah perluasan. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika hasil dan tulisan mendukung; bukan syarat atau jaminan.

## Bacaan Awal

- Marcos Eduardo Valle (2018), [Fuzzy Associative Memories: Theory and Applications](https://www.ime.unicamp.br/~valle/PDFfiles/Talk2018_WCCI_FuzzyAssociativeMemories.pdf), bahan tutorial WCCI. Bagian max-min, max-product, dan max-C menjelaskan konstruksi yang dipakai pada rancangan ini.
- Kata kunci pendalaman: fuzzy associative memory, max-min FAM, correlation-minimum encoding, missing data, rekonstruksi, interval, max-min.

Konstruksi dasar telah diperiksa pada bahan pengantar tersebut; tinjauan artikel untuk pertanyaan khusus belum lengkap. Tidak ada klaim kebaruan.

## Pertanyaan Terbuka

Pilih ukuran input, distribusi mask, dan definisi keluaran yang cukup pasti (misalnya lebar interval maksimal 0.1).

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
