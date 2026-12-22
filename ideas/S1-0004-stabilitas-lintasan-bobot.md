# Stabilitas Lintasan Terpendek terhadap Perubahan Bobot Satu Sisi

| Metadata | Nilai |
| --- | --- |
| ID | S1-0004 |
| Bidang utama | graf |
| Bidang terkait | optimasi |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-22 |

## Sekilas

- **Masalah:** Rute yang semula terpendek dapat tetap optimal, menjadi seri, atau kalah setelah bobot satu sisi berubah.
- **Penerapan:** Navigasi, evakuasi, logistik, perutean data, dan pemeliharaan jaringan.
- **Ruang eksplorasi:** Sisi pada atau di luar rute awal, lintasan alternatif, ikatan, dan perubahan dua bobot.

## Masalah Penelitian

Suatu jaringan mempunyai dua rute antara asal dan tujuan. Rute pertama panjangnya empat, sedangkan rute kedua panjangnya lima. Jika bobot satu sisi pada rute pertama naik satu, kedua rute menjadi sama panjang. Kenaikan yang lebih besar membuat rute kedua lebih pendek.

Perubahan rute berbeda dari perubahan jarak. Sebelum rute berganti, jarak minimum sudah dapat meningkat. Jika sisi yang bobotnya berubah tidak dilalui rute awal, kenaikan bobotnya justru tidak memengaruhi rute tersebut. Penurunan bobot sisi di luar rute awal dapat menghasilkan keadaan sebaliknya.

Masalahnya adalah menentukan batas perubahan bobot yang mempertahankan suatu lintasan awal sebagai lintasan terpendek dan menjelaskan peran lintasan alternatif.

## Mengapa Masalah Ini Penting?

Panjang rute terbaik saja tidak menunjukkan ketahanannya. Dua rute dapat memiliki panjang awal sama, tetapi batas perubahan bobot yang membuatnya berganti dapat berbeda.

## Contoh Penerapan

Bobot sisi dapat menyatakan waktu, biaya, atau latensi. Model perlu memilih satu arti bobot yang konsisten.

- **Navigasi:** Perubahan waktu tempuh pada satu ruas dapat mengubah rute yang disarankan.
- **Evakuasi:** Kenaikan waktu pada jalur yang terganggu menunjukkan kapan rute alternatif perlu dipakai.
- **Logistik:** Perubahan biaya pada satu hubungan pengiriman dapat membuat pilihan rute lama tidak lagi termurah.
- **Jaringan komputer:** Kenaikan latensi suatu tautan dapat mengalihkan lintasan data.
- **Pemeliharaan jaringan:** Batas perubahan yang kecil membantu mengenali sisi yang pemantauan bobotnya perlu lebih teliti.

Contoh tersebut memberi motivasi. Pemakaian pada sistem nyata memerlukan bobot yang dapat diukur dan diperbarui.

## Kontribusi yang Diharapkan

- Rumus batas perubahan untuk satu sisi pada keluarga graf dengan lintasan alternatif yang terstruktur.
- Pembedaan kondisi ketika lintasan awal tetap optimal, seri dengan lintasan lain, atau tidak optimal lagi.
- Pemeriksaan komputasional yang membandingkan batas analitis dengan hasil perhitungan jarak pada graf kecil.

Batas dari dua rute sederhana menjadi titik awal. Kontribusi yang dicari adalah pola pada keluarga graf yang ukuran dan letak sisinya bervariasi.

## Usulan Rumusan Masalah

Satu skripsi cukup memilih satu pertanyaan utama.

1. Pada siklus berbobot, bagaimana letak sisi dan selisih panjang kedua rute menentukan batas kenaikan bobot yang masih mempertahankan rute awal?
2. Bagaimana batas tersebut berubah jika satu rute mempunyai lebih dari satu lintasan alternatif pada graf tangga?
3. Apa perbedaan akibat menaikkan bobot sisi pada rute awal dan menurunkan bobot sisi di luar rute awal?
4. Kapan lintasan awal tetap optimal tetapi tidak lagi menjadi satu-satunya lintasan terpendek?
5. Pada jaringan jalan kecil dengan bobot waktu tempuh yang terdokumentasi, sisi mana yang paling kecil batas perubahannya?
6. Bagaimana hasil berubah bila dua bobot sisi berubah bersamaan menurut skenario yang ditetapkan?

## Arah Eksplorasi

- **Sisi di luar rute:** Berapa penurunan bobot yang membuat lintasan lain mengambil alih? Yang divariasikan: letak sisi.
- **Ikatan lintasan:** Bagaimana batas ditulis bila sejak awal ada beberapa lintasan terpendek? Yang divariasikan: selisih panjang awal.
- **Dua perubahan:** Bagaimana daerah kestabilan berubah jika dua bobot bervariasi? Yang divariasikan: pasangan sisi.
- **Jaringan berarah:** Apakah batas berubah pada hubungan satu arah? Yang divariasikan: arah sisi.

## Objek Penelitian

- **Graf:** sederhana, tak berarah, terhubung, dan berbobot positif.
- **Input:** titik asal dan tujuan, lintasan terpendek awal yang dipilih, sisi yang diubah, dan rentang perubahan bobot.
- **Keluaran:** jarak minimum baru, status optimalitas lintasan awal, dan batas perubahan.
- **Kasus utama:** siklus berbobot dan graf tangga kecil; jaringan nyata menjadi uji penerapan.

## Bekal Teori

Panjang lintasan $P$ adalah $L(P)=\sum_{e\in P}w(e)$, dengan bobot $w(e)>0$. Jarak $d_G(s,t)$ adalah panjang minimum lintasan dari $s$ ke $t$. Suatu lintasan awal tetap optimal jika panjangnya sesudah perubahan sama dengan jarak minimum baru, walaupun ada lintasan lain yang seri.

Jika sisi $e$ berada pada $P$ dan bobotnya dinaikkan sebesar $\delta\ge0$, panjang $P$ menjadi $L(P)+\delta$. Lintasan lain yang juga memakai $e$ naik dengan jumlah yang sama. Pesaing yang menentukan batas adalah lintasan terpendek yang menghindari $e$. Jika panjang pesaing itu $A$, maka $P$ tetap optimal untuk $\delta\le A-L(P)$; pada kesamaan terjadi seri. Jika tidak ada lintasan yang menghindari $e$, tidak ada batas kenaikan hingga selama bobot tetap positif.

Rumus tersebut adalah dasar yang perlu dibuktikan dan diperiksa sebelum keluarga graf yang lebih besar dikaji.

## Ruang Lingkup

- Bobot tetap positif; satu sisi berubah pada satu waktu dalam kajian inti.
- Kestabilan dinilai untuk satu pasangan asal dan tujuan serta satu lintasan awal yang dipilih.
- Perubahan dua sisi dan jaringan berarah hanya sebagai perluasan.

## Arah Metode

1. Hitung contoh dua rute secara manual, termasuk titik seri.
2. Cari lintasan terpendek awal dan lintasan terbaik yang menghindari sisi uji. Periksa dengan Dijkstra dan enumerasi pada graf kecil.
3. Turunkan batas perubahan untuk keluarga graf pilihan. Uji nilai tepat di bawah, pada, dan di atas batas.
4. Bandingkan hasil analitis dengan perhitungan pada graf berukuran lebih besar. Catat bobot, pasangan titik, dan aturan ikatan.

## Data dan Perangkat

- **Data utama:** graf sintetis dengan bobot positif yang dibentuk dari aturan dan seed tercatat.
- **Kasus nyata:** jaringan jalan kecil dari sumber terbuka jika bobot waktu tempuh tersedia; bila tidak, gunakan panjang ruas dan nyatakan perbedaannya.
- **Perangkat:** Python untuk Dijkstra, pembentukan graf, dan pemeriksaan lintasan kecil.
- **Kendala:** enumerasi seluruh lintasan dibatasi pada graf kecil.

## Potensi Temuan

Sisi yang terletak pada lintasan awal dapat mempunyai batas kenaikan yang berbeda meskipun bobot awalnya sama. Jika tidak ada lintasan pengganti, lintasan awal tidak berganti walaupun jaraknya terus bertambah. Pola pada siklus mungkin perlu disesuaikan ketika banyak lintasan alternatif tersedia.

Pernyataan tersebut adalah arah pengujian, bukan hasil yang sudah dibuktikan untuk seluruh kelas.

## Ide Terkait

- [S1-0001: Dampak Penghapusan Satu Sisi terhadap Jarak dan Konektivitas Graf](S1-0001-dampak-penghapusan-sisi.md): penghapusan sisi merupakan gangguan yang lebih besar daripada perubahan bobot positif.
- [S1-0006: Perubahan Konektivitas Graf Fuzzy akibat Variasi Ambang Keanggotaan Sisi](S1-0006-ambang-konektivitas-graf-fuzzy.md): mengubah sisi yang dipertahankan melalui ambang.

## Pertanyaan Terbuka

Apakah fokus utama kenaikan bobot pada sisi rute awal atau penurunan bobot di luar rute? Keduanya memerlukan pembanding yang sedikit berbeda.

## Riwayat Revisi

- 2026-12-20: Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20: Ditambahkan Contoh Penerapan.
- 2026-12-22: Usulan rumusan masalah diperluas dan bagian yang tidak lagi dipakai dihapus.
- 2026-12-22: Struktur lengkap ditambahkan dengan batas kestabilan, kasus seri, dan peran lintasan pengganti.
