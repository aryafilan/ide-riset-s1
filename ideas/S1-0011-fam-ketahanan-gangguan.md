# Ketahanan Fuzzy Associative Memory terhadap Gangguan pada Pola Masukan

| Metadata | Nilai |
| --- | --- |
| ID | S1-0011 |
| Bidang utama | fuzzy |
| Bidang terkait | Tidak ada |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Sekilas

- **Masalah:** Galat recall FAM max-min pada input terganggu bercampur antara kesalahan bawaan memori dan efek gangguan itu sendiri, sehingga belum jelas seberapa besar gangguan yang masih dapat ditoleransi dan komponen mana yang paling menentukan.
- **Kontribusi:** Prosedur yang memisahkan galat bawaan dari galat akibat gangguan, kurva toleransi empiris terhadap besar dan arah gangguan, serta katalog kasus gagal yang dijelaskan melalui komponen penentu maksimum.
- **Penerapan:** Deteksi kerusakan mesin, pengenalan huruf hasil pindai, sortasi mutu panen, sistem rekomendasi, dan pembelajaran konsep AI.
- **Ruang eksplorasi:** Arah gangguan, gangguan terarah pada komponen dominan, tingkat tumpang tindih pola, operator max-product, dan perbandingan dengan batas analitis.

## Masalah Penelitian

Bayangkan sistem harus mengingat pasangan pola yang tersimpan, misalnya ciri suatu bentuk dan kode pengenalnya. Jika beberapa ciri berubah karena pembacaan kurang teliti, apakah keluaran masih mendekati kode yang benar? Pertanyaan ini tampak sederhana, tetapi galat yang teramati tidak murni berasal dari gangguan. Pada contoh di bagian Bekal Teori, input yang sama sekali tidak terganggu pun sudah menghasilkan galat 0.15 karena pola-pola yang disimpan saling tumpang tindih; gangguan kecil kemudian menaikkannya menjadi 0.30. Bila kedua sumber ini dicampur, memori yang sejak awal tidak sempurna dapat keliru dinilai "tidak tahan gangguan".

Masalahnya adalah bagaimana mengukur ketahanan satu memori yang sudah dibentuk secara adil, yaitu dengan memisahkan galat bawaan dari galat tambahan, serta menjelaskan mengapa sebagian pola tetap stabil sementara pola lain cepat menyimpang. Fokusnya ketahanan memori tetap, bukan membandingkan algoritma pelatihan.

## Mengapa Masalah Ini Penting?

Kesalahan yang tercipta oleh tumpang tindih pola tidak boleh dianggap efek gangguan pengukuran. Memisahkan keduanya membantu menjelaskan kapan memori masih berguna dan bagaimana pola atau komponen tertentu memengaruhi perubahan hasil.

## Contoh Penerapan

FAM memanggil kembali pola tersimpan dari masukan; ketahanan terhadap gangguan menentukan apakah sistem tetap memberi keluaran yang benar ketika data masukan tidak sempurna.

- **Deteksi kerusakan mesin dari sensor** — Pola getaran atau suhu dari sensor selalu berderau. Batas toleransi menunjukkan seberapa besar derau yang masih membuat sistem mengenali jenis kerusakan dengan benar.
- **Pengenalan huruf dari hasil pindai** — Dokumen yang buram atau terlipat memberi pola piksel yang terganggu; pemisahan galat bawaan dan galat gangguan menunjukkan sumber kesalahan pengenalan.
- **Sortasi mutu hasil panen** — Warna dan ukuran buah diukur kamera dengan pencahayaan berubah-ubah. Komponen yang paling menentukan keluaran perlu diukur paling teliti.
- **Sistem rekomendasi berbasis profil** — Profil pengguna dari isian yang tidak akurat; ketahanan memori menentukan apakah rekomendasi tetap masuk akal.
- **Pembelajaran konsep kecerdasan buatan** — Model kecil yang dapat dihitung tangan memperlihatkan secara jelas mengapa sistem kecerdasan buatan dapat salah ketika data masukannya sedikit berubah.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Prosedur evaluasi yang mencatat galat bawaan setiap pola pada input bersih ($\delta=0$) dan memisahkannya dari perubahan keluaran akibat gangguan.
- Kurva rata-rata dan maksimum galat terhadap besar gangguan, serta batas toleransi empiris setiap pola untuk beberapa konfigurasi memori.
- Penjelasan kasus gagal melalui komponen input yang mencapai maksimum pada recall.
- Pemeriksaan program memakai sifat yang sudah diketahui: perubahan keluaran max-min tidak melebihi perubahan input dalam norma maksimum.

Sifat pada butir terakhir dipakai sebagai kontrol, bukan diklaim sebagai temuan. Kontribusi utama bersifat analitis-eksperimental pada model dan data terkontrol.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana tingkat dan arah gangguan pada vektor input memengaruhi galat rekonstruksi FAM max-min dengan matriks memori tetap?

Subpertanyaan:

1. Berapa galat bawaan setiap pola pada input bersih, dan bagaimana galat itu dipisahkan dari galat akibat gangguan?
2. Pada tingkat gangguan berapa recall setiap pola melewati ambang toleransi, dan apakah gangguan menurun, meningkat, atau dua arah memberi pola kesalahan berbeda?
3. Komponen input mana yang paling menentukan perubahan keluaran, dan mengapa?

## Arah Eksplorasi

Cabang berikut dikerjakan setelah luaran minimum tercapai; mahasiswa cukup memilih satu atau dua.

- **Arah gangguan** — Apakah gangguan yang hanya menurunkan nilai lebih merusak daripada gangguan yang hanya menaikkan nilai pada besar yang sama? Yang divariasikan: tanda gangguan.
- **Gangguan terarah** — Apakah mengganggu hanya komponen yang mencapai maksimum pada recall lebih berbahaya daripada gangguan acak pada jumlah komponen yang sama? Yang divariasikan: lokasi komponen yang diganggu.
- **Tumpang tindih pola** — Apakah memori dengan pola input yang banyak beririsan memiliki batas toleransi lebih kecil? Kaitkan dengan [S1-0013](S1-0013-fam-kapasitas-penyimpanan.md). Yang divariasikan: tingkat tumpang tindih antarpola.
- **Operator lain** — Apakah FAM max-product lebih atau kurang tahan gangguan daripada max-min pada data yang sama? Kaitkan dengan [S1-0012](S1-0012-fam-pengaruh-t-norm.md). Yang divariasikan: t-norm pada encoding dan recall.
- **Batas analitis dan empiris** — Seberapa dekat perubahan keluaran yang teramati dengan batas $d_\infty(y,y_0)\le d_\infty(x,a)$, dan pada konfigurasi apa batas itu tercapai? Yang divariasikan: besar gangguan dan struktur matriks.

## Objek Penelitian

- **Objek matematika:** FAM heteroasosiatif max-min dengan pasangan vektor fuzzy dan matriks memori tetap.
- **Input/kondisi:** pasangan pola latih dan input recall.
- **Fokus analisis:** Besar gangguan pada input; matriks memori, pasangan latih, dan operator tidak berubah.
- **Keluaran:** Galat rekonstruksi terhadap target, perubahan keluaran terhadap keluaran bersih, dan batas toleransi.

## Bekal Teori

### Mengenal FAM dari Dasar

Fuzzy Associative Memory (FAM) adalah model yang menyimpan pasangan pola. Pola direpresentasikan sebagai vektor fuzzy: $a^r\in[0,1]^n$ adalah input ke-$r$, sedangkan $b^r\in[0,1]^m$ adalah target output-nya. Heteroasosiatif berarti target dapat berbeda dari input dan kedua dimensi tidak harus sama. Angka 0 hingga 1 menyatakan derajat keanggotaan, bukan peluang. Misalkan terdapat $K$ pasangan. Untuk suatu t-norm $T$ (operasi irisan fuzzy), matriks memori berukuran $m\times n$ dibangun dan dibaca dengan

$$
w_{ij}=\max_{1\le r\le K}T(b_i^r,a_j^r),\qquad
F_W(x)_i=\max_{1\le j\le n}T(w_{ij},x_j).
$$

Proses membentuk matriks disebut encoding, sedangkan proses memperoleh keluaran disebut recall. Pada FAM max-min, $T(u,v)=\min(u,v)$. Model max-product memakai $T(u,v)=uv$. Untuk mengukur perbedaan dua vektor berdimensi $d$, gunakan $\operatorname{MAE}(y,z)=\frac1d\sum_{i=1}^d |y_i-z_i|$. MAE bernilai nol tepat ketika seluruh komponennya sama.

### Contoh Numerik

Ambil dua asosiasi $a^1=(1,0.2)$ dengan $b^1=(1,0)$ dan $a^2=(0.3,1)$ dengan $b^2=(0,1)$. Matriks memori max-min adalah $W=\begin{pmatrix}1&0.2\\0.3&1\end{pmatrix}$. Input bersih $a^1$ menghasilkan $(1,0.3)$, sehingga galat terhadap target sudah ada. Untuk input terganggu $x=(0.8,0.4)$, keluaran menjadi $(0.8,0.4)$; galat absolut rata-rata terhadap target berubah dari $0.15$ menjadi $0.30$. Contoh memperlihatkan bahwa memori bersih harus diperiksa sebelum menilai ketahanan.

## Ruang Lingkup

- Gunakan 3–10 asosiasi heteroasosiatif, dimensi input 8–20 dan output 3–8; input latih dinormalisasi sehingga memiliki sedikitnya satu komponen bernilai 1.
- Gangguan diketahui dan dibatasi. Bandingkan gangguan hanya menurun, hanya meningkat, serta dua arah; nilai hasil dibatasi ke interval [0,1].
- Tidak mengubah jumlah pola, operator, atau matriks memori selama satu eksperimen.

## Arah Metode

1. Pelajari encoding dan recall max-min; hitung contoh manual dan cek dengan program.
2. Untuk setiap pola asli, catat keluaran dan galat MAE terhadap target; catat juga perubahan keluaran $d_\infty(y,y_0)=\max_i|y_i-y_{0i}|$.
3. Buat input $x_j=\min(1,\max(0,a_j+\eta_j))$ dengan $\eta_j$ dari gangguan terbatas $[-\delta,\delta]$ atau interval satu arah. Uji $\delta=0,0.05,\ldots,0.5$, misalnya 30 realisasi per pola per tingkat dan seed tercatat.
4. Buat kurva rata-rata dan maksimum galat, serta persentase recall dengan MAE tidak melebihi toleransi yang disepakati (misalnya 0.1). Bila pola telah gagal pada $\delta=0$, laporkan terpisah.
5. Periksa secara analitis bahwa untuk $W$ tetap, perubahan keluaran max-min tidak melebihi perubahan input dalam norma maksimum; gunakan sebagai pemeriksaan program, bukan klaim temuan baru. Identifikasi komponen yang mencapai maksimum pada recall dan jelaskan kasus kegagalan.

## Data dan Perangkat

- **Jenis dan sumber data:** Pola sintetis dengan derajat keanggotaan 0–1, sebagian jarang dan sebagian rapat; simpan pasangan latih, parameter, serta seed. Tidak diperlukan data pribadi atau dataset nyata.
- **Perangkat:** Python (NumPy dan Matplotlib) atau implementasi operasi langsung; spreadsheet untuk menghitung contoh kecil.
- **Keterulangan:** simpan parameter, pola, skrip, seed dan hasil mentah; cek hasil komputasi terhadap contoh manual.

## Prasyarat

Himpunan fuzzy, operasi minimum dan maksimum, matriks, nilai mutlak, dasar Python dan membaca grafik. Materi FAM dapat dipelajari di tahap awal; tidak memerlukan pengalaman melatih jaringan saraf atau perangkat keras khusus.

## Luaran Minimum

Perhitungan manual, kurva galat terhadap besar gangguan, batas toleransi empiris, dan analisis penyebab kegagalan. Penelitian selesai secara substantif apabila prosedur, kasus uji, hasil, dan alasan matematis yang mendukung interpretasi terdokumentasi, terlepas dari apakah dugaan awal sesuai hasil.

## Potensi Temuan

- Recall dapat bertahan pada gangguan kecil tetapi berubah ketika komponen dominan terganggu.
- Gangguan positif dan negatif dapat memberi pola kesalahan berbeda. Bila pengaruhnya rendah atau tidak teratur, jelaskan berdasarkan konfigurasi $W$ dan galat awal.

Potensi hasil di atas bukan temuan penelitian yang telah diverifikasi; contoh numerik hanya ilustrasi.

## Kelayakan untuk S1

Operasi dasar FAM berupa minimum/perkalian dan maksimum pada matriks kecil. Data sintetis memungkinkan mahasiswa mengendalikan variabel tanpa menunggu akses data. Mulai dari contoh manual, lalu implementasikan satu model utama dan eksperimen terbatas sebelum menambah perluasan. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika hasil dan tulisan mendukung; bukan syarat atau jaminan.

## Bacaan Awal

- Marcos Eduardo Valle (2018), [Fuzzy Associative Memories: Theory and Applications](https://www.ime.unicamp.br/~valle/PDFfiles/Talk2018_WCCI_FuzzyAssociativeMemories.pdf), bahan tutorial WCCI. Bagian max-min, max-product, dan max-C menjelaskan konstruksi yang dipakai dalam penelitian ini.
- Kata kunci pendalaman: fuzzy associative memory, max-min FAM, correlation-minimum encoding, ketahanan, noise, sensitivitas, max-min.

Konstruksi dasar telah diperiksa pada bahan pengantar tersebut; tinjauan artikel untuk pertanyaan khusus belum lengkap. Tidak ada klaim kebaruan.

## Ide Terkait

- [S1-0012 — Pengaruh pilihan t-norm](S1-0012-fam-pengaruh-t-norm.md): model sama, variabel berupa operator.
- [S1-0013 — Kapasitas penyimpanan](S1-0013-fam-kapasitas-penyimpanan.md): tumpang tindih pola yang memengaruhi ketahanan juga membatasi kapasitas.
- [S1-0014 — FAM pada data tidak lengkap](S1-0014-fam-data-tidak-lengkap.md): input tidak sempurna dalam bentuk lain: nilai hilang, bukan nilai terganggu.

## Pertanyaan Terbuka

Pilih nilai toleransi yang bermakna bagi target fuzzy serta cara membentuk pola jarang dan rapat; jika klasifikasi tambahan dipakai, tentukan aturan penanganan seri.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Struktur diperbarui: ringkasan sekilas, masalah penelitian, kontribusi yang diharapkan, subpertanyaan, arah eksplorasi, dan ide terkait dipertegas; pengantar teori dipindahkan ke Bekal Teori.
- 2026-12-20 — Judul dipertegas: kata "Analisis" dihapus agar judul langsung menyebut objek dan sifat yang dikaji.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
