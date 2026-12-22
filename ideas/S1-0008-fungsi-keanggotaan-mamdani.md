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
| Diperbarui | 2026-12-22 |

## Sekilas

- **Masalah:** Aturan fuzzy yang sama dapat memberi keluaran berbeda ketika bentuk fungsi keanggotaan masukan diubah.
- **Penerapan:** Pengendalian kipas, irigasi, produksi, lalu lintas, dan penilaian berbasis aturan.
- **Ruang eksplorasi:** Lebar daerah datar, tumpang tindih kategori, daerah peralihan, dan cara defuzzifikasi.

## Masalah Penelitian

Dalam sistem Mamdani, nilai masukan dapat termasuk dalam beberapa kategori sekaligus. Fungsi keanggotaan menentukan kuatnya setiap aturan yang aktif. Bentuk segitiga memiliki satu puncak, sedangkan bentuk trapesium dapat mempunyai daerah datar.

Kedua bentuk dapat mempunyai pusat dan daerah cakupan yang sama. Namun, di dekat pusat, fungsi trapesium mungkin memberi keanggotaan penuh saat fungsi segitiga belum mencapainya. Kekuatan aturan berubah, tetapi keluaran akhir belum tentu berubah jika aturan lain menutupi pengaruh tersebut.

Masalahnya adalah menentukan daerah masukan dan syarat pada basis aturan yang membuat perubahan bentuk fungsi keanggotaan benar-benar mengubah keluaran sistem.

## Mengapa Masalah Ini Penting?

Bentuk fungsi keanggotaan dipilih saat model dibuat. Jika keluaran sangat peka terhadap pilihan tersebut, keputusan yang berbeda dapat muncul tanpa perubahan data atau aturan.

## Contoh Penerapan

Masukan dan keluaran perlu diberi satuan serta arti yang jelas. Perbandingan bentuk fungsi dilakukan dengan aturan yang sama.

- **Kipas otomatis:** Suhu dan kelembapan menentukan kecepatan kipas; selisih keluaran menunjukkan daerah suhu yang paling peka terhadap rancangan kategori.
- **Irigasi:** Kelembapan tanah dan suhu menentukan lama penyiraman; hasil membantu memeriksa apakah perubahan rancangan kategori mengubah pemakaian air.
- **Produksi:** Permintaan dan persediaan menjadi masukan untuk jumlah produksi; perubahan keluaran perlu diketahui sebelum model dipakai.
- **Lampu lalu lintas:** Panjang antrean dan arus kendaraan dapat menentukan lama hijau; kestabilan keluaran penting di batas kategori.
- **Penilaian berbasis aturan:** Nilai tugas dan ujian dapat diubah menjadi predikat; kasus di dekat batas kategori perlu diperiksa secara khusus.

Penerapan tersebut hanya motivasi. Penelitian utama memakai aturan dan masukan terkontrol; validasi aplikasi memerlukan data nyata.

## Kontribusi yang Diharapkan

- Peta selisih keluaran ketika lebar daerah datar fungsi trapesium divariasikan dengan pusat dan cakupan tetap.
- Penjelasan kasus ketika derajat keanggotaan berubah tetapi keluaran akhir tetap sama.
- Batas atau pola selisih pada sistem kecil yang aturan, operator, dan defuzzifikasinya ditetapkan.

Perbedaan bentuk kurva saja sudah jelas. Kontribusi yang dicari adalah akibatnya pada keluaran setelah seluruh proses inferensi.

## Usulan Rumusan Masalah

Satu skripsi cukup memilih satu pertanyaan utama.

1. Pada daerah input mana perubahan segitiga menjadi trapesium paling besar mengubah keluaran Mamdani?
2. Bagaimana lebar daerah datar memengaruhi selisih keluaran maksimum dan rata-rata pada basis aturan yang tetap?
3. Kapan perubahan derajat aktivasi satu aturan tidak mengubah keluaran crisp karena tertutup oleh aturan lain?
4. Apakah lebar tumpang tindih antarkategori memperbesar atau memperkecil kepekaan keluaran?
5. Pada data pengendali kipas atau irigasi yang terbuka, apakah keluaran salah satu bentuk lebih dekat dengan keputusan acuan?
6. Bagaimana hasil berubah jika defuzzifikasi centroid diganti dengan aturan lain setelah kajian inti selesai?

## Arah Eksplorasi

- **Lebar daerah datar:** Adakah batas lebar yang membuat keluaran berubah tajam? Yang divariasikan: panjang plateau.
- **Tumpang tindih:** Bagaimana peralihan antarkategori mengubah peta selisih? Yang divariasikan: jarak antarpusat kategori.
- **Aturan tidak aktif:** Kapan perubahan bentuk tidak berpengaruh sama sekali? Yang divariasikan: cakupan aturan.
- **Defuzzifikasi:** Apakah daerah paling peka tetap sama jika cara memperoleh nilai crisp diganti? Yang divariasikan: metode defuzzifikasi.

## Objek Penelitian

- **Sistem:** Mamdani dengan dua input, satu output, dan basis aturan yang tetap.
- **Faktor yang diubah:** bentuk fungsi keanggotaan input, dari segitiga ke trapesium.
- **Kondisi tetap:** domain, fungsi output, operator minimum dan maksimum, serta centroid.
- **Keluaran:** nilai crisp, selisih kedua desain, dan letak daerah yang peka.

## Bekal Teori

Fungsi segitiga naik ke satu puncak lalu turun. Fungsi trapesium mempunyai dua batas atas yang membentuk daerah datar. Agar perbandingan adil, pusat kategori dan batas cakupannya ditetapkan sama; lebar daerah datar menjadi parameter yang berubah.

Pada contoh sederhana, kedua bentuk mempunyai cakupan $[0.4,0.6]$ dan pusat $0.5$. Pada input $0.45$, segitiga dengan puncak $0.5$ memberi keanggotaan $0.5$, sedangkan trapesium yang daerah datarnya mulai $0.45$ memberi keanggotaan $1$. Selisih aktivasi aturan ini belum membuktikan selisih keluaran akhir.

Dalam inferensi Mamdani, derajat aktivasi membatasi himpunan keluaran aturan. Hasil aturan digabungkan, lalu diubah menjadi nilai crisp dengan centroid. Jika tidak ada aturan aktif, keluaran harus ditandai tak terdefinisi, bukan diberi angka sembarang.

## Ruang Lingkup

- Hanya bentuk fungsi input yang berubah; fungsi output, aturan, operator, dan defuzzifikasi tetap.
- Parameter dipilih agar setiap titik uji mempunyai sedikitnya satu aturan aktif.
- Klaim akurasi terhadap keputusan nyata hanya dibuat jika data acuan tersedia.

## Arah Metode

1. Tetapkan fungsi dan aturan kecil yang dapat dihitung manual. Periksa cakupan seluruh domain.
2. Hitung contoh aktivasi, agregasi, dan centroid untuk kedua bentuk.
3. Variasikan lebar daerah datar pada grid input yang sama. Catat selisih keluaran, termasuk kasus tanpa perubahan.
4. Periksa ketelitian perhitungan centroid dan jelaskan perbedaan dari aturan yang aktif, bukan hanya dari grafik selisih.

## Data dan Perangkat

- **Data utama:** grid masukan sintetis pada domain terstandar dengan parameter fungsi tercatat.
- **Kasus penerapan:** data pengendali terbuka jika masukan dan keluaran acuan tersedia; bila tidak, kajian sensitivitas tetap dapat dilakukan.
- **Perangkat:** Python atau spreadsheet untuk contoh kecil, perhitungan numerik, dan visualisasi.
- **Kendala:** bentuk fungsi harus tetap sebanding; perubahan beberapa komponen sekaligus akan mengaburkan sebab selisih.

## Potensi Temuan

Selisih mungkin paling besar di daerah peralihan. Pada sistem tertentu, perubahan aktivasi dapat tertutup oleh agregasi sehingga keluaran tetap sama. Hasil tanpa selisih juga bernilai jika syaratnya dapat dijelaskan.

Pernyataan tersebut adalah kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Ide Terkait

- [S1-0007: Sensitivitas Perangkingan Fuzzy ELECTRE terhadap Metode Defuzzifikasi](S1-0007-defuzzifikasi-fuzzy-electre.md): menguji pilihan lain dalam alur sistem fuzzy.

## Pertanyaan Terbuka

Bagaimana pasangan fungsi segitiga dan trapesium dibuat sebanding tanpa memaksa keduanya identik? Pilihan parameter itu menentukan adil tidaknya perbandingan.

## Riwayat Revisi

- 2026-12-20: Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20: Ditambahkan Contoh Penerapan.
- 2026-12-22: Usulan rumusan masalah diperluas dan bagian yang tidak lagi dipakai dihapus.
- 2026-12-22: Struktur lengkap ditambahkan dengan contoh aktivasi dan pemisahan aktivasi aturan dari keluaran akhir.
