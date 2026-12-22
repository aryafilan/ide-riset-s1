# Dampak Penghapusan Satu Sisi terhadap Jarak dan Konektivitas Graf

| Metadata | Nilai |
| --- | --- |
| ID | S1-0001 |
| Bidang utama | graf |
| Bidang terkait | Tidak ada |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | terbuka |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-22 |

## Sekilas

- **Masalah:** Penghapusan satu sisi graf menimbulkan dua jenis kerugian, yaitu pasangan titik yang terputus dan tambahan jarak pada pasangan yang tetap terhubung. Kedua kerugian tersebut berbeda sifat sehingga perlu diukur secara terpisah.
- **Penerapan:** Penangkalan disinformasi, jalur evakuasi dan banjir, jaringan komputer, pengendalian penyebaran penyakit, dan rantai pasok.
- **Ruang eksplorasi:** Penghapusan dua sisi, sisi cadangan, graf berbobot, dan jaringan berarah.

## Masalah Penelitian

Penutupan satu ruas jalan, misalnya jembatan yang sedang diperbaiki, berdampak berbeda bagi warga. Sebagian warga kehilangan akses ke pusat kota. Warga lain masih dapat mencapainya, tetapi melalui rute yang lebih panjang. Satu penutupan menimbulkan dua jenis kerugian.

Dalam model graf, penutupan ruas jalan berarti penghapusan satu sisi. Kerugian pertama disebut **pasangan terputus**, yaitu banyak pasangan titik yang semula terhubung dan menjadi tidak terhubung. Kerugian kedua disebut **tambahan jarak**, yaitu total pertambahan jarak pada pasangan yang tetap terhubung.

Perbedaan keduanya tampak pada dua graf dengan enam titik. Pada lintasan, penghapusan sisi tengah memutus 9 pasangan tanpa menambah jarak pasangan lain. Pada siklus, penghapusan sisi mana pun tidak memutus pasangan, tetapi total jarak bertambah 8.

Dengan demikian, sisi yang paling merugikan bergantung pada jenis kerugian yang ditinjau. Penjumlahan keduanya menjadi satu skor menghilangkan informasi tentang jenis kerugian tersebut.

Masalah penelitian ini adalah menjelaskan bagaimana struktur graf menentukan kedua kerugian tersebut, serta kapan sisi yang paling merugikan menurut kerugian pertama berbeda dari sisi yang paling merugikan menurut kerugian kedua.

## Mengapa Masalah Ini Penting?

Sisi yang memutus pasangan memerlukan jalur cadangan, sedangkan sisi yang hanya menambah jarak cukup dipantau. Satu skor gabungan tidak dapat membedakan keduanya, sehingga keputusan perbaikan dapat keliru sasaran.

## Contoh Penerapan

Dalam setiap contoh, sisi menyatakan jalur penghubung yang dapat putus, ditutup, atau diawasi.

- **Penangkalan disinformasi** — Akun media sosial adalah titik, dan jalur penerusan pesan adalah sisi. Sisi yang memutus banyak pasangan adalah satu-satunya penghubung antarkelompok. Bila jalur itu diawasi atau diberi klarifikasi fakta lebih dulu, hoaks tidak menyeberang ke kelompok lain.
- **Jalur evakuasi dan jalan rawan banjir** — Ruas yang tergenang setara dengan sisi yang dihapus. Ruas yang memutus desa diprioritaskan untuk diperbaiki, sedangkan ruas yang hanya memperpanjang rute dapat ditangani kemudian.
- **Jaringan komputer** — Kabel yang memisahkan gedung bila putus memerlukan jalur cadangan, sedangkan kabel yang hanya menambah lompatan cukup dipantau kinerjanya.
- **Pengendalian penyebaran penyakit** — Rute perjalanan antarwilayah adalah sisi. Memperketat rute yang menambah jarak besar memperlambat penyebaran tanpa harus mengisolasi seluruh wilayah.
- **Rantai pasok** — Ruas yang memutus gudang dari toko membutuhkan pemasok alternatif. Ruas yang hanya memperpanjang rute berpengaruh pada biaya kirim.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Rumus atau pola pasangan terputus dan tambahan jarak untuk keluarga graf berparameter, misalnya lintasan, siklus, graf tangga, dan graf roda.
- Penjelasan kapan sisi dengan pasangan terputus terbesar berbeda dari sisi dengan tambahan jarak terbesar.
- Pengujian pola tersebut pada satu jaringan nyata yang terbuka.

Fakta bahwa hanya jembatan yang dapat memutus pasangan sudah dikenal. Fakta ini dipakai untuk memeriksa program, bukan sebagai temuan.

## Usulan Rumusan Masalah

Setiap pertanyaan berikut cukup untuk satu skripsi dan dapat dipersempit lagi dalam diskusi bimbingan.

1. Berapa tambahan jarak akibat menghapus satu sisi pada siklus $C_n$, graf tangga, dan graf roda, sebagai fungsi banyak titik?
2. Pada pohon, sisi mana yang memutus pasangan terbanyak, dan bagaimana jumlah itu ditentukan oleh ukuran kedua bagian pohon yang terpisah?
3. Pada graf tangga dengan sebagian anak tangga dihilangkan, bagaimana letak anak tangga yang hilang mengubah sisi yang paling merugikan?
4. Untuk graf dengan $n$ titik dan $m$ sisi, berapa tambahan jarak terbesar yang mungkin terjadi akibat menghapus satu sisi yang bukan jembatan, dan graf apa yang mencapainya?
5. Jika satu sisi cadangan boleh ditambahkan, di mana sisi itu harus diletakkan agar kerugian terburuk menjadi sekecil mungkin, dan bagaimana jawabannya pada siklus dan graf tangga?
6. Apakah sentralitas antara (betweenness) sisi selalu memberi peringkat yang sama dengan tambahan jarak? Cari contoh penyangkal kecil dan keluarga graf tempat keduanya sejalan.
7. Apakah pola yang ditemukan pada keluarga graf di atas juga tampak pada jaringan jalan nyata suatu kecamatan?

## Arah Eksplorasi

Cabang berikut menjadi perluasan setelah pertanyaan pilihan terjawab; satu atau dua cabang sudah memadai.

- **Penghapusan dua sisi** — Apakah kerugian dua sisi yang dihapus bersamaan sama dengan jumlah kerugian masing-masing? Yang divariasikan: jarak antara kedua sisi.
- **Graf berbobot** — Bagaimana pola berubah bila sisi memiliki panjang berbeda? Yang divariasikan: pola bobot.
- **Jaringan berarah** — Apakah sisi paling merugikan berubah pada jalan satu arah? Yang divariasikan: arah sisi.
- **Kestabilan rute** — Menutup sisi adalah kasus ekstrem dari menaikkan bobotnya; kaitkan dengan [S1-0004](S1-0004-stabilitas-lintasan-bobot.md). Yang divariasikan: besar kenaikan bobot.

## Objek Penelitian

- **Objek matematika:** graf sederhana tak berarah terhubung $G=(V,E)$ dan graf $G-e$ hasil penghapusan sisi $e$.
- **Parameter:** keluarga graf dan ukurannya, serta letak sisi yang dihapus.
- **Besaran yang diamati:** pasangan terputus $A(e)$ dan tambahan jarak $B(e)$.

## Bekal Teori

Jarak $d_G(u,v)$ adalah banyak sisi pada lintasan terpendek dari $u$ ke $v$.

**Pasangan terputus.** $A(e)$ adalah banyak pasangan titik yang terhubung di $G$ tetapi tidak terhubung di $G-e$.

**Tambahan jarak.** $B(e)$ adalah jumlah selisih jarak pada pasangan yang tetap terhubung:
$$
B(e) = \sum_{\{u,v\}\ \text{tetap terhubung}} \bigl(d_{G-e}(u,v) - d_G(u,v)\bigr).
$$

Kedua besaran dilaporkan terpisah. Jarak tak hingga tidak diganti dengan angka sembarang. Nilai $A(e)$ positif tepat ketika $e$ adalah jembatan.

Contoh pada bagian Masalah Penelitian dapat diperiksa langsung:

- Lintasan $P_6$, sisi tengah dihapus: $A(e) = 9$ dan $B(e) = 0$.
- Lintasan $P_6$, sisi ujung dihapus: $A(e) = 5$ dan $B(e) = 0$.
- Siklus $C_6$, sisi mana pun dihapus: $A(e) = 0$ dan $B(e) = 8$, karena total jarak naik dari 27 menjadi 35.

## Ruang Lingkup

- Graf sederhana tak berarah yang awalnya terhubung.
- Penghapusan satu sisi; dua sisi hanya sebagai eksplorasi.
- Keluarga graf berparameter menjadi inti; jaringan nyata dipakai untuk menguji pola.

## Arah Metode

1. Menghitung kedua besaran secara manual pada graf kecil.
2. Menghitung kedua besaran dengan program (pencarian melebar) untuk ukuran yang lebih besar dan mengamati polanya.
3. Merumuskan dugaan dan membuktikannya, dimulai dari keluarga graf yang paling sederhana.
4. Menguji pola tersebut pada jaringan nyata.

## Data dan Perangkat

- **Data:** graf yang dibentuk dari definisi, serta jaringan jalan terbuka dari OpenStreetMap.
- **Perangkat:** Python dengan NetworkX; OSMnx untuk mengambil jaringan jalan.
- **Catatan:** batasi wilayah jaringan jalan agar komputasi tetap ringan.

## Potensi Temuan

- Pada siklus, tambahan jarak tumbuh jauh lebih cepat daripada banyak titiknya (perhitungan awal memberi 8 untuk enam titik dan 70 untuk dua belas titik); bentuk tepatnya adalah bagian dari pertanyaan pertama.
- Ada kemungkinan sisi yang bukan jembatan merugikan hampir sebesar jembatan.
- Bila peringkat kedua besaran ternyata sama pada suatu keluarga graf, hasil itu tetap bermakna.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Ide Terkait

- [S1-0004 — Stabilitas Lintasan Terpendek terhadap Perubahan Bobot Satu Sisi](S1-0004-stabilitas-lintasan-bobot.md): menutup sisi adalah kasus ekstrem dari menaikkan bobotnya.
- [S1-0006 — Perubahan Konektivitas Graf Fuzzy akibat Variasi Ambang Keanggotaan Sisi](S1-0006-ambang-konektivitas-graf-fuzzy.md): melepas sisi lemah sekaligus, bukan satu per satu.

## Pertanyaan Terbuka

Apakah tambahan jarak perlu dibagi dengan banyak pasangan agar graf berukuran berbeda dapat dibandingkan? Hal ini perlu ditetapkan sebelum perbandingan dilakukan.

## Riwayat Revisi


- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Judul dipertegas: kata "Analisis" dihapus agar judul langsung menyebut objek dan sifat yang dikaji.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
- 2026-12-22 — Dirumuskan ulang dengan narasi masalah yang lebih runtut, Sekilas, kontribusi, usulan rumusan masalah, arah eksplorasi, contoh numerik, dan pengujian pada jaringan nyata; bagian prasyarat, luaran minimum, kelayakan, dan bacaan awal dihapus.
- 2026-12-22 — Ditulis ulang agar lebih mudah dibaca: kalimat dipendekkan, kedua kerugian diberi nama sejak awal, simbol dipakai setelah dikenalkan, dan usulan rumusan masalah diarahkan ke keluarga graf berparameter.
