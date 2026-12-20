# Sensitivitas Keluaran Inferensi Mamdani terhadap Bentuk Fungsi Keanggotaan

| Metadata | Nilai |
| --- | --- |
| ID | S1-0008 |
| Bidang utama | fuzzy |
| Bidang terkait | Tidak ada |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Inti Ide

Dua sistem fuzzy dapat menggunakan aturan linguistik yang sama tetapi bentuk keanggotaan berbeda. Fokus penelitian adalah mengukur pengaruh perubahan tersebut pada keluaran, bukan menentukan bentuk yang selalu terbaik.

## Objek Penelitian

- **Objek matematika:** sistem inferensi Mamdani dengan dua input ternormalisasi, tiga kategori linguistik per input, satu output, dan basis aturan tetap.
- **Input/kondisi:** grid input yang sama, operator min–max, keluaran dan defuzzifikasi centroid yang tetap.
- **Fokus analisis:** perubahan bentuk keanggotaan input dari segitiga ke trapesium dengan titik pusat dan daerah cakupan yang dirancang sebanding.
- **Keluaran:** nilai crisp, selisih absolut, dan pola respons pada daerah transisi.

Fungsi keanggotaan segitiga dan trapesium ditentukan oleh parameter batas yang eksplisit. Rancang fungsi tepi agar domain input tertutup dengan baik dan sedikitnya satu aturan aktif pada setiap titik uji; bila tidak, tandai hasil tak terdefinisi dan jelaskan penyebabnya.

## Mengapa Masalah Ini Penting?

Bentuk fungsi keanggotaan adalah keputusan pemodelan. Perubahannya dapat memengaruhi keluaran, khususnya di daerah peralihan kategori.

## Contoh Penerapan

Sistem Mamdani dipakai untuk kendali dan keputusan berbasis aturan seperti "jika suhu tinggi maka kipas cepat". Bentuk fungsi keanggotaan adalah pilihan perancang, sehingga pengaruhnya pada keluaran menentukan seberapa hati-hati pilihan itu harus dibuat.

- **Pengendali kipas atau AC otomatis** — Suhu dan kelembapan menentukan kecepatan kipas. Perbedaan keluaran di daerah peralihan, misalnya antara "hangat" dan "panas", terasa langsung sebagai perubahan kenyamanan dan konsumsi listrik.
- **Irigasi pertanian** — Kelembapan tanah dan suhu menentukan lama penyiraman. Selisih keluaran antara bentuk segitiga dan trapesium berarti selisih pemakaian air.
- **Perencanaan jumlah produksi** — Permintaan dan persediaan menentukan jumlah produksi UMKM. Mengetahui seberapa besar pengaruh bentuk fungsi keanggotaan mencegah produksi berlebih atau kurang.
- **Lampu lalu lintas adaptif** — Panjang antrean dan arus kendaraan menentukan lama lampu hijau; keluaran yang terlalu peka terhadap bentuk fungsi membuat pengaturan tidak konsisten.
- **Penilaian kinerja atau nilai akhir** — Nilai tugas dan ujian diubah menjadi predikat. Mahasiswa atau pegawai di daerah batas antarpredikat paling terdampak oleh pilihan bentuk fungsi.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Rumusan Masalah

**Pertanyaan utama:** Pada bagian domain input mana perubahan bentuk fungsi keanggotaan input menyebabkan perbedaan keluaran terkecil atau terbesar dalam satu sistem Mamdani tetap?

## Ruang Lingkup

- Dua input, satu output, basis aturan sederhana yang sama pada kedua sistem.
- Hanya fungsi keanggotaan input diubah; fungsi keluaran, operator, basis aturan, domain, dan metode defuzzifikasi tetap.
- Tidak mengklaim akurasi prediksi tanpa data kebenaran dasar.

## Arah Metode

1. Bangun basis aturan sederhana dengan alasan tiap aturan; pilih parameter fungsi dan cek cakupan domain.
2. Hitung contoh manual sehingga proses fuzzifikasi, aktivasi aturan, agregasi, dan centroid dapat diperiksa.
3. Evaluasi kedua sistem pada grid input yang sama. Hitung selisih absolut, rata-rata, maksimum, dan peta panas; periksa pengaruh ketelitian diskretisasi centroid.
4. Interpretasikan perbedaan berdasarkan derajat aktivasi aturan. Jika tidak ada perbedaan berarti, jelaskan daerah input dan parameter yang menyebabkan kestabilan.

## Data dan Perangkat

- **Jenis dan sumber data:** grid input sintetis pada domain terstandar.
- **Perangkat:** Python atau spreadsheet untuk contoh kecil dan visualisasi.
- **Kendala:** tidak membutuhkan data nyata; pilihan basis aturan merepresentasikan desain eksperimen, bukan validasi aplikasi tertentu.

## Prasyarat

Himpunan fuzzy, fungsi keanggotaan, inferensi Mamdani, defuzzifikasi centroid, serta dasar pemrograman.

## Luaran Minimum

Dua sistem dengan aturan sama, peta selisih keluaran, uji kasus batas, dan analisis sensitivitas. Penelitian dianggap menjawab pertanyaan jika seluruh prosedur dan hasil pemeriksaan terdokumentasi, termasuk temuan yang tidak mendukung dugaan awal.

## Potensi Temuan

- Perbedaan mungkin lebih terlihat pada daerah peralihan antarkategori daripada pusat kategori.
- Apabila kedua bentuk memberi keluaran hampir sama, hasil menunjukkan ketahanan desain yang diuji.
- Opsional: variasikan lebar plateau secara bertahap setelah eksperimen utama.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Kelayakan untuk S1

Hanya ada dua sistem dengan perbedaan terkontrol. Skala grid dapat dipilih sesuai perangkat dan perhitungan manual mendukung validasi. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika kualitas hasil dan penulisan mendukung, bukan syarat atau jaminan.

## Bacaan Awal

Literatur spesifik untuk ide ini belum ditelaah. Kata kunci: Mamdani fuzzy inference membership function sensitivity triangular trapezoidal, centroid defuzzification. Verifikasi definisi dan metode sebelum penelitian dimulai; tidak ada klaim kebaruan pada tahap ini.

## Pertanyaan Terbuka

Tentukan basis aturan dan parameter pembanding yang adil, terutama kesetaraan batas domain dan titik peralihan.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
