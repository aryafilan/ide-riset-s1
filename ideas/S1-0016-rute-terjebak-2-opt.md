# Pengaruh Sebaran Titik terhadap Banyaknya Rute yang Terjebak pada 2-opt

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

- **Masalah:** Suatu rute kunjungan dapat berhenti diperbaiki meskipun masih ada rute lain yang lebih pendek. Apakah banyaknya lokasi di bagian tengah wilayah membuat keadaan tersebut lebih sering terjadi?
- **Penerapan:** Penyusunan rute distribusi barang, bus sekolah, perjalanan wisata, pemeriksaan fasilitas, dan pergerakan mesin bor.
- **Ruang eksplorasi:** Banyak dan letak titik di dalam selubung cembung, susunan titik terluar, pengaruh rute awal, dan penggunaan jarak jalan.

## Masalah Penelitian

Misalkan suatu kendaraan harus mengunjungi beberapa lokasi, kemudian kembali ke tempat keberangkatan. Tujuannya adalah memperoleh urutan kunjungan dengan total jarak sekecil mungkin. Salah satu cara mencari rute tersebut adalah memulai dari sebarang rute, lalu mengubah urutan kunjungan sedikit demi sedikit. Setiap perubahan hanya diterima jika menghasilkan rute yang lebih pendek. Pada metode 2-opt, perubahan dilakukan dengan melepas dua ruas perjalanan dan menyambungkan kembali keempat ujungnya hingga terbentuk satu rute baru.

Masalah muncul ketika tidak ada lagi perubahan 2-opt yang dapat memperpendek rute. Proses perbaikan pun berhenti, padahal belum tentu diperoleh rute terpendek. Rute yang tidak dapat diperpendek lagi dengan cara tersebut disebut rute terjebak.

Letak lokasi ternyata berkaitan dengan masalah ini. Misalkan terdapat empat lokasi di sudut suatu persegi panjang. Hanya ada satu rute tanpa persilangan, yaitu rute yang mengelilingi persegi panjang. Dengan jarak garis lurus, perbaikan 2-opt akan berakhir pada rute tersebut dari mana pun proses dimulai. Jika ditambahkan satu lokasi di bagian dalam persegi panjang, keadaannya dapat berubah. Pada contoh di bagian Bekal Teori, terdapat dua rute yang sama-sama tidak dapat diperpendek lagi dengan 2-opt. Namun, salah satunya lebih panjang sekitar $0.8\%$ daripada yang lain.

Persegi panjang pada contoh tersebut merupakan selubung cembung, yaitu daerah cembung terkecil yang memuat seluruh lokasi. Secara umum, selubung cembung dapat berbentuk poligon lain, bergantung pada posisi lokasi terluar.

Masalahnya adalah menentukan bagaimana banyaknya titik di dalam selubung cembung dan letak titik-titik tersebut memengaruhi banyaknya rute terjebak.

## Mengapa Masalah Ini Penting?

Jika hanya terdapat satu rute terjebak, rute tersebut pasti merupakan rute terpendek. Perbaikan 2-opt dari sebarang rute awal akan berakhir pada rute yang sama. Jika terdapat beberapa rute terjebak, hasil akhir mungkin bergantung pada rute awal dan urutan perbaikan. Sebagian rute akhir dapat lebih panjang daripada rute terpendek.

Mengetahui banyaknya rute terjebak, panjang masing-masing rute, dan peluang mencapai rute terpendek membantu menjelaskan kapan metode sederhana sudah memadai dan kapan pencarian perlu diulang atau diperluas. Banyaknya rute terjebak saja belum cukup untuk menyatakan bahwa suatu masalah sulit diselesaikan.

Sejumlah penelitian rute dalam riwayat bimbingan melaporkan bahwa perubahan parameter algoritma semut, algoritma genetika, atau metode pencarian lainnya tidak banyak mengubah hasil. Salah satu kemungkinan adalah bahwa susunan lokasi yang digunakan memang memungkinkan rute terpendek ditemukan dengan mudah. Hubungan tersebut perlu diuji, bukan langsung dianggap sebagai penyebab.

## Contoh Penerapan

Setiap titik mewakili lokasi yang harus dikunjungi. Jarak antartitik digunakan untuk menghitung total panjang perjalanan.

- **Distribusi barang:** Suatu kendaraan mengirim barang ke sejumlah toko. Sebaran toko dapat digunakan untuk menilai apakah satu kali perbaikan rute sudah memadai atau diperlukan beberapa kali pencarian dengan rute awal yang berbeda.
- **Bus sekolah:** Rumah siswa tersebar di suatu wilayah. Hasil penelitian dapat membantu menilai pengaruh sebaran rumah terhadap ketepatan rute penjemputan yang diperoleh dengan metode sederhana.
- **Kunjungan wisata:** Wisatawan ingin mengunjungi beberapa objek dalam satu perjalanan. Susunan lokasi objek wisata dapat membantu menjelaskan mengapa beberapa metode menghasilkan rute yang sama, sedangkan pada wilayah lain hasilnya berbeda.
- **Pemeriksaan fasilitas:** Petugas mengunjungi sejumlah gardu listrik atau menara komunikasi. Perbandingan hasil dari beberapa rute awal dapat membantu memilih urutan kunjungan dengan jarak tempuh lebih pendek.
- **Pengeboran papan sirkuit:** Mesin bor berpindah dari satu lubang ke lubang lain. Posisi lubang menentukan jarak yang harus ditempuh mesin. Penelitian dapat membantu mengenali susunan lubang yang memerlukan pencarian rute lebih teliti.

Model utama memakai jarak garis lurus. Penggunaan jarak jalan, batas waktu kunjungan, kapasitas kendaraan, dan kendala lain pada penerapan nyata memerlukan penyesuaian model serta pemeriksaan data tersendiri.

## Kontribusi yang Diharapkan

- Batas atas banyaknya rute terjebak untuk susunan lokasi dengan tepat satu titik di dalam selubung cembung, beserta konstruksi susunan titik yang mencapai batas tersebut jika dapat dibuktikan.
- Pola hubungan antara banyaknya titik di bagian dalam dan banyaknya rute terjebak, dimulai dari kasus dua atau tiga titik dalam.
- Hubungan antara banyaknya rute terjebak, selisih panjang rute terhadap rute terpendek, dan peluang memperoleh rute terpendek dari rute awal acak.
- Contoh susunan lokasi atau matriks jarak jalan yang menunjukkan kapan pola geometris tersebut tidak lagi berlaku.

Sifat bahwa rute terpendek pada jarak Euclid tidak bersilangan sudah dikenal. Kontribusi yang dicari adalah penjelasan tentang banyaknya rute yang tidak dapat diperpendek lagi dengan 2-opt, bukan pembuktian ulang sifat tersebut semata.

## Usulan Rumusan Masalah

Satu skripsi cukup memilih satu pertanyaan utama.

1. Jika terdapat tepat satu titik di dalam selubung cembung, berapa banyak rute terjebak yang mungkin terbentuk dan susunan titik seperti apa yang menghasilkan jumlah terbanyak?
2. Jika terdapat dua atau tiga titik di dalam selubung cembung, bagaimana letak titik tersebut dan banyaknya titik terluar menentukan banyaknya rute terjebak?
3. Jika jumlah seluruh lokasi tetap, bagaimana perubahan banyaknya titik dalam memengaruhi peluang 2-opt memperoleh rute terpendek dari rute awal acak?
4. Pada koordinat lokasi dari penelitian rute terdahulu yang datanya tersedia, bagaimana hubungan antara sebaran lokasi, banyaknya rute terjebak, dan keberhasilan beberapa kali pencarian 2-opt?
5. Apakah sifat rute terjebak pada jarak garis lurus masih berlaku jika jarak antarlokasi diganti dengan panjang perjalanan melalui jalan?
6. Seberapa banyak rute terjebak dapat dihilangkan apabila selain 2-opt digunakan pula or-opt, yaitu perbaikan dengan memindahkan satu atau beberapa lokasi berurutan ke posisi lain dalam rute?

## Arah Eksplorasi

- **Letak titik dalam:** Bandingkan susunan dengan titik dalam dekat batas dan susunan dengan titik dalam dekat pusat wilayah. Banyaknya titik dan posisi titik terluar dibuat tetap.
- **Selubung berlapis:** Bentuk selubung cembung dari titik-titik dalam, kemudian periksa pengaruh banyaknya titik pada lapisan kedua terhadap banyaknya rute terjebak.
- **Jarak tidak simetris:** Periksa perubahan rute terjebak ketika jarak perjalanan dari suatu lokasi ke lokasi lain tidak sama dengan jarak perjalanan sebaliknya. Gunakan definisi langkah perbaikan yang sesuai dengan arah perjalanan.
- **Kualitas rute terjebak:** Ukur selisih antara rute terjebak terpanjang dan rute terpendek ketika banyak dan letak titik dalam diubah. Hubungannya serupa dengan masalah mutu solusi pada [S1-0010](S1-0010-kualitas-greedy-knapsack.md).
- **Ketahanan terhadap perubahan jarak:** Periksa apakah perubahan kecil pada satu jarak dapat menambah atau mengurangi rute terjebak. Lihat juga [S1-0004](S1-0004-stabilitas-lintasan-bobot.md).

## Objek Penelitian

- **Objek matematika:** Traveling Salesman Problem (TSP) simetris pada $n$ titik di bidang, dengan $n\ge 3$. Setiap pasangan titik dihubungkan oleh satu sisi yang bobotnya merupakan jarak Euclid, sehingga terbentuk graf lengkap $K_n$.
- **Input:** Koordinat $n$ titik berbeda. Tidak ada tiga titik yang segaris sehingga titik pada batas selubung cembung tepat merupakan titik sudutnya.
- **Parameter:** Banyaknya titik pada batas selubung cembung dinotasikan dengan $h$, sedangkan banyaknya titik di bagian dalam dinotasikan dengan $k$. Dengan demikian, $k=n-h$.
- **Keluaran:** Banyaknya rute terjebak, panjang rute tersebut, banyaknya rute tanpa persilangan, dan peluang memperoleh rute terpendek dengan 2-opt dari rute awal acak.

## Bekal Teori

### 1. Cara Kerja 2-opt

Rute kunjungan adalah urutan yang mengunjungi setiap titik tepat satu kali dan kembali ke titik awal. Pada jarak yang simetris, rute yang dibaca dengan arah sebaliknya memiliki panjang sama dan dianggap sebagai rute yang sama. Jika terdapat $n$ titik, banyaknya rute berbeda adalah $(n-1)!/2$.

Misalkan terdapat rute $A\to B\to C\to D\to A$. Langkah 2-opt dapat dilakukan sebagai berikut.

1. Hapus ruas $AB$ dan $CD$.
2. Sambungkan $A$ dengan $C$ serta $B$ dengan $D$.
3. Rute baru menjadi $A\to C\to B\to D\to A$.

Jika jumlah panjang ruas $AC$ dan $BD$ lebih kecil daripada jumlah panjang ruas $AB$ dan $CD$, rute baru lebih pendek. Perbaikan dilakukan berulang kali sampai tidak ada pilihan dua ruas yang dapat menghasilkan rute lebih pendek.

Rute akhir tersebut disebut optimum lokal terhadap 2-opt, atau rute terjebak. Istilah optimum lokal berarti rute sudah terbaik di antara rute-rute yang dapat diperoleh melalui satu langkah 2-opt. Istilah tersebut tidak berarti rute itu terpendek di antara semua rute yang mungkin. Rute terpendek juga termasuk optimum lokal.

### 2. Selubung Cembung dan Persilangan Rute

Misalkan beberapa titik tersebar pada bidang datar. Jika karet gelang direntangkan mengelilingi seluruh titik, kemudian dilepaskan hingga mengencang, bentuk yang mengikuti titik-titik terluar menggambarkan batas selubung cembung (*convex hull*). Daerah yang dibatasi oleh bentuk tersebut merupakan daerah cembung terkecil yang memuat semua titik.

Terdapat dua jenis titik dalam penelitian ini. Titik batas berada pada sudut selubung cembung, sedangkan titik dalam berada di bagian dalamnya.

Pada jarak Euclid, rute yang memiliki persilangan masih dapat diperpendek dengan 2-opt. Misalkan ruas $ab$ dan $cd$ berpotongan di $x$, dengan keempat ujung berbeda. Berdasarkan ketaksamaan segitiga,

$$
|ac|+|bd|<|ax|+|xc|+|bx|+|xd|=|ab|+|cd|.
$$

Notasi $|ab|$ menyatakan jarak antara titik $a$ dan $b$. Jika penyambungan yang mempertahankan satu rute adalah $ad$ dan $bc$, ketaksamaan serupa berlaku. Ketaksamaan tersebut menunjukkan bahwa melepas ruas yang bersilangan dan menyambungkannya kembali dapat memperpendek rute. Oleh karena itu, setiap rute terjebak merupakan poligon sederhana (rute tertutup tanpa persilangan).

Dalam poligon sederhana yang melalui seluruh titik, titik batas harus dikunjungi mengikuti urutannya di sepanjang selubung cembung. Jika semua titik merupakan titik batas, hanya ada satu rute tanpa persilangan. Rute tersebut sekaligus merupakan rute terpendek dan satu-satunya rute terjebak.

### 3. Apa yang Berubah jika Ada Satu Titik Dalam?

Misalkan terdapat $h$ titik batas dan satu titik dalam $p$. Urutan kunjungan titik batas sudah ditentukan oleh selubung cembung. Satu-satunya pilihan untuk membentuk rute tanpa persilangan adalah menentukan di antara dua titik batas mana titik $p$ dikunjungi.

Jika $p$ disisipkan di antara dua titik batas berurutan, misalnya $a$ dan $b$, ruas $ab$ digantikan oleh ruas $ap$ dan $pb$. Tambahan panjang akibat penyisipan tersebut adalah

$$
c(ab)=|ap|+|pb|-|ab|.
$$

Terdapat $h$ pilihan sisi selubung untuk menyisipkan $p$, sehingga terdapat tepat $h$ rute tanpa persilangan. Masing-masing memiliki panjang yang sama dengan keliling selubung ditambah nilai $c$ pada sisi tempat $p$ disisipkan.

Memindahkan $p$ dari satu sisi selubung ke sisi tetangganya dapat dilakukan dengan satu langkah 2-opt. Oleh karena itu, jika tambahan panjang pada salah satu sisi tetangga lebih kecil, rute semula belum terjebak. Jika biaya penyisipan pada setiap pasangan sisi bertetangga berbeda, sisi yang menghasilkan rute terjebak harus mempunyai biaya lebih kecil daripada kedua tetangganya. Dua sisi yang bertetangga tidak mungkin sama-sama memenuhi syarat ini. Karena terdapat $h$ sisi yang tersusun melingkar, banyaknya rute terjebak paling banyak $\lfloor h/2\rfloor$.

Batas tersebut belum menjamin bahwa setiap sisi dengan biaya penyisipan terkecil di antara kedua tetangganya menghasilkan rute terjebak. Masih ada langkah 2-opt lain yang harus diperiksa. Apakah batas tersebut dapat dicapai untuk setiap $h$ menjadi salah satu pertanyaan penelitian.

Catatan eksplorasi awal mencatat susunan titik yang mencapai batas tersebut untuk $h$ genap dari 4 sampai 20 dan $h$ ganjil dari 5 sampai 13. Titik batas diletakkan pada suatu lingkaran dengan selang sudut yang bergantian besar dan kecil, sedangkan titik dalam berada di dekat pusat. Untuk jumlah titik batas ganjil, terdapat satu selang sudut tambahan. Hasil awal tersebut perlu direproduksi dan belum merupakan bukti untuk setiap $h$.

### 4. Contoh Numerik

Misalkan terdapat empat titik batas yang membentuk persegi panjang, yaitu $A=(0,0)$, $B=(6,0)$, $C=(6,2)$, dan $D=(0,2)$. Titik $P=(2.9,0.9)$ berada di dalam persegi panjang.

Keliling persegi panjang adalah 16. Jika titik $P$ harus dikunjungi, terdapat empat pilihan sisi selubung tempat titik tersebut dapat disisipkan. Panjang rute untuk masing-masing pilihan adalah sebagai berikut.

| Sisi yang diganti | Rute | Panjang |
| --- | --- | ---: |
| $AB$ | $A\to P\to B\to C\to D\to A$ | 16.264 |
| $BC$ | $A\to B\to P\to C\to D\to A$ | 20.517 |
| $CD$ | $A\to B\to C\to P\to D\to A$ | 16.391 |
| $DA$ | $A\to B\to C\to D\to P\to A$ | 20.138 |

Dari seluruh $4!/2=12$ rute yang mungkin, delapan rute memiliki persilangan dan empat rute lainnya tercantum pada tabel. Rute terpendek diperoleh dengan menyisipkan $P$ pada sisi $AB$.

Namun, rute yang menyisipkan $P$ pada sisi $CD$ juga tidak dapat diperpendek lagi dengan satu langkah 2-opt. Terdapat lima kemungkinan langkah 2-opt dari rute tersebut. Panjang rute terpendek di antara kelima hasil perubahan itu sekitar 16.650, masih lebih panjang daripada 16.391. Dengan demikian, apabila proses 2-opt mencapai rute tersebut, proses perbaikan berhenti sebelum memperoleh rute terpendek.

Contoh ini penting karena menunjukkan bahwa dua rute yang tidak dapat diperpendek lagi belum tentu memiliki panjang yang sama. Susunan lima titik saja sudah cukup untuk menghasilkan dua optimum lokal.

## Ruang Lingkup

- Kajian utama memakai jarak Euclid. Pembuktian dan perhitungan dimulai dari kasus tanpa titik dalam atau dengan satu titik dalam. Kasus dua atau tiga titik dalam menjadi perluasan.
- Pemeriksaan seluruh rute dimulai pada $n\le 9$. Ukuran dapat ditingkatkan hingga $n=11$ jika waktu komputasi memungkinkan.
- Untuk memperoleh batas yang melibatkan $\lfloor h/2\rfloor$, biaya penyisipan pada dua sisi bertetangga diasumsikan berbeda. Kasus biaya yang sama dapat dikaji secara terpisah.
- Untuk jumlah lokasi yang lebih besar, percobaan dari banyak rute awal dapat memperkirakan peluang mencapai rute terpendek yang diketahui secara pasti. Jika nilai optimum belum dapat dipastikan, hasil dibandingkan dengan rute terbaik yang diketahui dan tidak disebut peluang mencapai optimum.
- Jarak jalan dan jarak tidak simetris merupakan perluasan. Penelitian tidak mewajibkan perancangan metaheuristik baru.

## Arah Metode

1. Gambar contoh lima titik di atas. Hitung panjang keempat rute tanpa persilangan dan periksa setiap langkah 2-opt. Gunakan hasil tersebut untuk memeriksa program.
2. Untuk sejumlah kecil titik, buat daftar semua rute yang berbeda. Periksa setiap rute untuk menentukan apakah ada satu langkah 2-opt yang membuatnya lebih pendek. Jika tidak ada, masukkan ke daftar rute terjebak. Catat pula banyaknya rute tanpa persilangan.
3. Bentuk beberapa susunan titik dengan jumlah titik keseluruhan tetap. Ubah banyaknya titik dalam atau letaknya, satu faktor pada satu waktu. Catat koordinat, banyaknya rute terjebak, dan panjang setiap rute terjebak.
4. Tetapkan aturan pemilihan langkah 2-opt, misalnya selalu memilih perubahan yang memberi pengurangan panjang terbesar. Ulangi dari beberapa rute awal yang dipilih secara acak. Hitung proporsi percobaan yang berakhir pada rute terpendek. Gunakan aturan yang sama ketika membandingkan susunan titik.
5. Rumuskan pola dari hasil komputasi. Pada kasus satu titik dalam, uji apakah batas banyaknya rute terjebak dapat dicapai dan cari alasan matematis di balik pola tersebut. Cari pula contoh yang tidak memenuhi dugaan.
6. Uji pola pada koordinat lokasi nyata yang tersedia. Jika tersedia matriks jarak jalan, bandingkan hasil dengan jarak Euclid untuk lokasi yang sama.

## Data dan Perangkat

- **Data sintetis:** Susunan titik yang dibuat secara sistematis agar pengaruh banyak dan letak titik dalam dapat dipisahkan.
- **Data nyata:** Koordinat lokasi publik seperti objek wisata, kantor layanan, atau lokasi dari penelitian rute terdahulu jika datanya dapat diakses. Jika matriks jarak jalan tidak tersedia, penelitian utama tetap dapat dilakukan dengan jarak Euclid.
- **Perangkat:** Python untuk membuat daftar rute dan memeriksa langkah 2-opt, SciPy untuk menentukan selubung cembung, serta Matplotlib untuk menggambar lokasi dan rute.
- **Keterulangan:** Simpan koordinat setiap susunan, bilangan awal pembangkit acak, aturan pemilihan langkah perbaikan, daftar rute terjebak, dan toleransi pembandingan panjang numerik.

## Potensi Temuan

- Selubung cembung dengan sedikit titik dalam mungkin menghasilkan relatif sedikit rute terjebak, meskipun terdapat banyak pilihan rute tanpa persilangan.
- Letak titik dalam di dekat pusat dan panjang sisi selubung yang bergantian mungkin menghasilkan banyak optimum lokal.
- Menambah titik dalam belum tentu selalu menambah banyaknya rute terjebak atau menurunkan peluang mencapai rute terpendek. Susunan yang tidak memenuhi dugaan dapat digunakan untuk mengenali faktor geometris lain.
- Pada jarak jalan, rute terjebak mungkin memiliki ruas antarlokasi yang tampak bersilangan jika digambar sebagai garis lurus pada peta. Sifat geometris 2-opt tidak otomatis berlaku pada matriks jarak tersebut.

Pernyataan tersebut merupakan arah pembuktian dan pengujian, bukan hasil penelitian yang sudah diperoleh.

## Ide Terkait

- [S1-0010: Kualitas solusi greedy pada knapsack](S1-0010-kualitas-greedy-knapsack.md): sama-sama mencari ciri data yang menentukan keberhasilan metode pencarian sederhana.
- [S1-0004: Stabilitas lintasan terpendek](S1-0004-stabilitas-lintasan-bobot.md): mempelajari pengaruh perubahan bobot terhadap solusi.
- [S1-0003: Urutan titik pada pewarnaan greedy](S1-0003-urutan-greedy-pewarnaan-graf.md): mempelajari pengaruh urutan terhadap hasil suatu metode.

## Pertanyaan Terbuka

Perlu ditetapkan aturan pemilihan langkah 2-opt, perlakuan terhadap dua rute dengan panjang sama, dan skala enumerasi yang sesuai dengan perangkat. Pembuktian bahwa batas pada kasus satu titik dalam dapat dicapai secara umum masih terbuka. Data jarak jalan digunakan jika tersedia dan tidak menjadi syarat penelitian utama.

## Referensi

- Deineko, V. G., Hoffmann, M., Okamoto, Y., Woeginger, G. J. (2006). [The traveling salesman problem with few inner points](https://research.tue.nl/en/publications/the-traveling-salesman-problem-with-few-inner-points-2/). Operations Research Letters 34(1).
- Deineko, V. G., van Dal, R., Rote, G. (1994). [The convex-hull-and-line traveling salesman problem: A solvable case](https://page.mi.fu-berlin.de/rote/Papers/pdf/The+convex-hull-and-line+traveling+salesman+problem:+A+solvable+case.pdf). Information Processing Letters 51.
- Englert, M., Röglin, H., Vöcking, B. (2014). [Worst case and probabilistic analysis of the 2-Opt algorithm for the TSP](https://doi.org/10.1007/s00453-013-9801-4). Algorithmica 68(1).
- García, A., Noy, M., Tejel, J. (2000). [Lower bounds on the number of crossing-free subgraphs of $K_N$](https://web.mat.upc.edu/marc.noy/uploads/2013/05/Crossing-free-Kn.pdf). Computational Geometry 16.
- Ochoa, G., Veerapen, N. (2018). [Mapping the global structure of TSP fitness landscapes](https://doi.org/10.1007/s10732-017-9334-0). Journal of Heuristics 24(3).

## Riwayat Revisi

- 2026-12-23: Usulan topik dicatat dari keterkaitan beberapa skripsi rute terdahulu yang melaporkan pengaruh parameter metaheuristik yang lemah pada masalah berukuran kecil.

- 2026-12-23: Uraian disusun kembali dari masalah rute, cara kerja 2-opt, selubung cembung, hingga kasus satu titik dalam. Contoh numerik diperiksa ulang dan syarat batas atas serta pengukuran keberhasilan dipertegas.
