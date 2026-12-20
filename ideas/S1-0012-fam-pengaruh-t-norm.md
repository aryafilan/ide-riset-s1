# Pengaruh Pemilihan T-Norm terhadap Rekonstruksi Pola pada Fuzzy Associative Memory

| Metadata | Nilai |
| --- | --- |
| ID | S1-0012 |
| Bidang utama | fuzzy |
| Bidang terkait | Tidak ada |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Sekilas

- **Masalah:** Pilihan t-norm (minimum atau perkalian) mengubah matriks dan keluaran FAM, tetapi keluaran yang lebih kecil belum tentu lebih salah, sehingga belum jelas pada konfigurasi pola apa pilihan operator benar-benar mengubah galat.
- **Kontribusi:** Pembandingan berpasangan yang adil antara FAM max-min dan max-product, pemetaan kelompok pola tempat keduanya berbeda atau identik, dan penjelasan perbedaan melalui contoh kecil.
- **Penerapan:** Sistem pakar kendaraan, klasifikasi mutu produk, perangkat tertanam, pencocokan pola citra, dan pengajaran logika fuzzy.
- **Ruang eksplorasi:** T-norm Łukasiewicz, pemisahan efek encoding dan recall, pengaruh gangguan, syarat keluaran identik, dan kapasitas per operator.

## Masalah Penelitian

Operasi "dan" pada logika fuzzy tidak harus berupa minimum. Perkalian juga memenuhi sifat t-norm dan dipakai dua kali dalam FAM: saat membentuk matriks (encoding) dan saat membaca keluaran (recall). Karena hasil kali dua bilangan di $[0,1]$ tidak pernah melebihi minimumnya, keluaran FAM max-product tidak pernah lebih besar daripada max-min pada data yang sama. Namun, ukuran keluaran tidak sama dengan ukuran galat. Pada contoh di bagian Bekal Teori, max-min lebih dekat ke target; pada konfigurasi lain, ketika max-min melebihkan target, perkalian justru dapat membantu. Pada pola biner, kedua operator bahkan memberi hasil yang sama.

Masalahnya adalah menentukan kapan pilihan operator penting bagi galat rekonstruksi dan kapan tidak, berdasarkan sifat pola yang disimpan. Tujuannya memahami kondisi, bukan mencari operator yang selalu terbaik.

## Mengapa Masalah Ini Penting?

Operator minimum cenderung mempertahankan nilai yang lebih rendah dari pasangan, sedangkan perkalian menurunkannya lebih jauh. Nilai keluaran yang lebih kecil belum tentu lebih salah: apabila model semula melebihkan target, pengurangan justru dapat membantu.

## Contoh Penerapan

Pilihan t-norm adalah keputusan perancang sistem fuzzy. Mengetahui kapan pilihan itu memengaruhi galat membantu perancang memilih operator yang paling sesuai, atau yang paling murah dihitung bila hasilnya setara.

- **Sistem pakar diagnosis kerusakan kendaraan** — Gejala dipetakan ke jenis kerusakan; operator yang berbeda dapat menghasilkan rekomendasi perbaikan yang berbeda untuk gejala samar.
- **Klasifikasi mutu produk** — Ciri produk dinilai dengan derajat keanggotaan. Bila data hanya bernilai biner, pilihan operator tidak berpengaruh, sehingga perancang dapat memilih yang paling sederhana.
- **Perangkat tertanam berdaya rendah** — Mikrokontroler murah mempunyai daya hitung terbatas; mengetahui kapan minimum dan perkalian setara membantu menghemat komputasi.
- **Pencocokan pola citra sederhana** — Pola citra kecil disimpan dan dipanggil kembali; pemilihan operator memengaruhi seberapa tajam pola hasil rekonstruksi.
- **Pengajaran logika fuzzy** — Perbandingan operator pada contoh kecil memperlihatkan secara konkret bahwa operasi "dan" pada logika fuzzy memiliki lebih dari satu pilihan yang sah.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Protokol pembandingan berpasangan: pola latih, input uji, seed, dan metrik yang sama untuk setiap operator.
- Tabel dan visualisasi selisih galat menurut kelompok pola (biner atau bernilai interior; tumpang tindih rendah atau tinggi).
- Penjelasan kasus ketika kedua operator berbeda dan ketika identik, dengan kontrol bahwa keluaran max-product tidak melebihi max-min.
- Rangkuman kondisi tanpa pemenang tunggal, yang tetap merupakan jawaban sah atas pertanyaan penelitian.

Hubungan urutan antara kedua operator adalah fakta dasar yang dipakai sebagai kontrol; kontribusinya terletak pada pemetaan kondisi dan penjelasannya.

## Rumusan Masalah

**Pertanyaan utama:** Dalam konfigurasi pola fuzzy dan input uji apa pilihan min atau product menghasilkan perbedaan galat rekonstruksi FAM?

Subpertanyaan:

1. Untuk pola dan input biner, apakah kedua operator selalu menghasilkan keluaran identik, dan mengapa?
2. Bagaimana banyaknya nilai interior (antara 0 dan 1) dan tingkat tumpang tindih pola memengaruhi selisih galat kedua operator?
3. Apakah urutan galat kedua operator bertahan ketika input diberi gangguan terkontrol?

## Arah Eksplorasi

Cabang berikut dikerjakan setelah luaran minimum tercapai; mahasiswa cukup memilih satu atau dua.

- **T-norm Łukasiewicz** — Bagaimana $T_L(u,v)=\max(0,u+v-1)$, yang lebih kecil lagi, mengubah galat dibandingkan minimum dan perkalian? Yang divariasikan: jenis t-norm.
- **Encoding dan recall terpisah** — Tahap mana yang lebih menentukan perbedaan galat? Gunakan desain $2\times 2$: encoding min/product dan recall min/product. Yang divariasikan: operator pada tiap tahap.
- **Ketahanan per operator** — Apakah operator yang unggul pada input bersih juga unggul pada input terganggu? Kaitkan dengan [S1-0011](S1-0011-fam-ketahanan-gangguan.md). Yang divariasikan: besar gangguan.
- **Syarat keluaran identik** — Cari syarat cukup sederhana pada pola agar kedua operator menghasilkan recall yang sama, lalu uji pada data. Yang divariasikan: struktur nilai pola.
- **Kapasitas per operator** — Apakah kapasitas efektif berbeda antara max-min dan max-product? Kaitkan dengan [S1-0013](S1-0013-fam-kapasitas-penyimpanan.md). Yang divariasikan: jumlah pola yang disimpan.

## Objek Penelitian

- **Objek matematika:** FAM max-min dan max-product dengan pasangan pola fuzzy yang sama; t-norm Łukasiewicz sebagai perluasan.
- **Input/kondisi:** pasangan pola latih dan input recall.
- **Fokus analisis:** T-norm yang digunakan secara konsisten pada encoding dan recall; semua asosiasi dan input uji dipasangkan sama.
- **Keluaran:** Selisih vektor keluaran, MAE terhadap target, distribusi galat, dan penjelasan kasus berbeda.

## Bekal Teori

### Mengenal FAM dari Dasar

Fuzzy Associative Memory (FAM) adalah model yang menyimpan pasangan pola. Pola direpresentasikan sebagai vektor fuzzy: $a^r\in[0,1]^n$ adalah input ke-$r$, sedangkan $b^r\in[0,1]^m$ adalah target output-nya. Heteroasosiatif berarti target dapat berbeda dari input dan kedua dimensi tidak harus sama. Angka 0 hingga 1 menyatakan derajat keanggotaan, bukan peluang. Misalkan terdapat $K$ pasangan. Untuk suatu t-norm $T$ (operasi irisan fuzzy), matriks memori berukuran $m\times n$ dibangun dan dibaca dengan

$$
w_{ij}=\max_{1\le r\le K}T(b_i^r,a_j^r),\qquad
F_W(x)_i=\max_{1\le j\le n}T(w_{ij},x_j).
$$

Proses membentuk matriks disebut encoding, sedangkan proses memperoleh keluaran disebut recall. Pada FAM max-min, $T(u,v)=\min(u,v)$. Model max-product memakai $T(u,v)=uv$. Untuk mengukur perbedaan dua vektor berdimensi $d$, gunakan $\operatorname{MAE}(y,z)=\frac1d\sum_{i=1}^d |y_i-z_i|$. MAE bernilai nol tepat ketika seluruh komponennya sama.

### Contoh Numerik

Untuk satu asosiasi $a=(1,0.4)$, $b=(0.6,1)$, encoding minimum memberi $W_{\min}=\begin{pmatrix}0.6&0.4\\1&0.4\end{pmatrix}$, sedangkan encoding perkalian memberi $W_{\times}=\begin{pmatrix}0.6&0.24\\1&0.4\end{pmatrix}$. Pada input $x=(0.5,0.8)$, recall max-min menghasilkan $(0.5,0.5)$, sedangkan max-product menghasilkan $(0.3,0.5)$. Terhadap target $b$, MAE berturut-turut $0.30$ dan $0.40$. Pada input bersih $a$, keduanya mengembalikan $b$. Satu contoh tidak menetapkan pemenang umum.

## Ruang Lingkup

- Gunakan FAM heteroasosiatif dengan encoding correlation-T dan recall max-T; minimum dan perkalian wajib, Łukasiewicz opsional.
- Pakai pasangan latih normal pada input dan target fuzzy yang sama, jumlah pola kecil hingga sedang; gunakan input bersih dan satu tingkat gangguan terkontrol.
- Jangan membandingkan model dengan preprocessing, jumlah data, atau metrik yang berbeda.

## Arah Metode

1. Definisikan $T_{\min}(u,v)=\min(u,v)$ dan $T_\times(u,v)=uv$; sebagai pengembangan, $T_L(u,v)=\max(0,u+v-1)$. Hitung encoding dan recall manual.
2. Bentuk himpunan pola biner dan fuzzy tak biner pada dimensi yang tetap, lalu bangun satu matriks untuk setiap operator dari data persis sama.
3. Gunakan input bersih dan input terganggu yang sama antarmodel (seed sama), misalnya gangguan absolut maksimum 0.15. Hitung MAE masing-masing target, selisih MAE berpasangan dan komponen keluaran yang berubah.
4. Kelompokkan hasil menurut tingkat tumpang tindih pola dan jumlah nilai interior (0,1). Laporkan ringkasan per kelompok, termasuk seri atau perbedaan kecil.
5. Periksa hubungan antaroperator pada contoh kecil: karena product tidak melebihi minimum, matriks dan keluaran max-product juga tidak melebihi max-min untuk data sama. Hubungan nilai tidak dengan sendirinya menjamin urutan galat. Gunakan fakta sebagai kontrol.

## Data dan Perangkat

- **Jenis dan sumber data:** Pasangan vektor sintetis biner dan fuzzy berderajat 0–1 (misalnya dimensi input 10 dan output 5, 5–15 pasangan per memori). Simpan contoh, seed, dan input gangguan.
- **Perangkat:** Python (NumPy dan Matplotlib) atau implementasi operasi langsung; spreadsheet untuk menghitung contoh kecil.
- **Keterulangan:** simpan parameter, pola, skrip, seed dan hasil mentah; cek hasil komputasi terhadap contoh manual.

## Prasyarat

Himpunan fuzzy, t-norm, matriks, operasi max-min dan perkalian, perhitungan galat, dasar Python. Materi FAM dapat dipelajari di tahap awal; tidak memerlukan pengalaman melatih jaringan saraf atau perangkat keras khusus.

## Luaran Minimum

Dua model FAM yang terverifikasi, tabel dan visualisasi galat pada pola bersih dan satu skenario gangguan, serta penjelasan perbedaan. Penelitian selesai secara substantif apabila prosedur, kasus uji, hasil, dan alasan matematis yang mendukung interpretasi terdokumentasi, terlepas dari apakah dugaan awal sesuai hasil.

## Potensi Temuan

- Pola biner dapat menghasilkan keluaran identik pada input biner untuk min dan product; pola dengan nilai interior dapat membedakannya.
- Tidak ada jaminan operator dengan keluaran terbesar atau terkecil menghasilkan galat terendah. Hasil tanpa pemenang tunggal tetap menjawab pertanyaan.

Potensi hasil di atas bukan temuan penelitian yang telah diverifikasi; contoh numerik hanya ilustrasi.

## Kelayakan untuk S1

Operasi dasar FAM berupa minimum/perkalian dan maksimum pada matriks kecil. Data sintetis memungkinkan mahasiswa mengendalikan variabel tanpa menunggu akses data. Mulai dari contoh manual, lalu implementasikan satu model utama dan eksperimen terbatas sebelum menambah perluasan. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika hasil dan tulisan mendukung; bukan syarat atau jaminan.

## Bacaan Awal

- Marcos Eduardo Valle (2018), [Fuzzy Associative Memories: Theory and Applications](https://www.ime.unicamp.br/~valle/PDFfiles/Talk2018_WCCI_FuzzyAssociativeMemories.pdf), bahan tutorial WCCI. Bagian max-min, max-product, dan max-C menjelaskan konstruksi yang dipakai dalam penelitian ini.
- Kata kunci pendalaman: fuzzy associative memory, max-min FAM, correlation-minimum encoding, t-norm, max-min, max-product, rekonstruksi.

Konstruksi dasar telah diperiksa pada bahan pengantar tersebut; tinjauan artikel untuk pertanyaan khusus belum lengkap. Tidak ada klaim kebaruan.

## Ide Terkait

- [S1-0011 — Ketahanan FAM terhadap gangguan](S1-0011-fam-ketahanan-gangguan.md): perbandingan operator dapat diulang pada input terganggu.
- [S1-0013 — Kapasitas penyimpanan](S1-0013-fam-kapasitas-penyimpanan.md): kapasitas dapat dibandingkan antaroperator.

## Pertanyaan Terbuka

Sepakati desain kelompok pola dan tingkat gangguan; pembandingan tahap encoding dan recall secara terpisah hanya tambahan bila cakupan memungkinkan.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Struktur diperbarui: ringkasan sekilas, masalah penelitian, kontribusi yang diharapkan, subpertanyaan, arah eksplorasi, dan ide terkait dipertegas; pengantar teori dipindahkan ke Bekal Teori.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
