# Analisis Stabilitas Pola Lama ketika Asosiasi Baru Ditambahkan pada Fuzzy Associative Memory

| Metadata | Nilai |
| --- | --- |
| ID | S1-0015 |
| Bidang utama | fuzzy |
| Bidang terkait | Tidak ada |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Inti Ide

Sistem yang telah mengingat beberapa asosiasi mungkin perlu mempelajari asosiasi baru. Penelitian mencari tahu apakah penambahan satu pasangan tertentu mengubah recall pola lama, serta komponen matriks mana yang menjadi penyebabnya. Berbeda dengan analisis kapasitas yang meneliti jumlah total pola, fokusnya adalah dampak lokal dari satu pembaruan pada memori awal yang sama.

## Objek Penelitian

- **Objek matematika:** FAM heteroasosiatif max-min dengan pembaruan inkremental satu asosiasi dan sekumpulan pola lama tetap.
- **Input/kondisi:** pasangan pola latih dan input recall.
- **Fokus analisis:** Satu pasangan baru $(a^*,b^*)$ dengan tingkat kemiripan terhadap pola lama yang dikontrol; memori awal dan pola lama tetap.
- **Keluaran:** Perubahan matriks, perubahan recall tiap pola lama, indikator recall pola baru, dan kondisi stabilitas.

### Mengenal FAM dari Dasar

Fuzzy Associative Memory (FAM) adalah model yang menyimpan pasangan pola. Pola direpresentasikan sebagai vektor fuzzy: $a^r\in[0,1]^n$ adalah input ke-$r$, sedangkan $b^r\in[0,1]^m$ adalah target output-nya. Heteroasosiatif berarti target dapat berbeda dari input dan kedua dimensi tidak harus sama. Angka 0 hingga 1 menyatakan derajat keanggotaan, bukan peluang. Misalkan terdapat $K$ pasangan. Untuk suatu t-norm $T$ (operasi irisan fuzzy), matriks memori berukuran $m\times n$ dibangun dan dibaca dengan

$$
w_{ij}=\max_{1\le r\le K}T(b_i^r,a_j^r),\qquad
F_W(x)_i=\max_{1\le j\le n}T(w_{ij},x_j).
$$

Proses membentuk matriks disebut encoding, sedangkan proses memperoleh keluaran disebut recall. Pada FAM max-min, $T(u,v)=\min(u,v)$. Model max-product memakai $T(u,v)=uv$. Untuk mengukur perbedaan dua vektor berdimensi $d$, gunakan $\operatorname{MAE}(y,z)=\frac1d\sum_{i=1}^d |y_i-z_i|$. MAE bernilai nol tepat ketika seluruh komponennya sama.

### Contoh Numerik

Simpan $a=(1,0.2)$, $b=(1,0)$ dengan $W=\begin{pmatrix}1&0.2\\0&0\end{pmatrix}$. Recall bersih adalah $(1,0)$. Penambahan $a^*=(0,1), b^*=(0,1)$ membuat baris kedua $(0,1)$: recall lama berubah menjadi $(1,0.2)$. Apabila komponen kedua input lama bernilai 0, penambahan yang sama tidak akan mengubah recall lama. Jadi yang menentukan bukan hanya apakah W berubah, melainkan apakah perubahan tersebut aktif pada input lama.

## Mengapa Masalah Ini Penting?

Dua memori dengan jumlah asosiasi sama dapat berbeda dampaknya ketika menerima pembaruan. Menghubungkan perubahan elemen matriks dengan perubahan output memungkinkan diagnosis matematis tentang interferensi.

## Rumusan Masalah

**Pertanyaan utama:** Dalam kondisi apa penambahan satu asosiasi baru tidak mengubah atau paling banyak mengubah recall asosiasi lama pada FAM max-min?

## Ruang Lingkup

- Gunakan satu memori awal dengan 3–8 pasangan normal, kemudian uji kandidat pasangan baru secara terpisah dari memori awal yang sama (bukan ditambahkan beruntun).
- Fokus pada perubahan recall bersih pola lama dan mutu recall pola baru; tidak membandingkan arsitektur neural lain.
- Perbandingan menggunakan matriks max-min tanpa proses penghapusan atau optimasi kembali.

## Arah Metode

1. Bangun memori awal $W$ dan hitung recall serta MAE tiap pola lama. Untuk satu pasangan baru, bentuk $C_{ij}=\min(b_i^*,a_j^*)$ dan $W'_{ij}=\max(W_{ij},C_{ij})$.
2. Uji secara manual dan turunkan identitas $F_{W'}(x)_i=\max(F_W(x)_i,F_C(x)_i)$. Maka recall tidak berubah tepat ketika $F_C(x)_i\le F_W(x)_i$ untuk seluruh komponen. Gunakan identitas sebagai kontrol dan dasar analisis, bukan klaim novelty.
3. Buat kandidat pasangan baru dengan kombinasi kemiripan input dan perbedaan target tinggi/rendah. Misalnya ukur kemiripan input melalui $1-\operatorname{MAE}(a,a^*)$ terhadap satu pola lama acuan dan ukur perbedaan target melalui MAE; laporkan dampak pada semua pola lama.
4. Untuk setiap kandidat, laporkan jumlah elemen W yang naik, perubahan recall maksimum/MAE lama, proporsi pola lama yang tepat tidak berubah (toleransi komputasi eksplisit), serta MAE pola baru. Simpan seed, memori awal dan semua kandidat.
5. Telusuri contoh stabil dan tidak stabil memakai identitas tadi. Jika kemiripan tinggi tidak selalu menyebabkan perubahan, jelaskan bagaimana nilai dan letak komponen yang mencapai maksimum berperan.

## Data dan Perangkat

- **Jenis dan sumber data:** Pola sintetis normal dengan puncak dan derajat keanggotaan terkontrol. Memori awal serta kandidat pasangan dicatat untuk reproduksi.
- **Perangkat:** Python (NumPy dan Matplotlib) atau implementasi operasi langsung; spreadsheet untuk menghitung contoh kecil.
- **Keterulangan:** simpan parameter, pola, skrip, seed dan hasil mentah; cek hasil komputasi terhadap contoh manual.

## Prasyarat

Himpunan fuzzy, max-min, matriks, identitas distributif minimum terhadap maksimum, ukuran galat, pemrograman dasar. Materi FAM dapat dipelajari di tahap awal; tidak memerlukan pengalaman melatih jaringan saraf atau perangkat keras khusus.

## Luaran Minimum

Analisis perubahan matriks dan keluaran untuk penambahan satu pola, ukuran dampak, serta karakterisasi kondisi sederhana yang menjamin kestabilan. Penelitian selesai secara substantif apabila prosedur, kasus uji, hasil, dan alasan matematis yang mendukung interpretasi terdokumentasi, terlepas dari apakah dugaan awal sesuai hasil.

## Potensi Temuan

- Perubahan banyak elemen matriks belum tentu menyebabkan perubahan recall lama.
- Pasangan dengan target berbeda dan input yang tumpang tindih berpotensi menghasilkan interferensi; contoh penyangkal atas dugaan tersebut dapat dijelaskan menggunakan identitas pembaruan.
- Opsional: gunakan kondisi stabilitas untuk menyaring calon asosiasi sebelum memperbarui memori.

Potensi hasil di atas bukan temuan penelitian yang telah diverifikasi; contoh numerik hanya ilustrasi.

## Kelayakan untuk S1

Operasi dasar FAM berupa minimum/perkalian dan maksimum pada matriks kecil. Data sintetis memungkinkan mahasiswa mengendalikan variabel tanpa menunggu akses data. Mulai dari contoh manual, lalu implementasikan satu model utama dan eksperimen terbatas sebelum menambah perluasan. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika hasil dan tulisan mendukung; bukan syarat atau jaminan.

## Bacaan Awal

- Marcos Eduardo Valle (2018), [Fuzzy Associative Memories: Theory and Applications](https://www.ime.unicamp.br/~valle/PDFfiles/Talk2018_WCCI_FuzzyAssociativeMemories.pdf), bahan tutorial WCCI. Bagian max-min, max-product, dan max-C menjelaskan konstruksi yang dipakai pada rancangan ini.
- Kata kunci pendalaman: fuzzy associative memory, max-min FAM, correlation-minimum encoding, stabilitas, pembaruan inkremental, interferensi, max-min.

Konstruksi dasar telah diperiksa pada bahan pengantar tersebut; tinjauan artikel untuk pertanyaan khusus belum lengkap. Tidak ada klaim kebaruan.

## Pertanyaan Terbuka

Sepakati ukuran kemiripan input, kriteria target berbeda, dan apakah hanya kestabilan persis atau toleransi galat tambahan yang diperlukan.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
