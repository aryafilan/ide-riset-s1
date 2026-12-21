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

## Sekilas

- **Masalah:** Komponen input yang tidak terbaca sering diisi nol atau nilai tengah, padahal nilainya tidak diketahui, sehingga belum jelas seberapa besar ketidakpastian keluaran FAM akibat data hilang dan kapan pengisian sederhana menyesatkan.
- **Kontribusi:** Batas bawah dan atas keluaran yang dapat dibuktikan, ukuran lebar ketidakpastian, dan perbandingan adil dengan imputasi sederhana pada data hilang yang sama.
- **Penerapan:** Sensor pemantauan yang mati, survei dengan jawaban kosong, diagnosis kerusakan mesin, citra tertutup sebagian, dan seleksi berkas tidak lengkap.
- **Ruang eksplorasi:** Data hilang terarah dibandingkan acak, imputasi dari data latih, syarat keluaran tetap pasti, gabungan dengan gangguan, dan operator lain.

## Masalah Penelitian

Jika suatu pola memiliki sepuluh komponen tetapi tiga nilainya tidak terbaca, ketiga komponen itu tidak berarti berderajat keanggotaan nol; nilainya belum diketahui. Mengisinya dengan nol atau 0.5 memang praktis, tetapi mengubah makna fuzzy dan dapat memberi keluaran yang tampak pasti padahal tidak. Pada contoh di bagian Bekal Teori, satu komponen keluaran tetap pasti meskipun ada data hilang, sedangkan komponen lainnya dapat bernilai di mana saja antara 0.3 dan 1.

Masalahnya adalah mengukur seberapa besar ketidakpastian keluaran FAM akibat data hilang, menentukan komponen mana yang tetap dapat dipercaya, dan menilai kapan pengisian sederhana menghasilkan galat besar.

## Mengapa Masalah Ini Penting?

Memperlakukan data yang hilang sebagai angka nol dapat mengubah makna fuzzy. Mengetahui rentang keluaran membantu memisahkan hasil yang tetap stabil dari hasil yang belum dapat ditentukan.

## Contoh Penerapan

Batas bawah dan atas keluaran memberi pesan yang praktis: keputusan sudah pasti walaupun data tidak lengkap, atau data tambahan memang diperlukan.

- **Sensor yang mati pada sistem pemantauan** — Stasiun cuaca atau sensor pertanian kadang tidak mengirim data. Komponen keluaran yang tetap pasti dapat langsung dipakai, sedangkan yang intervalnya lebar menandakan sensor harus diperbaiki dahulu.
- **Survei dengan jawaban kosong** — Responden melewati sebagian pertanyaan; batas keluaran menunjukkan apakah kategori responden tetap dapat ditentukan tanpa menebak jawabannya.
- **Diagnosis kerusakan mesin** — Bila sebagian sensor rusak, teknisi dapat melihat kerusakan mana yang sudah pasti dan mana yang perlu pemeriksaan tambahan.
- **Pengenalan citra yang tertutup sebagian** — Bagian citra yang tertutup diperlakukan sebagai nilai tidak diketahui, bukan nol; interval keluaran menunjukkan apakah objek masih dapat dikenali.
- **Seleksi berkas tidak lengkap** — Pada seleksi administrasi, batas keluaran menunjukkan pelamar yang keputusannya sudah pasti dan pelamar yang perlu diminta melengkapi berkas.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Metode batas keluaran (isi 0 dan isi 1) beserta bukti singkat berbasis monotonisitas minimum dan maksimum.
- Kurva lebar interval dan galat terhadap persentase data hilang, untuk pola kehilangan acak dan terarah.
- Perbandingan imputasi nol dan 0.5 pada pola kehilangan yang persis sama.
- Penjelasan mengapa sebagian komponen keluaran tetap pasti walaupun ada data hilang.

Batas interval bersifat deterministik, bukan model probabilistik; kontribusinya adalah pengukuran dan penjelasan ketidakpastian pada data terkontrol.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana jumlah dan posisi komponen yang hilang memengaruhi lebar batas keluaran dan galat rekonstruksi pada FAM max-min?

Subpertanyaan:

1. Bagaimana batas bawah dan atas keluaran dihitung, dan mengapa batas tersebut valid untuk setiap kemungkinan nilai yang hilang?
2. Bagaimana proporsi dan posisi komponen yang hilang memengaruhi lebar interval keluaran?
3. Kapan imputasi nol atau 0.5 menghasilkan galat besar dibandingkan recall dengan data lengkap?

## Arah Eksplorasi

Cabang berikut dikerjakan setelah luaran minimum tercapai; mahasiswa cukup memilih satu atau dua.

- **Kehilangan terarah** — Apakah hilangnya komponen bernilai tinggi memperlebar interval jauh lebih besar daripada kehilangan acak dengan jumlah sama? Yang divariasikan: lokasi komponen yang hilang.
- **Imputasi dari data latih** — Apakah pengisian dengan median komponen pada data latih lebih baik daripada nol atau 0.5, tanpa memakai data lengkap uji? Yang divariasikan: aturan imputasi.
- **Syarat komponen pasti** — Rumuskan dan uji syarat agar komponen keluaran ke-$i$ tidak terpengaruh data hilang, yaitu $y_i^+=y_i^-$. Yang divariasikan: struktur matriks dan pola kehilangan.
- **Data hilang dan gangguan** — Bagaimana lebar interval dan galat berubah ketika komponen yang teramati juga terganggu? Kaitkan dengan [S1-0011](S1-0011-fam-ketahanan-gangguan.md). Yang divariasikan: besar gangguan.
- **Operator lain** — Apakah batas yang sama berlaku dan lebih sempit pada FAM max-product? Kaitkan dengan [S1-0012](S1-0012-fam-pengaruh-t-norm.md). Yang divariasikan: t-norm.

## Objek Penelitian

- **Objek matematika:** FAM max-min dengan matriks tetap dan sebagian komponen input tidak diketahui, direpresentasikan sebagai interval [0,1].
- **Input/kondisi:** pasangan pola latih dan input recall.
- **Fokus analisis:** Proporsi dan lokasi komponen yang hilang saat recall; encoding menggunakan data lengkap dan $W$ tidak berubah.
- **Keluaran:** Vektor batas bawah dan atas keluaran, lebar interval, galat point estimate terhadap target dan keluaran lengkap.

## Bekal Teori

### Mengenal FAM dari Dasar

Fuzzy Associative Memory (FAM) adalah model yang menyimpan pasangan pola. Pola direpresentasikan sebagai vektor fuzzy: $a^r\in[0,1]^n$ adalah input ke-$r$, sedangkan $b^r\in[0,1]^m$ adalah target output-nya. Heteroasosiatif berarti target dapat berbeda dari input dan kedua dimensi tidak harus sama. Angka 0 hingga 1 menyatakan derajat keanggotaan, bukan peluang. Misalkan terdapat $K$ pasangan. Untuk suatu t-norm $T$ (operasi irisan fuzzy), matriks memori berukuran $m\times n$ dibangun dan dibaca dengan

$$
w_{ij}=\max_{1\le r\le K}T(b_i^r,a_j^r),\qquad
F_W(x)_i=\max_{1\le j\le n}T(w_{ij},x_j).
$$

Proses membentuk matriks disebut encoding, sedangkan proses memperoleh keluaran disebut recall. Pada FAM max-min, $T(u,v)=\min(u,v)$. Model max-product memakai $T(u,v)=uv$. Untuk mengukur perbedaan dua vektor berdimensi $d$, gunakan $\operatorname{MAE}(y,z)=\frac1d\sum_{i=1}^d |y_i-z_i|$. MAE bernilai nol tepat ketika seluruh komponennya sama.

### Contoh Numerik

Gunakan $W=\begin{pmatrix}1&0.2\\0.3&1\end{pmatrix}$ dan input $(0.8,?)$. Jika komponen kedua diisi 0, keluaran $(0.8,0.3)$; jika diisi 1, keluaran $(0.8,1)$. Jadi keluaran pertama pasti 0.8, sedangkan keluaran kedua dapat berkisar dari 0.3 sampai 1. Jika nilai sebenarnya 0.4, recall lengkap $(0.8,0.4)$ berada dalam kedua batas. Nilai pengisian tengah 0.5 menghasilkan $(0.8,0.5)$, bukan jaminan prediksi yang tepat.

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

Potensi hasil di atas bukan temuan penelitian yang telah diverifikasi; contoh numerik hanya ilustrasi.

## Kelayakan untuk S1

Operasi dasar FAM berupa minimum/perkalian dan maksimum pada matriks kecil. Data sintetis memungkinkan mahasiswa mengendalikan variabel tanpa menunggu akses data. Mulai dari contoh manual, lalu implementasikan satu model utama dan eksperimen terbatas sebelum menambah perluasan. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika hasil dan tulisan mendukung; bukan syarat atau jaminan.

## Bacaan Awal

- Marcos Eduardo Valle (2018), [Fuzzy Associative Memories: Theory and Applications](https://www.ime.unicamp.br/~valle/PDFfiles/Talk2018_WCCI_FuzzyAssociativeMemories.pdf), bahan tutorial WCCI. Bagian max-min, max-product, dan max-C menjelaskan konstruksi yang dipakai dalam penelitian ini.
- Kata kunci pendalaman: fuzzy associative memory, max-min FAM, correlation-minimum encoding, missing data, rekonstruksi, interval, max-min.

Konstruksi dasar telah diperiksa pada bahan pengantar tersebut; tinjauan artikel untuk pertanyaan khusus belum lengkap. Tidak ada klaim kebaruan.

## Ide Terkait

- [S1-0011 — Ketahanan FAM terhadap gangguan](S1-0011-fam-ketahanan-gangguan.md): input tidak sempurna dalam bentuk lain: nilai terganggu, bukan hilang.
- [S1-0012 — Pengaruh pilihan t-norm](S1-0012-fam-pengaruh-t-norm.md): batas keluaran dapat diuji pada operator lain.

## Pertanyaan Terbuka

Pilih ukuran input, distribusi mask, dan definisi keluaran yang cukup pasti (misalnya lebar interval maksimal 0.1).

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Struktur diperbarui: ringkasan sekilas, masalah penelitian, kontribusi yang diharapkan, subpertanyaan, arah eksplorasi, dan ide terkait dipertegas; pengantar teori dipindahkan ke Bekal Teori.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
