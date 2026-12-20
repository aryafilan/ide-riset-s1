# Analisis Kapasitas Penyimpanan Efektif pada Fuzzy Associative Memory Max-Min

| Metadata | Nilai |
| --- | --- |
| ID | S1-0013 |
| Bidang utama | fuzzy |
| Bidang terkait | Tidak ada |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Inti Ide

Satu matriks FAM dapat menyimpan lebih dari satu pasangan pola dengan mengambil maksimum dari kontribusi setiap pasangan. Namun, kontribusi pasangan yang berbeda dapat saling menutupi. Pertanyaannya bukan berapa banyak pola secara fisik dapat dimasukkan, melainkan berapa banyak pola masih dapat dipanggil kembali dengan mutu yang dapat diterima. Kapasitas yang dikaji didefinisikan untuk model, data, dan ambang galat tertentu.

## Objek Penelitian

- **Objek matematika:** FAM heteroasosiatif max-min dengan satu matriks berukuran tetap dan jumlah pasangan latih bertambah.
- **Input/kondisi:** pasangan pola latih dan input recall.
- **Fokus analisis:** Jumlah asosiasi K dalam awalan urutan latih; ukuran matriks dan aturan encoding/recall tetap dalam satu percobaan.
- **Keluaran:** Galat recall bersih bagi semua pola yang disimpan, kapasitas efektif menurut ambang, dan pengaruh bentuk pola.

### Mengenal FAM dari Dasar

Fuzzy Associative Memory (FAM) adalah model yang menyimpan pasangan pola. Pola direpresentasikan sebagai vektor fuzzy: $a^r\in[0,1]^n$ adalah input ke-$r$, sedangkan $b^r\in[0,1]^m$ adalah target output-nya. Heteroasosiatif berarti target dapat berbeda dari input dan kedua dimensi tidak harus sama. Angka 0 hingga 1 menyatakan derajat keanggotaan, bukan peluang. Misalkan terdapat $K$ pasangan. Untuk suatu t-norm $T$ (operasi irisan fuzzy), matriks memori berukuran $m\times n$ dibangun dan dibaca dengan

$$
w_{ij}=\max_{1\le r\le K}T(b_i^r,a_j^r),\qquad
F_W(x)_i=\max_{1\le j\le n}T(w_{ij},x_j).
$$

Proses membentuk matriks disebut encoding, sedangkan proses memperoleh keluaran disebut recall. Pada FAM max-min, $T(u,v)=\min(u,v)$. Model max-product memakai $T(u,v)=uv$. Untuk mengukur perbedaan dua vektor berdimensi $d$, gunakan $\operatorname{MAE}(y,z)=\frac1d\sum_{i=1}^d |y_i-z_i|$. MAE bernilai nol tepat ketika seluruh komponennya sama.

### Contoh Numerik

Simpan $a^1=(1,0)$ dan $b^1=(1,0)$: recall pola pertama adalah $(1,0)$. Tambahkan $a^2=(1,1)$ dan $b^2=(0,1)$. Matriks baru $W=\begin{pmatrix}1&0\\1&1\end{pmatrix}$; recall pada $a^1$ menjadi $(1,1)$, tidak lagi sama dengan target. Dengan ambang MAE 0.1, memori satu asosiasi lulus, tetapi memori dua asosiasi gagal karena galat pola pertama 0.5. Ini contoh interferensi, bukan kapasitas universal.

## Mengapa Masalah Ini Penting?

Ukuran matriks yang tetap tidak berarti jumlah asosiasi yang dapat dipanggil akurat juga tetap. Definisi kapasitas efektif memungkinkan evaluasi terukur pada model penyimpanan tertentu tanpa membuat klaim tentang semua jenis FAM.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana jumlah dan tingkat tumpang tindih pola memengaruhi kapasitas efektif FAM max-min pada ukuran matriks tetap?

## Ruang Lingkup

- Gunakan input latih normal, output fuzzy, dimensi misalnya input 10 dan output 5; variasikan K antara 1 dan 30.
- Bentuk himpunan latih bersarang: K berikutnya menambahkan satu pasangan, tanpa menghapus pola sebelumnya.
- Evaluasi recall pada semua input bersih; fokus bukan generalisasi ke data tak dikenal atau kapasitas arsitektur FAM lain.

## Arah Metode

1. Verifikasi kasus satu pasangan dan contoh interferensi dua pasangan secara manual.
2. Buat beberapa urutan pasangan sintetis dengan pemilihan indeks puncak serta kepadatan nilai positif yang terkontrol. Jaga target sama pada perbandingan skenario jika memungkinkan.
3. Untuk tiap K, bentuk matriks $W^{(K)}$ dan hitung MAE tiap pola. Definisikan $E_K=\max_{r\le K}\operatorname{MAE}(F_W(a^r),b^r)$. Tetapkan $K^*$ sebagai K terbesar dalam rentang uji dengan $E_K\le\tau$ (0 jika tidak ada). Misalnya gunakan $\tau=0.1$ dan cek sensitivitas pada 0.05 dan 0.2.
4. Ulangi dengan seed tercatat, misalnya 30 urutan latih per kondisi; laporkan kurva $E_K$, median dan rentang $K^*$, dan kasus jika masih lulus pada batas K maksimum (kapasitas di luar batas belum diketahui).
5. Gunakan fakta bahwa pada input normal, recall memuat paling sedikit kontribusi pola sendiri sehingga tidak lebih rendah dari target, dan W hanya meningkat ketika pola ditambah. Karena itu $E_K$ tidak turun pada urutan bersarang; selidiki besarnya peningkatan dan struktur yang menyebabkan interferensi.

## Data dan Perangkat

- **Jenis dan sumber data:** Pola sintetis dengan dimensi, kepadatan, dan puncak yang dapat dikendalikan. Simpan urutan latih dan seed; tidak perlu dataset luar.
- **Perangkat:** Python (NumPy dan Matplotlib) atau implementasi operasi langsung; spreadsheet untuk menghitung contoh kecil.
- **Keterulangan:** simpan parameter, pola, skrip, seed dan hasil mentah; cek hasil komputasi terhadap contoh manual.

## Prasyarat

Himpunan fuzzy, matriks, operasi max-min, konsep maksimum, ukuran galat, dasar simulasi Python. Materi FAM dapat dipelajari di tahap awal; tidak memerlukan pengalaman melatih jaringan saraf atau perangkat keras khusus.

## Luaran Minimum

Definisi kapasitas efektif, eksperimen jumlah pola bertambah, kurva galat bersih, dan interpretasi dari kasus kecil. Penelitian selesai secara substantif apabila prosedur, kasus uji, hasil, dan alasan matematis yang mendukung interpretasi terdokumentasi, terlepas dari apakah dugaan awal sesuai hasil.

## Potensi Temuan

- Pola dengan komponen input yang banyak bertumpang tindih dapat lebih cepat menimbulkan interferensi, terutama jika target berbeda.
- Bila kapasitas tidak banyak berbeda antar kondisi, jelaskan apakah desain target, ambang, atau ukuran pola yang membatasi perbedaan.
- Opsional: variasikan dimensi input sambil mempertahankan skema pembentukan pola.

Potensi hasil di atas bukan temuan penelitian yang telah diverifikasi; contoh numerik hanya ilustrasi.

## Kelayakan untuk S1

Operasi dasar FAM berupa minimum/perkalian dan maksimum pada matriks kecil. Data sintetis memungkinkan mahasiswa mengendalikan variabel tanpa menunggu akses data. Mulai dari contoh manual, lalu implementasikan satu model utama dan eksperimen terbatas sebelum menambah perluasan. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika hasil dan tulisan mendukung; bukan syarat atau jaminan.

## Bacaan Awal

- Marcos Eduardo Valle (2018), [Fuzzy Associative Memories: Theory and Applications](https://www.ime.unicamp.br/~valle/PDFfiles/Talk2018_WCCI_FuzzyAssociativeMemories.pdf), bahan tutorial WCCI. Bagian max-min, max-product, dan max-C menjelaskan konstruksi yang dipakai pada rancangan ini.
- Kata kunci pendalaman: fuzzy associative memory, max-min FAM, correlation-minimum encoding, kapasitas, interferensi, cross-talk, max-min.

Konstruksi dasar telah diperiksa pada bahan pengantar tersebut; tinjauan artikel untuk pertanyaan khusus belum lengkap. Tidak ada klaim kebaruan.

## Pertanyaan Terbuka

Tentukan ambang utama, rentang K, dan definisi tumpang tindih (misalnya rata-rata minimum antarpasangan input); bukan pengukuran kapasitas mutlak.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
