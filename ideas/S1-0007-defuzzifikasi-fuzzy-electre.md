# Sensitivitas Perangkingan Fuzzy ELECTRE terhadap Metode Defuzzifikasi

| Metadata | Nilai |
| --- | --- |
| ID | S1-0007 |
| Bidang utama | fuzzy |
| Bidang terkait | optimasi |
| Tingkat kesulitan | menengah |
| Status | draft |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Inti Ide

Bagaimana jika metode defuzzifikasi pada Fuzzy ELECTRE diubah-ubah dan diuji memakai data dalam jumlah besar? Dugaan awal adalah bahwa pemilihan defuzzifikasi dapat berpengaruh terhadap perangkingan. Penelitian menguji dugaan tersebut tanpa mengasumsikan bahwa pengaruh pasti besar.

## Objek Penelitian

- **Objek matematika:** matriks keputusan fuzzy segitiga $(l,m,u)$ dengan $l\le m\le u$, bobot kriteria yang tetap, dan satu prosedur perbandingan ELECTRE.
- **Input/kondisi:** alternatif, kriteria manfaat, bobot, serta matriks fuzzy sintetis yang sama untuk setiap metode.
- **Fokus analisis:** dampak aturan defuzzifikasi pada relasi outranking dan peringkat hasil.
- **Keluaran:** skor atau relasi outranking, peringkat dengan aturan penanganan seri, serta ukuran perubahan peringkat.

Tetapkan tiga aturan yang dibandingkan, misalnya $(l+m+u)/3$, $(l+4m+u)/6$, dan nilai modal $m$. Gunakan ruangan nilai terstandar yang sama. Penelitian memakai proses defuzzifikasi terlebih dahulu, lalu menerapkan satu varian ELECTRE yang ditetapkan; jika varian tersebut menghasilkan relasi dan bukan peringkat total, dokumentasikan aturan konversi ke peringkat secara eksplisit (misalnya selisih banyak relasi keluar dan masuk, dengan ikatan dipertahankan). Aturan konversi adalah bagian dari desain yang dikontrol, bukan metode perangkingan kanonik yang diasumsikan.

## Mengapa Masalah Ini Penting?

Pemilihan defuzzifikasi sering merupakan bagian dari desain metode. Penting mengetahui kapan pilihan tersebut menghasilkan keputusan yang stabil atau berbeda.

## Contoh Penerapan

Fuzzy ELECTRE dipakai ketika penilaian berupa ungkapan seperti "baik" atau "cukup". Bila peringkat berubah hanya karena pilihan defuzzifikasi, keputusan tidak kokoh dan perlu dilaporkan dengan hati-hati.

- **Seleksi penerima beasiswa** — Juri memberi penilaian linguistik. Jika urutan penerima berubah karena pilihan rumus defuzzifikasi, panitia perlu tahu agar seleksi tetap adil dan dapat dipertanggungjawabkan.
- **Pemilihan pemasok** — Perusahaan menilai pemasok dari harga, mutu, dan ketepatan waktu. Peringkat yang stabil memberi keyakinan bahwa pemasok terpilih memang unggul, bukan hasil pilihan teknis.
- **Penentuan lokasi fasilitas** — Pemilihan lokasi gudang, puskesmas pembantu, atau tempat pembuangan sementara melibatkan kriteria kualitatif; sensitivitas peringkat menunjukkan lokasi mana yang unggul secara meyakinkan.
- **Rekrutmen pegawai** — Pewawancara menilai kandidat dengan istilah linguistik. Kandidat yang posisinya bertukar antarmetode dapat ditandai untuk ditinjau ulang.
- **Prioritas program desa** — Musyawarah menentukan prioritas program dari banyak kriteria. Mengetahui program yang peringkatnya stabil membantu pengambilan keputusan yang lebih transparan.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Rumusan Masalah

**Pertanyaan utama:** Seberapa sensitif peringkat alternatif terhadap pemilihan aturan defuzzifikasi dalam satu prosedur Fuzzy ELECTRE yang ditetapkan, pada berbagai karakteristik data?

## Ruang Lingkup

- Mulai dari tiga sampai sepuluh alternatif dan beberapa kriteria manfaat; perluas jumlah skenario, bukan kompleksitas metode.
- Tahan bobot, normalisasi, ambang konkordansi/diskordansi, dan aturan perangkingan tetap sama untuk semua defuzzifikasi.
- Simulasi data fuzzy segitiga dengan variasi lebar, ketidaksimetrian, dan kedekatan nilai antaralternatif; tidak perlu data pribadi atau penilaian pakar.

## Arah Metode

1. Pilih dan dokumentasikan varian ELECTRE serta aturan perangkingan. Hitung satu contoh kecil secara manual untuk masing-masing defuzzifikasi.
2. Buat generator bilangan fuzzy segitiga valid dengan konfigurasi lebar, bentuk, dan kedekatan alternatif yang berbeda; rekam seed. Gunakan matriks input yang identik untuk ketiga aturan.
3. Hitung frekuensi perubahan himpunan peringkat pertama, korelasi Kendall tau-b saat terdefinisi, jumlah ikatan, dan perubahan relasi outranking. Untuk peringkat seluruhnya seri, laporkan kasus secara terpisah.
4. Analisis per kelompok skenario, bukan hanya rata-rata keseluruhan; simpan contoh perubahan yaitu matriks, tiga hasil crisp, relasi, dan peringkat. Jika tidak ada perbedaan, periksa apakah desain sudah mencakup bentuk fuzzy asimetris.

## Data dan Perangkat

- **Jenis dan sumber data:** matriks sintetis yang dibentuk dengan generator terkontrol dan seed tercatat.
- **Perangkat:** Python, NumPy opsional, serta fungsi korelasi peringkat yang menangani ikatan.
- **Kendala:** pastikan aturan normalisasi/ambang tidak berubah antar metode; simulasi bukan bukti performa pada semua masalah nyata.

## Prasyarat

Bilangan fuzzy segitiga, defuzzifikasi, pengambilan keputusan multikriteria, prinsip outranking ELECTRE, serta statistik deskriptif sederhana.

## Luaran Minimum

Perbandingan tiga aturan defuzzifikasi pada skenario simulasi yang sama, ukuran perubahan peringkat dan contoh kasus perubahan. Penelitian dianggap menjawab pertanyaan jika seluruh prosedur dan hasil pemeriksaan terdokumentasi, termasuk temuan yang tidak mendukung dugaan awal.

## Potensi Temuan

- Perubahan peringkat mungkin lebih sering pada input yang berdekatan dan penilaian fuzzy asimetris.
- Jika perbedaan kecil atau tidak muncul pada kelompok tertentu, hasil tersebut mengidentifikasi kondisi stabil dalam skenario yang diuji.
- Opsional: uji apakah pola bertahan pada satu dataset keputusan terbuka yang relevan setelah penelitian simulasi selesai.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Kelayakan untuk S1

Penelitian memiliki variabel perlakuan tunggal dan pembanding berpasangan. Cakupan dapat dibatasi pada satu varian ELECTRE tanpa menuntut metode baru atau klaim kebaruan. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika kualitas hasil dan penulisan mendukung, bukan syarat atau jaminan.

## Bacaan Awal

Literatur spesifik untuk ide ini belum ditelaah. Kata kunci: fuzzy ELECTRE defuzzification ranking, triangular fuzzy number defuzzification, rank sensitivity outranking. Verifikasi definisi dan metode sebelum penelitian dimulai; tidak ada klaim kebaruan pada tahap ini.

## Pertanyaan Terbuka

Tentukan varian ELECTRE dan aturan konversi relasi ke peringkat bersama pembimbing sebelum implementasi; dokumentasikan ambang dan penanganan ikatan.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun; pemilihan varian ELECTRE masih perlu dikonfirmasi.
- 2026-12-20 — Judul dipertegas: kata "Analisis" dihapus agar judul langsung menyebut objek dan sifat yang dikaji.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
