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

- **Masalah:** Ketika satu jalur dalam jaringan terputus, ada dua akibat yang sangat berbeda: sebagian titik kehilangan hubungan sama sekali, atau semua titik masih terhubung tetapi perjalanannya menjadi lebih jauh. Keduanya sering dirangkum dalam satu angka sehingga jalur yang paling berbahaya tidak terlihat.
- **Kontribusi:** Dua ukuran dampak yang dilaporkan terpisah untuk setiap sisi, peta sisi paling kritis menurut masing-masing ukuran, dan perbandingannya pada graf buatan maupun jaringan nyata.
- **Penerapan:** Penangkalan disinformasi, jalur evakuasi dan banjir, jaringan komputer, pengendalian penyebaran penyakit, dan rantai pasok.
- **Ruang eksplorasi:** Jaringan jalan nyata, jaringan sosial terbuka, penghapusan beberapa sisi, sisi berbobot, dan strategi menambah satu sisi cadangan.

## Masalah Penelitian

Bayangkan sebuah jembatan di kota ditutup karena perbaikan. Bagi sebagian warga, penutupan itu berarti tidak ada lagi jalan menuju pusat kota. Bagi warga lain, jalan masih ada, hanya harus memutar lebih jauh. Dalam bahasa graf, menutup jembatan berarti menghapus satu sisi, dan akibatnya bisa berupa terputusnya hubungan antartitik atau bertambahnya jarak antartitik.

Kedua akibat itu tidak sama beratnya, dan sisi yang paling berbahaya menurut yang satu belum tentu paling berbahaya menurut yang lain. Pada lintasan enam titik, menghapus sisi di tengah memisahkan sembilan pasang titik. Pada siklus enam titik, menghapus sisi mana pun tidak memisahkan siapa pun, tetapi jumlah jarak seluruh pasangan bertambah delapan. Jika kedua akibat ini dijumlahkan menjadi satu skor, informasi tentang jenis kerusakannya hilang. Masalahnya adalah mengukur dan memetakan kedua jenis dampak secara terpisah, lalu memahami struktur jaringan seperti apa yang membuat suatu sisi kritis menurut ukuran pertama, ukuran kedua, atau keduanya.

## Mengapa Masalah Ini Penting?

Perencana jaringan perlu tahu jalur mana yang harus diberi cadangan karena putusnya memisahkan kelompok, dan jalur mana yang cukup dipantau karena putusnya hanya memperlambat. Ukuran yang memisahkan kedua akibat itu memberi dasar keputusan yang lebih tepat daripada satu skor kerentanan, dan cara menghitungnya cukup sederhana untuk dikerjakan pada jaringan nyata.

## Contoh Penerapan

Sisi yang dihapus dapat dibaca sebagai jalur yang diputus, ditutup, atau diawasi. Ukuran $A(e)$ menunjukkan jalur yang memisahkan kelompok, sedangkan $B(e)$ menunjukkan jalur yang membuat perjalanan menjadi lebih panjang.

- **Penangkalan disinformasi** — Jaringan akun media sosial dimodelkan sebagai graf, dengan sisi sebagai jalur penerusan pesan. Sisi dengan $A(e)$ besar adalah satu-satunya penghubung antarkelompok: bila jalur ini diawasi atau diberi klarifikasi fakta lebih dulu, hoaks tidak menyeberang ke kelompok lain. Sisi dengan $B(e)$ besar memperlambat penyebaran sehingga fakta punya waktu untuk menyebar lebih dahulu.
- **Jalur evakuasi dan jalan rawan banjir** — Ruas jalan yang tergenang setara dengan sisi yang dihapus. Ruas yang memutus desa dari pusat layanan menjadi prioritas perbaikan dan jalur cadangan, sedangkan ruas yang hanya memperpanjang rute dapat ditangani belakangan.
- **Jaringan komputer kampus atau kantor** — Kabel atau tautan dengan $A(e)$ besar perlu jalur cadangan karena putusnya memisahkan gedung; tautan dengan $B(e)$ besar menambah banyak lompatan sehingga memperlambat akses.
- **Pengendalian penyebaran penyakit** — Rute perjalanan antarwilayah adalah sisi. Menutup atau memperketat rute dengan $B(e)$ besar memperlambat penyebaran dan memberi waktu bagi vaksinasi atau penyuluhan, tanpa harus mengisolasi seluruh wilayah.
- **Rantai pasok dan distribusi** — Ruas pengiriman yang bila terganggu memutus gudang dari toko perlu pemasok alternatif; ruas yang hanya memperpanjang rute berpengaruh pada biaya dan waktu kirim.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Dua ukuran dampak untuk setiap sisi, yaitu banyak pasangan yang terpisah $A(e)$ dan tambahan jarak pada pasangan yang tetap terhubung $B(e)$, yang dihitung dan dilaporkan secara terpisah.
- Peta sisi paling kritis menurut masing-masing ukuran pada beberapa kelas graf, beserta penjelasan mengapa peringkat kedua ukuran dapat berbeda.
- Penerapan pada sedikitnya satu jaringan nyata yang terbuka, dengan tafsiran sisi-sisi kritisnya.

Sifat bahwa hanya jembatan yang dapat memisahkan pasangan titik sudah dikenal dan dipakai sebagai pemeriksaan program, bukan diklaim sebagai temuan.

## Usulan Rumusan Masalah

Setiap pertanyaan berikut dapat menjadi fokus satu skripsi. Mahasiswa memilih satu, lalu menyempitkannya bersama pembimbing.

1. Bagaimana sebaran $A(e)$ dan $B(e)$ pada pohon, siklus, graf tangga, dan graf acak terhubung, dan pada kelas mana peringkat sisi menurut kedua ukuran paling berbeda?
2. Sisi mana pada jaringan jalan suatu kecamatan yang paling memperpanjang perjalanan bila ditutup, dan apakah sisi itu sama dengan sisi yang memutus wilayah?
3. Dalam jaringan sosial terbuka, sisi mana yang menjadi penghubung antarkelompok sehingga pengawasannya paling efektif untuk menahan penyebaran informasi keliru?
4. Bagaimana rumus eksak $A(e)$ dan $B(e)$ untuk keluarga graf sederhana seperti siklus, graf tangga, atau graf roda?
5. Jika hanya satu sisi cadangan boleh ditambahkan, di mana sisi itu harus diletakkan agar penghapusan sisi terburuk berdampak paling kecil?
6. Seberapa besar perbedaan hasil bila jaringan diberi bobot (panjang jalan atau waktu tempuh) dibandingkan bila semua sisi dianggap sama?
7. Apakah ukuran sentralitas sisi yang umum dipakai, misalnya betweenness, dapat memperkirakan $B(e)$ dengan baik, dan kapan perkiraan itu meleset?

## Arah Eksplorasi

Cabang berikut dikerjakan setelah pertanyaan pilihan terjawab; mahasiswa cukup memilih satu atau dua.

- **Penghapusan beberapa sisi** — Bagaimana dampak berubah bila dua sisi terputus bersamaan, misalnya karena banjir di satu kawasan? Yang divariasikan: banyak dan letak sisi yang dihapus.
- **Ukuran gabungan** — Setelah kedua ukuran dipahami terpisah, adakah cara menggabungkannya tanpa menyembunyikan jenis kerusakan? Yang divariasikan: bobot penggabungan.
- **Jaringan berarah** — Pada jalan satu arah atau jaringan penerusan pesan, apakah peta sisi kritis berubah? Yang divariasikan: arah sisi.
- **Kestabilan rute** — Kaitkan dengan [S1-0004](S1-0004-stabilitas-lintasan-bobot.md): sisi yang penghapusannya menambah jarak besar mungkin juga sisi yang bobotnya paling sensitif. Yang divariasikan: bobot sisi.

## Objek Penelitian

- **Objek matematika:** graf sederhana tak berarah terhubung $G=(V,E)$ dan graf hasil penghapusan satu sisi $G-e$.
- **Input/kondisi:** kelas graf atau jaringan nyata, banyak titik, dan sisi $e$ yang dihapus satu per satu.
- **Fokus analisis:** banyak pasangan titik yang menjadi terpisah dan tambahan jarak pada pasangan yang tetap terhubung.
- **Keluaran:** nilai $A(e)$ dan $B(e)$ untuk setiap sisi serta daftar sisi kritis menurut masing-masing ukuran.

## Bekal Teori

Jarak $d_G(u,v)$ adalah banyak sisi pada lintasan terpendek dari $u$ ke $v$. Untuk sisi $e$, definisikan
$$
A(e) = \bigl|\{\{u,v\} : u, v \text{ terhubung di } G \text{ tetapi terpisah di } G - e\}\bigr|,
\qquad
B(e) = \sum_{\{u,v\} \text{ tetap terhubung}} \bigl(d_{G-e}(u,v) - d_G(u,v)\bigr).
$$
Keduanya dilaporkan terpisah; jarak tak hingga tidak diganti dengan angka sembarang. Sisi $e$ memiliki $A(e) > 0$ tepat ketika $e$ adalah jembatan.

Contoh: pada lintasan $P_6$, menghapus sisi tengah memberi $A(e) = 9$ dan $B(e) = 0$, sedangkan menghapus sisi ujung memberi $A(e) = 5$. Pada siklus $C_6$, menghapus sisi mana pun memberi $A(e) = 0$ dan $B(e) = 8$, karena jumlah jarak naik dari 27 menjadi 35.

## Ruang Lingkup

- Graf sederhana tak berarah yang awalnya terhubung; sisi berbobot dan jaringan berarah hanya sebagai eksplorasi.
- Fokus pada penghapusan satu sisi.
- Graf buatan dipakai untuk memahami pola, dan sedikitnya satu jaringan nyata dipakai untuk menguji tafsiran.

## Arah Metode

1. Hitung manual kedua ukuran pada lintasan, siklus, dan graf kecil yang memiliki jembatan.
2. Hitung jarak dan komponen sebelum dan sesudah setiap penghapusan dengan pencarian melebar (BFS).
3. Periksa program dengan hasil manual dan dengan sifat jembatan; normalisasi ukuran bila membandingkan graf berbeda ukuran, tanpa mencampur kedua ukuran.
4. Bandingkan sebaran dan peringkat sisi antarkelas graf, lalu terapkan pada jaringan nyata dan tafsirkan sisi-sisi kritisnya.

## Data dan Perangkat

- **Jenis dan sumber data:** graf buatan yang dibentuk dari definisi, serta jaringan nyata yang terbuka, misalnya jaringan jalan suatu wilayah dari OpenStreetMap atau jaringan sosial dari kumpulan data publik.
- **Perangkat:** Python dengan NetworkX; OSMnx untuk mengambil jaringan jalan bila diperlukan.
- **Kendala akses/etika:** gunakan data publik tanpa identitas pribadi; untuk jaringan jalan, batasi wilayah agar komputasi tetap ringan.

## Potensi Temuan

- Kemungkinan ada sisi yang bukan jembatan tetapi menambah jarak sangat besar, sehingga perlu diperlakukan hampir sekritis jembatan.
- Peringkat sisi menurut $A(e)$ dan $B(e)$ mungkin hanya sedikit beririsan; bila ternyata sangat mirip pada suatu kelas, hasil itu tetap bermakna.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Ide Terkait

- [S1-0004 — Stabilitas Lintasan Terpendek terhadap Perubahan Bobot Satu Sisi](S1-0004-stabilitas-lintasan-bobot.md): menutup sisi adalah kasus ekstrem dari menaikkan bobotnya.
- [S1-0006 — Perubahan Konektivitas Graf Fuzzy akibat Variasi Ambang Keanggotaan Sisi](S1-0006-ambang-konektivitas-graf-fuzzy.md): melepas sisi lemah sekaligus, bukan satu per satu.

## Pertanyaan Terbuka

Apakah ukuran jarak perlu dinormalisasi terhadap banyak pasangan yang tetap terhubung? Tetapkan sebelum membandingkan graf atau jaringan yang berbeda ukuran.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Judul dipertegas: kata "Analisis" dihapus agar judul langsung menyebut objek dan sifat yang dikaji.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
- 2026-12-22 — Dirumuskan ulang dengan narasi masalah yang lebih runtut, Sekilas, kontribusi, usulan rumusan masalah, arah eksplorasi, contoh numerik, dan pengujian pada jaringan nyata; bagian prasyarat, luaran minimum, kelayakan, dan bacaan awal dihapus.
