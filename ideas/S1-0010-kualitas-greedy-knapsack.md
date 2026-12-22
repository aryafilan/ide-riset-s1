# Kondisi yang Memengaruhi Kualitas Solusi Greedy pada Masalah Knapsack 0–1

| Metadata | Nilai |
| --- | --- |
| ID | S1-0010 |
| Bidang utama | optimasi |
| Bidang terkait | kombinatorika |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-22 |

## Sekilas

- **Masalah:** Greedy memilih barang satu per satu, tetapi pilihan awal yang tampak menguntungkan dapat menghalangi kombinasi yang jauh lebih baik.
- **Penerapan:** Pemilihan program, muatan kendaraan, paket bantuan, soal ujian, dan berkas cadangan.
- **Ruang eksplorasi:** Pola nilai dan bobot, kapasitas, aturan pemecahan ikatan, serta perbaikan sederhana pada greedy.

## Masalah Penelitian

Dalam masalah knapsack, setiap barang mempunyai bobot dan nilai. Barang dipilih tanpa melebihi kapasitas. Aturan greedy yang dikaji mengurutkan barang menurut nilai per bobot, lalu memasukkan setiap barang yang masih muat.

Aturan tersebut dapat gagal pada contoh yang sangat kecil. Kapasitas tersedia sepuluh. Barang pertama berbobot satu dan bernilai dua; barang kedua berbobot sepuluh dan bernilai sepuluh. Greedy memilih barang pertama karena rasionya lebih tinggi. Barang kedua kemudian tidak muat. Nilai yang diperoleh hanya dua, padahal memilih barang kedua memberi nilai sepuluh.

Contoh tersebut menunjukkan bahwa kegagalan bukan akibat banyaknya barang. Pertanyaan yang lebih berguna adalah kapan susunan bobot, nilai, dan kapasitas membuat pilihan awal greedy menghalangi solusi yang baik.

Masalahnya adalah menjelaskan kondisi yang menentukan selisih antara nilai greedy dan nilai optimal, bukan sekadar menjalankan dua algoritma pada satu kumpulan data.

## Mengapa Masalah Ini Penting?

Greedy cepat, tetapi kelayakan solusi tidak menjamin kualitasnya. Besar kerugian akibat pilihan yang terlalu dini perlu diketahui sebelum aturan itu dipakai untuk keputusan dengan kapasitas terbatas.

## Contoh Penerapan

Bobot dapat mewakili biaya, waktu, ruang, atau ukuran berkas. Nilai mewakili manfaat yang ingin dimaksimalkan.

- **Program dengan dana terbatas:** Usulan kegiatan bersaing dalam satu anggaran; perbandingan dengan optimum menunjukkan manfaat yang hilang jika pilihan dibuat menurut rasio saja.
- **Muatan kendaraan:** Barang dipilih menurut nilai dan berat; sisa kapasitas yang tidak cukup untuk barang besar dapat mengubah keputusan pemuatan.
- **Paket bantuan:** Barang dipilih dengan batas biaya per paket; hasil membantu menilai apakah aturan sederhana sudah memberi manfaat yang memadai.
- **Soal ujian:** Soal dipilih menurut nilai dan perkiraan waktu pengerjaan; kombinasi yang baik harus tetap sesuai durasi.
- **Cadangan berkas:** Berkas dipilih menurut kepentingan dan ukuran; hasil menentukan berkas mana yang masuk ke ruang penyimpanan terbatas.

Penerapan tersebut memerlukan definisi nilai yang dapat dipertanggungjawabkan. Penelitian utama memakai data terkontrol; keputusan nyata memerlukan pemeriksaan data tersendiri.

## Kontribusi yang Diharapkan

- Rumus atau batas rasio kualitas greedy untuk keluarga data sederhana yang parameternya dapat diubah.
- Peta kondisi ketika greedy tepat, mendekati optimum, atau gagal jauh, disertai contoh penyangkal.
- Perbandingan terkendali antara greedy rasio, satu perbaikan sederhana, dan solusi eksak pada data yang sama.

Kegagalan greedy pada satu contoh sudah diketahui sebagai kemungkinan. Kontribusi yang dicari adalah penjelasan kondisi dan ukuran kerugiannya.

## Usulan Rumusan Masalah

Satu skripsi cukup memilih satu pertanyaan utama.

1. Pada keluarga data dengan satu barang kecil berasio tinggi dan satu barang yang memenuhi kapasitas, bagaimana rasio kualitas greedy berubah ketika kapasitas bertambah?
2. Bagaimana hubungan nilai dengan bobot memengaruhi selisih antara solusi greedy dan solusi optimal pada kapasitas yang sama?
3. Apakah proporsi kapasitas terhadap total bobot mengubah frekuensi kegagalan greedy pada data sintetis terkontrol?
4. Kapan memilih nilai terbaik di antara hasil greedy dan satu barang bernilai terbesar memperbaiki hasil secara nyata?
5. Pada data pemuatan atau pemilihan kegiatan yang tersedia secara sah, berapa manfaat yang hilang jika greedy digunakan?
6. Pada kelas data apa greedy selalu mencapai optimum, dan bagaimana syaratnya dapat dijelaskan atau dibuktikan?

## Arah Eksplorasi

- **Aturan ikatan:** Apakah urutan barang dengan rasio sama mengubah hasil? Yang divariasikan: aturan pemecahan ikatan.
- **Perbaikan satu langkah:** Kapan membandingkan hasil greedy dengan satu barang terbaik cukup membantu? Yang divariasikan: pola nilai dan bobot.
- **Data nyata:** Apakah pola pada data sintetis tetap tampak pada kasus pemilihan kegiatan? Yang divariasikan: sumber dan skala data.
- **Banyak kendala:** Apa yang berubah jika barang juga dibatasi oleh ruang atau waktu? Yang divariasikan: jumlah kendala; cabang ini memerlukan model baru.

## Objek Penelitian

- **Objek:** masalah knapsack dengan barang yang tidak dapat dibagi.
- **Input:** bobot dan nilai positif setiap barang, kapasitas bulat positif, serta aturan ikatan yang tetap.
- **Pembanding:** nilai solusi greedy dan nilai optimal yang dihitung secara eksak.
- **Keluaran:** selisih nilai, rasio kualitas, dan ciri data yang menyebabkan perbedaan.

## Bekal Teori

Untuk barang $i$, tulis bobot $w_i>0$, nilai $p_i>0$, dan keputusan $x_i\in\{0,1\}$. Kapasitas adalah $W$. Tujuannya memaksimumkan $\sum_i p_i x_i$ dengan kendala $\sum_i w_i x_i\le W$.

Greedy mengurutkan barang menurut $p_i/w_i$ dari terbesar ke terkecil. Setiap barang dimasukkan jika masih muat. Nilai hasilnya ditulis $G$, sedangkan nilai optimal ditulis $OPT$. Rasio kualitas $G/OPT$ hanya dihitung ketika $OPT>0$.

Pada contoh di atas, $W=10$, $G=2$, dan $OPT=10$, sehingga rasionya $0.2$. Jika kapasitas menjadi $W>2$ sementara barang kecil tetap berbobot $1$ dan bernilai $2$, serta barang besar berbobot dan bernilai $W$, maka rasio greedy adalah $2/W$. Contoh dasar ini menjadi pemeriksaan program, bukan klaim kebaruan.

## Ruang Lingkup

- Barang tidak dapat dibagi; bobot dan kapasitas berupa bilangan bulat positif.
- Satu aturan greedy rasio dan satu metode eksak berbasis kapasitas menjadi inti.
- Keluarga data berparameter dikaji lebih dahulu; kasus nyata menjadi uji penerapan.

## Arah Metode

1. Hitung contoh kecil secara manual dan periksa bahwa setiap solusi memenuhi kapasitas.
2. Implementasikan greedy dan pemrograman dinamis. Periksa hasil eksak dengan enumerasi subset pada ukuran kecil.
3. Variasikan hubungan nilai dan bobot serta proporsi kapasitas; pakai seed yang dicatat untuk data acak.
4. Hitung selisih dan rasio pada input yang sama. Pisahkan temuan eksperimen dari rumus atau batas yang dapat dibuktikan.

## Data dan Perangkat

- **Data utama:** barang sintetis dari generator dengan rentang, pola hubungan nilai dan bobot, dan seed yang terdokumentasi.
- **Data penerapan:** daftar kegiatan atau muatan yang terbuka atau telah diizinkan; jika tidak tersedia, cukup gunakan data sintetis dan nyatakan batas penerapannya.
- **Perangkat:** Python untuk greedy, pemrograman dinamis, enumerasi kecil, tabel, dan grafik.
- **Batas komputasi:** kapasitas dibatasi agar metode eksak masih dapat dijalankan.

## Potensi Temuan

Greedy mungkin baik pada sebagian pola data dan sangat buruk pada pola lain. Perbaikan sederhana mungkin menutup sebagian selisih, tetapi tetap gagal pada keluarga tertentu. Jika perbedaan tidak muncul dalam data acak, contoh penyangkal terstruktur tetap menjelaskan keterbatasan generator.

Pernyataan tersebut adalah kemungkinan hasil, bukan hasil yang sudah diverifikasi.

## Ide Terkait

- [S1-0003: Pengaruh Urutan Titik terhadap Jumlah Warna pada Pewarnaan Greedy](S1-0003-urutan-greedy-pewarnaan-graf.md): sama-sama menguji keputusan greedy yang bergantung pada urutan.

## Pertanyaan Terbuka

Data penerapan mana yang memiliki definisi nilai yang jelas dan dapat dibuka? Pilihan tersebut perlu ditetapkan sebelum menafsirkan kerugian pada kasus nyata.

## Riwayat Revisi

- 2026-12-20: Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20: Judul dipertegas agar langsung menyebut objek dan sifat yang dikaji.
- 2026-12-20: Ditambahkan Contoh Penerapan.
- 2026-12-22: Usulan rumusan masalah diperluas dan bagian yang tidak lagi dipakai dihapus.
- 2026-12-22: Struktur lengkap ditambahkan dengan contoh kegagalan greedy, kontribusi berparameter, dan pemisahan hasil eksak dari pengujian.
