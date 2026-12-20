# Pengaruh Urutan Titik terhadap Jumlah Warna pada Pewarnaan Greedy

| Metadata | Nilai |
| --- | --- |
| ID | S1-0003 |
| Bidang utama | graf |
| Bidang terkait | optimasi |
| Tingkat kesulitan | dasar |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Inti Ide

Mahasiswa dapat mempelajari pewarnaan titik melalui satu algoritma yang sama, tetapi memasukkan titik dalam urutan yang berbeda. Fokusnya adalah kondisi yang menyebabkan hasil berbeda, bukan sekadar menjalankan algoritma.

## Objek Penelitian

- **Objek matematika:** graf sederhana tak berarah $G$ dan pewarnaan titik yang sah.
- **Input/kondisi:** graf tetap dan tiga aturan urutan titik: acak, derajat menaik, derajat menurun.
- **Fokus analisis:** jumlah warna yang dipakai algoritma greedy serta variasinya terhadap urutan.
- **Keluaran:** jumlah warna, selisih terhadap minimum bila tersedia, dan penyebaran hasil.

Pewarnaan sah memberi warna berbeda pada titik bertetangga. Greedy memberi titik berikutnya warna bernomor terkecil yang belum dipakai tetangga yang telah diwarnai. Bilangan kromatik adalah jumlah warna minimum dalam pewarnaan sah.

## Mengapa Masalah Ini Penting?

Prosedur greedy mudah dijalankan, tetapi hasilnya bergantung pada urutan titik. Pemilihan urutan berpengaruh pada kualitas pewarnaan.

## Contoh Penerapan

Pewarnaan graf memodelkan pembagian sumber daya ketika dua hal yang bertentangan tidak boleh mendapat sumber yang sama; banyak warna adalah banyak sumber yang dipakai.

- **Penjadwalan ujian** — Mata kuliah adalah titik dan dua mata kuliah bertetangga bila ada mahasiswa yang mengambil keduanya. Warna adalah slot ujian. Urutan memasukkan mata kuliah dapat membuat minggu ujian lebih pendek atau lebih panjang tanpa mengubah datanya.
- **Pembagian frekuensi pemancar** — Pemancar yang berdekatan tidak boleh memakai frekuensi yang sama. Urutan pemrosesan yang baik menghemat pita frekuensi yang terbatas.
- **Alokasi ruang kelas dan rapat** — Kegiatan yang waktunya bertabrakan tidak boleh memakai ruang yang sama; banyak warna menentukan banyak ruang yang harus disediakan.
- **Fase lampu lalu lintas** — Arus kendaraan yang saling memotong tidak boleh hijau bersamaan. Lebih sedikit fase berarti waktu tunggu lebih singkat.
- **Alokasi register pada kompiler** — Variabel yang aktif bersamaan tidak boleh berbagi register. Program kompiler memakai pewarnaan greedy, sehingga urutan titik memengaruhi kecepatan program hasil kompilasi.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Rumusan Masalah

**Pertanyaan utama:** Pada kelas graf apa perubahan urutan titik menimbulkan perbedaan jumlah warna greedy, dan strategi urutan mana yang konsisten atau tidak konsisten?

## Ruang Lingkup

- Tiga strategi urutan dan graf sintetis dengan beberapa ukuran.
- Urutan titik berderajat sama ditentukan secara konsisten; penggunaan urutan acak memakai seed.
- Pembanding eksak hanya pada ukuran graf kecil yang memungkinkan.

## Arah Metode

1. Hitung contoh manual pada lintasan, siklus, dan graf bipartit kecil dengan beberapa urutan.
2. Implementasikan greedy sekali, lalu ubah hanya urutan titik; periksa setiap sisi untuk memastikan pewarnaan sah.
3. Jalankan seluruh urutan pada graf yang sama; ulangi strategi acak dengan seed tercatat. Pada graf kecil, cari bilangan kromatik secara enumerasi/backtracking untuk pembanding.
4. Laporkan jumlah warna, selisih terhadap solusi eksak bila diketahui, dan distribusi hasil. Jangan menyimpulkan optimalitas dari greedy saja.

## Data dan Perangkat

- **Jenis dan sumber data:** graf sintetis yang dibentuk deterministik atau melalui generator acak.
- **Perangkat:** Python; visualisasi dengan pustaka graf opsional.
- **Kendala:** backtracking dibatasi pada graf kecil; pengujian besar tidak memerlukan solusi eksak.

## Prasyarat

Pewarnaan graf, derajat titik, algoritma greedy, dan dasar pemrograman.

## Luaran Minimum

Implementasi tiga strategi, validasi pewarnaan, pembanding eksak pada graf kecil, dan tabel perbandingan. Penelitian dianggap menjawab pertanyaan jika seluruh prosedur dan hasil pemeriksaan terdokumentasi, termasuk temuan yang tidak mendukung dugaan awal.

## Potensi Temuan

- Urutan berbeda dapat menghasilkan jumlah warna yang berbeda pada graf yang sama.
- Jika beberapa strategi menghasilkan jumlah sama pada suatu kelas, kelas tersebut dapat dibahas sebagai kondisi stabil.
- Opsional: tambahkan strategi urutan berdasarkan saturasi setelah eksperimen utama selesai.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Kelayakan untuk S1

Metode inti tunggal mudah dipahami, pengujian dapat dilakukan tanpa data eksternal, dan fokus evaluasinya jelas. Cocok untuk mahasiswa yang baru belajar komputasi graf. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika kualitas hasil dan penulisan mendukung, bukan syarat atau jaminan.

## Bacaan Awal

Literatur spesifik untuk ide ini belum ditelaah. Kata kunci: greedy graph coloring vertex ordering, largest first graph coloring, coloring heuristic evaluation. Verifikasi definisi dan metode sebelum penelitian dimulai; tidak ada klaim kebaruan pada tahap ini.

## Pertanyaan Terbuka

Tentukan jumlah graf dan pengulangan acak sesuai kemampuan perangkat, serta aturan pemecahan ikatan derajat.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
