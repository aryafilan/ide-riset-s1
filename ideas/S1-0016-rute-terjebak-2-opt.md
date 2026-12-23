# Banyaknya Rute Terjebak pada Perbaikan 2-opt dan Peran Titik di Dalam Selubung Cembung

| Metadata | Nilai |
| --- | --- |
| ID | S1-0016 |
| Bidang utama | optimasi |
| Bidang terkait | graf, kombinatorika |
| Tingkat kesulitan | menengah |
| Status | draft |
| Data | sintetis |
| Dibuat | 2026-12-23 |
| Diperbarui | 2026-12-23 |

## Sekilas

- **Masalah:** Perbaikan rute dengan langkah 2-opt dapat berhenti pada rute yang belum terpendek, dan belum jelas ciri sebaran lokasi yang membuat rute terjebak seperti itu banyak atau sedikit.
- **Penerapan:** Distribusi barang, bus sekolah, kunjungan wisata, patroli dan pemeliharaan jaringan, serta pengeboran papan sirkuit.
- **Ruang eksplorasi:** Banyak titik di dalam selubung cembung, susunan titik pada batas, peluang mencapai rute terpendek dari awal acak, jarak jalan yang tidak Euclid, dan operator perbaikan lain.

## Masalah Penelitian

Banyak skripsi rute di riwayat bimbingan mencari rute kunjungan terpendek dengan algoritma semut, algoritma genetika, koloni lebah, simulated annealing, atau tabu search. Sejumlah di antaranya melaporkan bahwa perubahan parameter tidak berpengaruh nyata. Satu penjelasan yang mungkin adalah instansnya terlalu mudah. Penjelasan itu belum diukur dalam penelitian tersebut.

Ukuran kemudahan yang wajar adalah banyaknya rute terjebak. Rute terjebak adalah rute yang tidak dapat diperpendek dengan satu langkah 2-opt, yaitu mengganti dua ruas rute dengan dua ruas lain. Bila hanya ada satu rute terjebak, rute itu pasti rute terpendek, sehingga perbaikan sederhana dari awal mana pun sudah cukup. Bila rute terjebak banyak, metode yang lebih canggih baru diperlukan.

Contoh kecil memperlihatkan gejalanya. Empat lokasi membentuk persegi panjang, dan satu lokasi terletak di dalamnya. Dari dua belas rute yang mungkin, terdapat dua rute terjebak. Rute terjebak yang kedua sekitar $0.8\%$ lebih panjang daripada rute terpendek. Perhitungannya ada di bagian Bekal Teori. Sebaliknya, bila semua lokasi terletak pada batas selubung cembung, rute terjebak hanya satu.

Masalahnya adalah menjelaskan bagaimana banyaknya rute terjebak ditentukan oleh susunan lokasi, terutama oleh banyaknya titik di dalam selubung cembung, serta membuktikan batas dan pola yang muncul.

## Mengapa Masalah Ini Penting?

Secara praktis, banyaknya rute terjebak menentukan apakah suatu instans memerlukan metaheuristik. Ukuran ini juga memberi cara membaca ulang hasil penelitian parameter yang tidak signifikan. Secara matematis, masalah ini menghubungkan optimasi rute dengan geometri kombinatorial. Rute terjebak pada jarak Euclid selalu berupa poligon sederhana, sehingga banyaknya dibatasi oleh banyaknya poligon sederhana yang melalui semua titik. Hubungan itu memberi keluarga objek berparameter yang dapat dihitung, dijelajahi, dan dibuktikan sebagian.

## Contoh Penerapan

Titik mewakili lokasi yang harus dikunjungi, jarak antartitik mewakili panjang perjalanan, dan rute mewakili urutan kunjungan yang kembali ke titik awal.

- **Distribusi barang:** Kendaraan mengantar ke toko-toko dalam satu wilayah. Mengetahui bahwa susunan toko hanya memiliki sedikit rute terjebak membantu memutuskan bahwa perbaikan 2-opt sederhana sudah memadai tanpa perangkat lunak optimasi yang mahal.
- **Bus sekolah:** Rute penjemputan disusun ulang setiap tahun ajaran. Bila rumah siswa banyak berada di tengah wilayah, rute terjebak diduga bertambah. Ukuran ini membantu perencana memutuskan kapan beberapa kali percobaan dari awal berbeda perlu dilakukan.
- **Kunjungan wisata:** Paket wisata satu hari mengunjungi beberapa objek. Ukuran banyaknya rute terjebak menjelaskan mengapa berbagai algoritma memberi rute yang sama pada kota kecil, dan kapan perbedaan mulai muncul.
- **Patroli dan pemeliharaan jaringan:** Petugas memeriksa menara atau gardu yang tersebar. Bila semua lokasi terletak pada batas selubung cembung, satu kali perbaikan sudah menghasilkan rute terpendek. Bila banyak lokasi di tengah, pengecekan tambahan diperlukan.
- **Pengeboran papan sirkuit:** Mesin bor berpindah antarlubang dengan jarak lurus. Susunan lubang yang menghasilkan banyak rute terjebak memerlukan strategi pencarian yang lebih kuat untuk menghemat waktu produksi.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Batas atas dan konstruksi yang mencapainya untuk banyaknya rute terjebak ketika hanya ada satu titik di dalam selubung cembung.
- Tabel dan pola banyaknya rute terjebak serta banyaknya poligon sederhana untuk dua atau tiga titik dalam, disertai dugaan yang diberi batas jelas.
- Ukuran kemudahan instans, yaitu peluang perbaikan 2-opt dari rute awal acak mencapai rute terpendek, beserta hubungannya dengan banyaknya titik dalam.
- Contoh penyangkal yang memperlihatkan kapan sifat-sifat di atas gagal pada jarak jalan yang tidak Euclid.

Fakta bahwa rute terpendek mengunjungi titik batas selubung cembung menurut urutan pada selubung, dan fakta bahwa rute terjebak pada jarak Euclid tidak memiliki persilangan, sudah dikenal dan dipakai sebagai bekal. Kontribusi yang dicari adalah hitungan, batas, dan pola banyaknya rute terjebak.

## Usulan Rumusan Masalah

Setiap pertanyaan berikut cukup untuk satu skripsi dan dapat dipersempit lagi dalam diskusi bimbingan.

1. Untuk $h$ titik pada batas selubung cembung dan satu titik dalam, berapa banyak rute terjebak paling banyak, dan susunan titik seperti apa yang mencapainya?
2. Untuk dua atau tiga titik dalam, bagaimana banyaknya poligon sederhana dan banyaknya rute terjebak bergantung pada $h$ dan pada letak titik dalam?
3. Bagaimana peluang perbaikan 2-opt dari rute awal acak mencapai rute terpendek berubah ketika banyaknya titik dalam bertambah, sedangkan banyaknya titik tetap?
4. Pada koordinat lokasi nyata dari skripsi rute terdahulu, berapa banyak titik dalam dan rute terjebak, dan apakah ukuran ini menjelaskan mengapa parameter metaheuristik tidak berpengaruh nyata?
5. Bila jarak Euclid diganti jarak jalan, sifat mana yang tetap berlaku dan sifat mana yang gagal, dan seberapa banyak rute terjebak bertambah?
6. Apakah operator lain, misalnya or-opt atau gabungan 2-opt dengan or-opt, mengurangi banyaknya rute terjebak secara berarti pada keluarga instans yang sama?

## Arah Eksplorasi

Cabang berikut menjadi perluasan setelah pertanyaan pilihan terjawab; satu atau dua cabang sudah memadai.

- **Letak titik dalam:** Apakah titik dalam yang dekat ke batas menghasilkan lebih sedikit rute terjebak daripada titik di tengah? Yang divariasikan: jarak titik dalam ke batas selubung.
- **Selubung berlapis:** Bila titik dalam sendiri membentuk lapisan cembung kedua, apakah banyaknya rute terjebak mengikuti pola tertentu? Yang divariasikan: banyaknya titik pada lapisan kedua.
- **Jarak tidak simetris:** Bagaimana definisi rute terjebak berubah bila jarak pergi dan pulang berbeda? Yang divariasikan: tingkat asimetri jarak.
- **Kualitas rute terjebak:** Seberapa jauh rute terjebak terpanjang dari rute terpendek? Yang divariasikan: banyak dan letak titik dalam; kaitkan dengan [S1-0010](S1-0010-kualitas-greedy-knapsack.md) yang mengkaji selisih heuristik terhadap optimum.
- **Ketahanan terhadap perubahan jarak:** Apakah rute terjebak berubah bila satu jarak diubah sedikit? Kaitkan dengan [S1-0004](S1-0004-stabilitas-lintasan-bobot.md). Yang divariasikan: besar perubahan satu jarak.

## Objek Penelitian

- **Objek matematika:** Masalah rute kunjungan (TSP) simetris pada $n$ titik di bidang dengan jarak Euclid, yaitu graf lengkap $K_n$ berbobot jarak, dengan $h$ titik pada batas selubung cembung dan $k = n - h$ titik dalam.
- **Input/kondisi:** Koordinat titik dalam posisi umum, yaitu tidak ada tiga titik segaris dan tidak ada dua rute dengan panjang sama.
- **Fokus analisis:** Pengaruh $h$, $k$, dan letak titik dalam terhadap banyaknya rute terjebak.
- **Keluaran:** Banyaknya rute terjebak, banyaknya poligon sederhana, peluang mencapai rute terpendek dari awal acak, serta batas dan dugaan yang dibuktikan atau diuji.

## Bekal Teori

### Rute, Langkah 2-opt, dan Rute Terjebak

Rute adalah urutan kunjungan semua $n$ titik yang kembali ke titik awal. Rute dan kebalikannya dianggap sama, sehingga banyaknya rute berbeda adalah $(n-1)!/2$. Langkah 2-opt menghapus dua ruas tak bersebelahan, misalnya $ab$ dan $cd$, lalu menyambung kembali dengan $ac$ dan $bd$ sehingga tetap terbentuk satu rute. Rute terjebak adalah rute yang tidak dapat diperpendek dengan satu langkah 2-opt mana pun.

### Fakta yang Sudah Dikenal

Selubung cembung adalah poligon cembung terkecil yang memuat semua titik. Titik batas adalah titik sudut selubung, sedangkan titik dalam adalah titik lainnya. Dua fakta berikut menjadi bekal.

- **Rute terjebak tanpa persilangan:** Bila dua ruas $ab$ dan $cd$ bersilangan di titik $x$, ketaksamaan segitiga memberi $|ac| + |bd| < |ax| + |xc| + |bx| + |xd| = |ab| + |cd|$. Dengan demikian satu langkah 2-opt memperpendek rute, sehingga rute terjebak merupakan poligon sederhana.
- **Urutan selubung:** Poligon sederhana yang melalui semua titik mengunjungi titik batas menurut urutan siklisnya pada selubung. Akibatnya, bila $k = 0$, poligon sederhana hanya satu, dan rute terjebak tunggal sekaligus rute terpendek.

### Kasus Satu Titik Dalam

Misalkan $k = 1$ dengan titik dalam $p$. Setiap poligon sederhana diperoleh dengan menyisipkan $p$ di antara dua titik batas yang berurutan, sehingga terdapat tepat $h$ poligon sederhana. Menyisipkan $p$ pada sisi $ab$ menambah panjang sebesar $c(ab) = |ap| + |pb| - |ab|$. Memindahkan $p$ ke sisi tetangga merupakan satu langkah 2-opt. Karena itu rute terjebak harus memiliki $c$ yang lebih kecil daripada kedua sisi tetangganya. Akibatnya banyaknya rute terjebak paling banyak $\lfloor h/2 \rfloor$. Syarat itu perlu, tetapi tidak cukup: langkah 2-opt lain juga dapat memperpendek rute. Uji komputasi awal menemukan susunan yang mencapai $\lfloor h/2 \rfloor$ untuk setiap $h$ genap dengan $4 \le h \le 20$ dan setiap $h$ ganjil dengan $5 \le h \le 13$. Pada susunan itu titik batas terletak pada lingkaran dengan jarak sudut berselang panjang dan pendek, dan $p$ terletak di dekat pusat. Untuk $h$ ganjil ditambahkan satu jarak sudut sisa. Bukti umum konstruksi tersebut masih perlu disusun.

### Contoh Numerik

Tinjau persegi panjang $A(0,0)$, $B(6,0)$, $C(6,2)$, $D(0,2)$ dan titik dalam $P(3, 0.9)$. Terdapat $4!/2 = 12$ rute, dan empat di antaranya poligon sederhana. Rute $A \to D \to C \to B \to P \to A$ menyisipkan $P$ pada sisi $AB$ dan panjangnya sekitar $16.264$. Rute ini terpendek. Rute $A \to B \to C \to P \to D \to A$ menyisipkan $P$ pada sisi $CD$ dan panjangnya sekitar $16.391$. Kedua rute yang menyisipkan $P$ pada sisi pendek panjangnya sekitar $20.327$. Tidak ada langkah 2-opt yang memperpendek rute kedua, sehingga perbaikan 2-opt yang tiba pada rute itu berhenti di sana.

## Ruang Lingkup

- Kajian utama memakai jarak Euclid dan titik dalam posisi umum, dengan $n \le 11$ agar semua rute dapat dienumerasi, serta $k \le 3$ untuk hitungan teoretis.
- Instans yang lebih besar dipakai hanya untuk memperkirakan peluang mencapai rute terpendek dengan banyak percobaan dari awal acak.
- Jarak jalan dan jarak tidak simetris dipakai sebagai bahan uji batas berlakunya hasil, bukan sebagai objek pembuktian.
- Penelitian tidak merancang metaheuristik baru dan tidak mengklaim hasil untuk TSP berukuran besar.

## Arah Metode

1. Periksa contoh persegi panjang secara manual, lalu buktikan ulang kedua fakta bekal dan rumus banyaknya poligon sederhana untuk $k = 1$.
2. Susun program yang mengenumerasi semua rute untuk $n$ kecil, menandai poligon sederhana, dan memeriksa setiap rute terhadap semua langkah 2-opt.
3. Bangkitkan keluarga instans dengan $h$ dan $k$ terkendali dan seed tercatat. Catat banyaknya rute terjebak, banyaknya poligon sederhana, dan peluang mencapai rute terpendek dari awal acak.
4. Susun dugaan dari tabel, cari contoh penyangkal dengan pencarian acak dan pendakian bukit pada letak titik, lalu buktikan dugaan yang bertahan sejauh mungkin.
5. Uji hasil pada koordinat lokasi nyata dan pada matriks jarak jalan, lalu jelaskan selisihnya terhadap model Euclid.

## Data dan Perangkat

- **Jenis dan sumber data:** Titik sintetis dengan $h$ dan $k$ terkendali. Sebagai bahan uji, koordinat lokasi publik (misalnya objek wisata atau kantor layanan) dapat diambil dari peta terbuka.
- **Perangkat:** Python dengan NumPy dan SciPy (fungsi selubung cembung), serta Matplotlib untuk menggambar rute; enumerasi $n \le 11$ masih terjangkau komputer biasa.
- **Keterulangan:** Simpan koordinat, seed, dan daftar rute terjebak setiap instans, lalu cocokkan program dengan contoh manual.

## Potensi Temuan

- Banyaknya rute terjebak diduga tumbuh jauh lebih lambat daripada banyaknya poligon sederhana, sehingga instans dengan sedikit titik dalam tetap mudah walaupun titiknya banyak.
- Titik dalam yang dekat ke pusat dan sisi selubung yang panjangnya berselang diduga menghasilkan rute terjebak terbanyak.
- Pada jarak jalan, rute terjebak dapat memuat ruas yang tampak bersilangan pada peta. Hal ini menjadi contoh penyangkal yang menunjukkan bahwa sifat geometris tidak berlaku otomatis pada data nyata.
- Bila peluang mencapai rute terpendek tidak berhubungan dengan banyaknya titik dalam, ukuran kemudahan lain, misalnya kualitas rute terjebak terburuk, perlu dipertimbangkan.

Semua potensi di atas adalah hipotesis/kemungkinan, bukan temuan yang telah diverifikasi.

## Ide Terkait

- [S1-0010: Kualitas solusi greedy pada knapsack](S1-0010-kualitas-greedy-knapsack.md): sama-sama mencari kondisi data yang membuat heuristik berhasil atau gagal.
- [S1-0004: Stabilitas lintasan terpendek](S1-0004-stabilitas-lintasan-bobot.md): mengkaji kepekaan solusi optimum terhadap perubahan jarak.
- [S1-0003: Urutan titik pada pewarnaan greedy](S1-0003-urutan-greedy-pewarnaan-graf.md): mengkaji pengaruh titik awal atau urutan terhadap mutu heuristik.

## Pertanyaan Terbuka

Perlu disepakati apakah rute dengan panjang sama dianggap terjebak, apakah dipakai jarak Euclid murni atau jarak jalan sebagai objek utama, dan berapa batas $n$ yang masih realistis untuk enumerasi pada perangkat yang tersedia.

## Referensi

- Deineko, V. G., Hoffmann, M., Okamoto, Y., Woeginger, G. J. (2006). [The traveling salesman problem with few inner points](https://research.tue.nl/en/publications/the-traveling-salesman-problem-with-few-inner-points-2/). Operations Research Letters 34(1).
- Deineko, V. G., van Dal, R., Rote, G. (1994). [The convex-hull-and-line traveling salesman problem: A solvable case](https://page.mi.fu-berlin.de/rote/Papers/pdf/The+convex-hull-and-line+traveling+salesman+problem:+A+solvable+case.pdf). Information Processing Letters 51.
- Englert, M., Röglin, H., Vöcking, B. (2014). [Worst case and probabilistic analysis of the 2-Opt algorithm for the TSP](https://doi.org/10.1007/s00453-013-9801-4). Algorithmica 68(1).
- García, A., Noy, M., Tejel, J. (2000). [Lower bounds on the number of crossing-free subgraphs of $K_N$](https://web.mat.upc.edu/marc.noy/uploads/2013/05/Crossing-free-Kn.pdf). Computational Geometry 16.
- Ochoa, G., Veerapen, N. (2018). [Mapping the global structure of TSP fitness landscapes](https://doi.org/10.1007/s10732-017-9334-0). Journal of Heuristics 24(3).

## Riwayat Revisi

- 2026-12-23: Usulan topik dicatat dari keterkaitan beberapa skripsi rute terdahulu yang melaporkan pengaruh parameter metaheuristik yang lemah pada instans kecil.
