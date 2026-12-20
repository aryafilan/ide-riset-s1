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
| Diperbarui | 2026-12-20 |

## Inti Ide

Mahasiswa tidak hanya membandingkan hasil dua algoritma, tetapi mencari karakteristik data yang menyebabkan greedy berkinerja baik atau buruk terhadap solusi optimal pada knapsack 0–1.

## Objek Penelitian

- **Objek matematika:** $n$ item dengan bobot bilangan bulat positif $w_i$, nilai positif $p_i$, kapasitas bulat $W$, dan keputusan biner $x_i\in\{0,1\}$.
- **Input/kondisi:** beberapa distribusi bobot dan nilai, kapasitas yang bervariasi, serta aturan ikatan tetap.
- **Fokus analisis:** nilai solusi greedy rasio $p_i/w_i$ dibandingkan solusi optimal dari dynamic programming.
- **Keluaran:** rasio kualitas solusi, selisih absolut, kasus penyangkal, dan karakteristik skenario.

Model memaksimumkan $\sum_i p_ix_i$ dengan kendala $\sum_i w_ix_i\le W$. Greedy memeriksa item berdasarkan rasio nilai per bobot menurun dan memasukkan item jika masih muat, lalu melanjutkan pemeriksaan. Rasio kualitas adalah nilai greedy dibagi nilai optimal ketika nilai optimal positif; kasus optimal nol dilaporkan terpisah.

## Mengapa Masalah Ini Penting?

Metode greedy cepat dan sederhana, tetapi solusi 0–1 perlu dibandingkan dengan pembanding eksak untuk menilai kualitasnya.

## Contoh Penerapan

Knapsack 0–1 memodelkan pemilihan barang atau kegiatan dengan anggaran atau kapasitas terbatas. Greedy sering dipakai karena cepat; penelitian ini menunjukkan kapan kecepatan itu dibayar dengan kehilangan nilai yang besar.

- **Pemilihan program dengan dana terbatas** — Pemerintah desa memilih program dari usulan warga dengan anggaran tetap. Mengetahui kondisi ketika greedy jauh dari optimal mencegah dana terbuang pada kombinasi yang kurang bermanfaat.
- **Pemuatan barang ke truk atau kontainer** — Barang bernilai dan berbobot berbeda dimuat ke kendaraan berkapasitas tetap; satu barang besar yang dilewatkan greedy dapat menyebabkan ruang tersisa sia-sia.
- **Penyusunan paket bantuan** — Paket bantuan dengan batas biaya per keluarga disusun dari barang dengan manfaat berbeda; kualitas greedy menentukan apakah perhitungan sederhana cukup.
- **Pemilihan soal ujian** — Dosen memilih soal dengan bobot nilai dan perkiraan waktu pengerjaan dalam batas durasi ujian.
- **Cadangan berkas ke penyimpanan terbatas** — Berkas dengan tingkat kepentingan dan ukuran berbeda dipilih untuk dicadangkan ke kapasitas penyimpanan awan yang terbatas.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana pola hubungan antara bobot dan nilai item serta tingkat kapasitas memengaruhi kualitas greedy terhadap optimum knapsack 0–1?

## Ruang Lingkup

- Bobot dan kapasitas bilangan bulat positif, item tidak dapat dibagi.
- Gunakan satu strategi greedy rasio dan satu dynamic programming berbasis kapasitas.
- Batasi kapasitas agar dynamic programming dapat dijalankan dan diverifikasi; tidak membahas kesimpulan kompleksitas dari waktu semata.

## Arah Metode

1. Susun contoh manual termasuk kasus ketika greedy gagal mencapai optimum.
2. Implementasikan kedua metode dan periksa konsistensi kelayakan. Validasi dynamic programming dengan enumerasi subset pada kasus kecil.
3. Buat item sintetis dengan skenario nilai independen dari bobot, berkorelasi dengan bobot, dan mengandung satu item bernilai besar; gunakan seed serta variasi proporsi kapasitas.
4. Bandingkan rasio kualitas berpasangan pada setiap input, laporkan rata-rata, kuantil atau minimum teramati, dan telaah kasus terburuk. Pisahkan waktu komputasi dari klaim optimalitas.

## Data dan Perangkat

- **Jenis dan sumber data:** item sintetis dengan generator yang terdokumentasi.
- **Perangkat:** Python; penyimpanan hasil dan visualisasi sederhana.
- **Kendala:** kapasitas terlalu besar meningkatkan kebutuhan memori; tetapkan batas melalui uji pendahuluan.

## Prasyarat

Pemodelan optimasi diskret, greedy, relasi rekurensi atau dynamic programming dasar, dan pemrograman.

## Luaran Minimum

Implementasi greedy dan dynamic programming eksak, kasus penyangkal, serta analisis rasio nilai solusi pada skenario terkontrol. Penelitian dianggap menjawab pertanyaan jika seluruh prosedur dan hasil pemeriksaan terdokumentasi, termasuk temuan yang tidak mendukung dugaan awal.

## Potensi Temuan

- Greedy mungkin mendekati optimum pada beberapa distribusi, tetapi dapat mengalami selisih pada skenario lain.
- Jika semua skenario awal menghasilkan kualitas tinggi, buat kasus penyangkal kecil dan cek kembali rancangan generator.
- Opsional: tambahkan aturan greedy pembanding, misalnya nilai terbesar, setelah keluaran inti selesai.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Kelayakan untuk S1

Solusi optimum dapat diperoleh pada skala yang dikendalikan, sehingga perbandingan tidak bergantung pada klaim subjektif. Analisis skenario memberikan kedalaman melebihi sekadar implementasi algoritma. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika kualitas hasil dan penulisan mendukung, bukan syarat atau jaminan.

## Bacaan Awal

Literatur spesifik untuk ide ini belum ditelaah. Kata kunci: 0–1 knapsack greedy ratio heuristic, knapsack dynamic programming, instance characteristics heuristic performance. Verifikasi definisi dan metode sebelum penelitian dimulai; tidak ada klaim kebaruan pada tahap ini.

## Pertanyaan Terbuka

Tentukan distribusi generator dan proporsi kapasitas secara eksplisit; hindari kesimpulan bahwa nilai minimum teramati merupakan jaminan aproksimasi.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Judul dipertegas: kata "Analisis" dihapus agar judul langsung menyebut objek dan sifat yang dikaji.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
