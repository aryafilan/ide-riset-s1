# Titik Terkunci yang Menggagalkan Pewarnaan Tiga Warna pada Graf Bipartit

| Metadata | Nilai |
| --- | --- |
| ID | S1-0019 |
| Bidang utama | graf |
| Bidang terkait | optimasi, kombinatorika |
| Tingkat kesulitan | menengah |
| Status | draft |
| Data | sintetis |
| Dibuat | 2026-12-26 |
| Diperbarui | 2026-12-26 |

## Sekilas

- **Masalah:** Jaringan yang bagian-bagiannya bersebelahan harus diberi tiga pilihan berbeda dapat menjadi mustahil diselesaikan karena beberapa pilihan sudah dikunci lebih dahulu, walaupun setiap dua bagian yang dikunci berjauhan, dan belum jelas kapan hal itu terjadi.
- **Penerapan:** Pemilihan kanal WiFi di gedung, pembagian versi soal pada kursi ruang ujian, rotasi tanaman pada petak lahan, penjadwalan ujian dengan slot yang sudah ditetapkan, dan penempatan frekuensi pemancar.
- **Ruang eksplorasi:** Graf berlubang seperti silinder dan torus, peluang gagal pada penguncian acak, banyak kunci minimum yang perlu dilepas, dan perbandingan cara pemeriksaan.

## Masalah Penelitian

Tinjau sebuah gedung dengan titik akses WiFi yang tersusun seperti petak papan catur. Pita 2.4 GHz hanya mempunyai tiga kanal yang tidak saling mengganggu, yaitu kanal 1, 6, dan 11. Dua titik akses yang bersebelahan harus memakai kanal berbeda. Tanpa syarat tambahan, susunan seperti ini mudah diberi kanal, bahkan cukup dengan dua kanal secara berselang-seling. Masalah muncul ketika sebagian titik akses milik penyewa lain sudah memakai kanal tertentu dan tidak dapat diubah. Titik akses seperti itu disebut titik terkunci. Pertanyaannya adalah apakah titik akses lain masih dapat diberi kanal tanpa bentrok.

Bila sebuah titik akses bebas bersebelahan dengan tiga titik terkunci yang kanalnya berbeda-beda, jelas tidak ada kanal yang tersisa untuknya. Karena itu, wajar menduga bahwa masalah hilang bila titik terkunci saling berjauhan. Dugaan itu keliru. Tinjau susunan 3 baris dan 8 kolom. Pada baris pertama, titik di kolom 1, 4, dan 7 dikunci berturut-turut pada kanal 1, 6, dan 11. Pada baris ketiga, titik di kolom 2, 5, dan 8 dikunci berturut-turut pada kanal 11, 6, dan 1. Setiap dua titik terkunci terpisah paling sedikit tiga langkah. Tidak ada titik bebas yang bersebelahan dengan lebih dari satu titik terkunci. Namun, pemeriksaan menyeluruh menunjukkan bahwa titik lain tidak dapat diberi kanal tanpa bentrok. Bila salah satu dari enam titik terkunci dilepas, penyelesaian kembali ada. Pada susunan 3 baris dan 7 kolom, setiap penguncian dengan jarak minimal tiga langkah selalu dapat diselesaikan.

Masalahnya adalah menjelaskan mengapa penguncian yang berjauhan masih dapat menggagalkan pewarnaan tiga warna, menentukan cara memeriksa kegagalan itu dengan cepat, dan menentukan pada susunan mana jarak tiga langkah sudah cukup aman.

## Mengapa Masalah Ini Penting?

Dalam praktik, perencanaan jarang dimulai dari keadaan kosong. Sebagian keputusan sudah ditetapkan oleh pihak lain, oleh aturan, atau oleh rencana sebelumnya. Bila penguncian yang tampak aman ternyata menggagalkan seluruh rencana, kegagalan itu baru diketahui setelah pencarian panjang. Aturan sederhana seperti "titik terkunci harus berjauhan" memberi rasa aman yang tidak selalu benar.

Dari sisi matematika, masalah melengkapi pewarnaan yang sebagian sudah ditetapkan dikenal sebagai perluasan prapewarnaan. Masalah ini sulit secara umum. Kratochvíl (1993) membuktikan bahwa memutuskan apakah prapewarnaan dengan tiga warna dapat dilengkapi tetap NP-lengkap walaupun grafnya bipartit dan planar. Albertson (1998) membuktikan bahwa jarak minimal empat langkah antartitik terkunci selalu cukup untuk graf yang dapat diwarnai dengan dua warna. Di antara dua hasil itu terdapat celah yang layak diteliti: pada keluarga graf mana jarak tiga langkah sudah cukup, dan mengapa pada keluarga lain tidak cukup.

Pada graf grid tersedia alat yang membuat masalah ini dapat ditangani. Setiap pewarnaan tiga warna pada grid dapat diangkat menjadi fungsi tinggi bernilai bilangan bulat. Dengan alat itu, pertanyaan perluasan berubah menjadi sistem pertidaksamaan selisih. Sistem seperti ini diselesaikan dengan algoritma lintasan terpendek seperti Bellman-Ford atau Floyd-Warshall. Beberapa penelitian dalam riwayat bimbingan memakai pewarnaan graf untuk jadwal ujian dan jadwal kuliah, pelabelan $L(2,1)$ untuk penempatan frekuensi, serta pembobotan ulang dengan potensial pada graf berbobot negatif. Ide ini menghubungkan ketiganya dalam satu pertanyaan.

## Contoh Penerapan

Setiap bagian yang memerlukan pilihan menjadi titik pada graf. Dua bagian yang tidak boleh memakai pilihan sama dihubungkan sisi. Tiga pilihan yang tersedia menjadi tiga warna, dan pilihan yang sudah ditetapkan menjadi titik terkunci.

- **Jaringan nirkabel:** Titik akses WiFi pada lantai gedung diberi salah satu dari tiga kanal yang tidak saling mengganggu. Titik akses milik penyewa lain sudah memakai kanal tetap. Kriteria perluasan menunjukkan apakah pemasangan titik akses baru masih dapat dilakukan tanpa gangguan, dan bila tidak, titik terkunci mana yang menjadi penyebabnya.
- **Penyelenggaraan ujian:** Kursi ruang ujian tersusun dalam baris dan kolom, dan kursi yang bersebelahan diberi versi soal berbeda dari tiga versi. Beberapa kursi sudah ditetapkan versinya, misalnya kursi peserta susulan atau peserta berkebutuhan khusus. Hasil penelitian menunjukkan penetapan mana yang masih aman.
- **Pertanian:** Petak lahan yang bersebelahan ditanami jenis tanaman berbeda dari tiga kelompok untuk menekan penyebaran hama. Sebagian petak sudah terikat kontrak dengan pembeli tertentu. Kriteria perluasan menunjukkan apakah petak lain masih dapat diatur.
- **Penjadwalan:** Ujian yang memiliki penguji sama tidak boleh berada pada slot yang sama, dan hanya tersedia tiga slot. Beberapa ujian sudah dikunci pada slot tertentu karena ketersediaan ruangan atau dosen luar. Pemeriksaan cepat mencegah pencarian panjang untuk jadwal yang sebenarnya mustahil.
- **Penempatan frekuensi:** Pemancar pada wilayah yang dibagi menjadi sel persegi diberi salah satu dari tiga frekuensi, sedangkan pemancar lama tidak dapat diubah. Ambang jarak aman membantu menentukan lokasi pemancar baru.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Bukti lengkap kriteria fungsi tinggi: kriteria itu menjamin perluasan pada setiap graf bipartit, dan menjadi syarat perlu dan cukup pada graf grid serta graf planar yang semua muka dalamnya berupa siklus panjang 4.
- Penerjemahan kriteria menjadi sistem pertidaksamaan selisih yang diputuskan dengan algoritma Bellman-Ford atau Floyd-Warshall, beserta kesesuaiannya dengan pencarian menyeluruh.
- Karakterisasi graf grid tempat jarak tiga langkah selalu aman, dengan konstruksi eksplisit penguncian yang gagal dan penjelasan kegagalannya melalui fungsi tinggi.
- Contoh penyangkal pada graf bipartit berlubang, misalnya siklus panjang 6, silinder, dan grid dengan petak yang dihilangkan, yang memperlihatkan kapan kriteria hanya cukup tetapi tidak perlu.
- Pengujian pada tata letak titik akses atau ruang ujian: peluang kegagalan bila sejumlah titik dikunci secara acak, untuk beberapa jarak aman.

Teorema Albertson tentang jarak empat langkah, kesulitan masalah perluasan secara umum, dan korespondensi pewarnaan tiga warna dengan fungsi tinggi pada grid sudah dikenal dan menjadi bekal. Kontribusi penelitian ini adalah bukti kriteria yang dapat diperiksa, algoritma pemeriksaannya, karakterisasi ambang jarak pada keluarga grid, dan contoh penyangkal di luar keluarga itu.

## Usulan Rumusan Masalah

Setiap pertanyaan berikut cukup untuk satu skripsi dan dapat dipersempit lagi dalam diskusi bimbingan.

1. Bagaimana membuktikan bahwa prapewarnaan tiga warna pada graf grid dapat dilengkapi jika dan hanya jika terdapat pengangkatan tinggi yang memenuhi syarat jarak, dan bagaimana menyusun pemeriksaannya sebagai deteksi siklus negatif dengan algoritma Bellman-Ford?
2. Untuk graf grid $P_m \square P_n$ dengan $2 \le m \le n$, pada pasangan $(m, n)$ mana setiap prapewarnaan tiga warna dengan jarak antartitik terkunci minimal 3 selalu dapat dilengkapi? Perhitungan awal mengarah pada dugaan: tepat untuk $m = 2$, untuk $m = 3$ dengan $n \le 7$, serta untuk $P_4 \square P_4$ dan $P_4 \square P_5$.
3. Berapa banyak titik terkunci paling sedikit yang dapat menggagalkan perluasan bila jarak antartitik terkunci minimal 3, dan apakah penguncian yang gagal selalu memuat pola dua barisan warna yang naik berlawanan arah seperti pada contoh di Masalah Penelitian?
4. Pada tata letak titik akses WiFi atau denah kursi ruang ujian, berapa peluang kegagalan bila $k$ titik dikunci secara acak dengan jarak aman 1, 2, dan 3, dan seberapa cepat kriteria tinggi dibandingkan pencarian runut-balik atau pemrograman bilangan bulat?
5. Pada graf bipartit yang memiliki lubang, misalnya siklus genap, silinder $C_{2k} \square P_n$, dan grid dengan beberapa petak dihilangkan, kapan kriteria tinggi gagal menjadi syarat perlu, dan bagaimana kriteria itu diperbaiki dengan memperhitungkan putaran tinggi di sekeliling lubang?
6. Bila penguncian gagal, berapa banyak titik terkunci paling sedikit yang harus dilepas agar perluasan kembali mungkin, dan dapatkah jawaban itu dibaca dari siklus negatif pada sistem pertidaksamaan selisih?

## Arah Eksplorasi

Cabang berikut menjadi perluasan setelah pertanyaan pilihan terjawab; satu atau dua cabang sudah memadai.

- **Graf berlubang:** Bagaimana putaran tinggi di sekeliling lubang mengubah syarat perluasan pada silinder dan torus? Yang divariasikan: keliling lubang dan letak titik terkunci.
- **Graf bipartit lain:** Apakah kriteria tinggi tetap tepat pada graf hiperkubus dan graf heksagonal? Yang divariasikan: kelas graf, terutama panjang siklus terpendek yang membentuk mukanya.
- **Penguncian acak:** Bagaimana peluang kegagalan tumbuh terhadap banyak titik terkunci dan ukuran grid? Yang divariasikan: kepadatan penguncian dan jarak aman.
- **Pelepasan kunci minimum:** Berapa titik terkunci yang perlu dilepas agar rencana kembali mungkin? Yang divariasikan: pola penguncian; kaitkan dengan penjadwalan ulang dan dengan sisi kritis pada [S1-0004](S1-0004-stabilitas-lintasan-bobot.md).
- **Urutan pengisian:** Apakah pewarnaan greedy yang dimulai dari titik terkunci menemukan perluasan bila perluasan itu ada? Yang divariasikan: urutan titik; kaitkan dengan [S1-0003](S1-0003-urutan-greedy-pewarnaan-graf.md).

## Objek Penelitian

- **Objek matematika:** Graf bipartit $G$, terutama graf grid $P_m \square P_n$, dengan himpunan titik terkunci $W$ dan prapewarnaan $f : W \to \{1, 2, 3\}$.
- **Input/kondisi:** Ukuran grid, letak dan warna titik terkunci, serta jarak aman $d$, yaitu jarak minimum antara dua titik terkunci.
- **Fokus analisis:** Syarat agar $f$ dapat dilengkapi menjadi pewarnaan sejati tiga warna, dan ambang $d$ yang menjamin perluasan pada keluarga graf tertentu.
- **Keluaran:** Kriteria perluasan beserta buktinya, algoritma pemeriksaan, tabel pasangan $(m, n)$ yang aman untuk $d = 3$, konstruksi penguncian yang gagal, dan contoh penyangkal pada graf berlubang.

## Bekal Teori

### Pewarnaan dan Prapewarnaan

Pewarnaan sejati graf $G$ dengan $t$ warna adalah fungsi $c : V(G) \to \{1, \dots, t\}$ sehingga dua titik yang bertetangga memperoleh warna berbeda. Graf bipartit adalah graf yang titiknya dapat dibagi menjadi dua kelas sehingga setiap sisi menghubungkan titik dari kelas berbeda. Graf bipartit dapat diwarnai dengan dua warna. Graf grid $P_m \square P_n$ adalah graf dengan titik $(i, j)$ untuk $1 \le i \le m$ dan $1 \le j \le n$. Dua titik bertetangga bila salah satu koordinatnya sama dan koordinat lainnya berselisih satu. Grid adalah graf bipartit dengan kelas titik ditentukan oleh paritas $i + j$.

Prapewarnaan adalah pewarnaan $f$ pada himpunan titik terkunci $W \subseteq V(G)$. Prapewarnaan dapat dilengkapi bila terdapat pewarnaan sejati $c$ pada seluruh $G$ yang sama dengan $f$ pada $W$. Jarak $\mathrm{dist}(u, v)$ adalah banyak sisi pada lintasan terpendek dari $u$ ke $v$.

### Teorema Albertson

Albertson (1998) membuktikan hasil berikut. Bila $G$ dapat diwarnai dengan $r$ warna dan setiap dua titik di $W$ berjarak minimal 4, setiap prapewarnaan $W$ dengan $r + 1$ warna dapat dilengkapi menjadi pewarnaan $r + 1$ warna. Untuk graf bipartit, $r = 2$, sehingga tiga warna dengan jarak aman 4 selalu cukup. Dengan dua warna saja, perluasan dapat gagal pada jarak berapa pun, karena dua titik terkunci yang paritas jaraknya tidak sesuai dengan warnanya sudah cukup menimbulkan kegagalan.

Jarak aman 2 tidak cukup pada grid. Titik di tengah grid $P_3 \square P_3$ mempunyai empat tetangga yang saling berjarak 2. Bila tiga di antaranya dikunci dengan tiga warna berbeda, titik tengah tidak dapat diwarnai. Jarak aman 3 menjamin bahwa setiap titik bebas bertetangga dengan paling banyak satu titik terkunci. Contoh di Masalah Penelitian menunjukkan bahwa syarat ini pun belum cukup.

### Fungsi Tinggi

Fungsi tinggi pada graf bipartit adalah fungsi $h : V(G) \to \mathbb{Z}$ sehingga $|h(u) - h(v)| = 1$ untuk setiap sisi $uv$. Bila $h$ adalah fungsi tinggi, aturan $c(v) = h(v) \bmod 3$ menghasilkan pewarnaan sejati tiga warna, karena selisih $\pm 1$ tidak pernah habis dibagi 3. Pada grid berlaku kebalikannya: setiap pewarnaan sejati tiga warna berasal dari suatu fungsi tinggi, dan fungsi tinggi itu tunggal setelah nilainya pada satu titik ditetapkan (Ray dan Spinka, 2020). Alasannya, setiap siklus panjang 4 yang diwarnai dengan benar mempunyai jumlah langkah tinggi nol.

### Kriteria Perluasan

Misalkan $f$ adalah prapewarnaan pada $W$. Pengangkatan tinggi adalah pemberian bilangan bulat $h(p)$ kepada setiap $p \in W$ dengan $h(p) \equiv f(p) \pmod 3$ dan paritas $h(p)$ sama dengan kelas titik $p$. Pengangkatan disebut sah bila

$$
|h(p) - h(q)| \le \mathrm{dist}(p, q) \quad \text{untuk semua } p, q \in W.
$$

Bila terdapat pengangkatan sah, rumus $h(v) = \min_{p \in W} \big(h(p) + \mathrm{dist}(p, v)\big)$ memberikan fungsi tinggi pada seluruh graf yang sama dengan pengangkatan di $W$. Akibatnya $f$ dapat dilengkapi. Arah ini berlaku pada setiap graf bipartit terhubung. Pada grid, arah sebaliknya juga berlaku karena setiap pewarnaan berasal dari fungsi tinggi.

Tulis $h(p) = r_p + 6 k_p$ dengan $r_p \in \{0, \dots, 5\}$ yang ditentukan oleh warna dan kelas titik $p$. Syarat sah menjadi sistem pertidaksamaan selisih

$$
k_p - k_q \le \left\lfloor \frac{\mathrm{dist}(p, q) - r_p + r_q}{6} \right\rfloor .
$$

Sistem ini mempunyai penyelesaian bulat jika dan hanya jika graf kendalanya tidak memuat siklus berbobot negatif. Pemeriksaan itu dilakukan dengan algoritma Bellman-Ford atau Floyd-Warshall.

### Contoh Numerik

Tinjau kembali contoh di Masalah Penelitian dan tulis kanal 1, 6, 11 sebagai warna 0, 1, 2. Titik terkunci pada baris pertama adalah $(1,1)$, $(1,4)$, dan $(1,7)$ dengan warna 0, 1, 2. Titik terkunci pada baris ketiga adalah $(3,2)$, $(3,5)$, dan $(3,8)$ dengan warna 2, 1, 0.

Titik $(1,1)$ dan $(1,4)$ berjarak 3. Selisih tingginya harus ganjil, sama dengan 1 modulo 3, dan berada di antara $-3$ dan 3. Satu-satunya pilihan adalah $+1$. Dengan alasan yang sama, tinggi pada baris pertama naik satu setiap tiga kolom. Pada baris ketiga, warna menurun sehingga tinggi turun satu setiap tiga kolom. Titik $(1,1)$ dan $(3,2)$ juga berjarak 3, sehingga selisih tingginya dipaksa $-1$. Akibatnya, selisih tinggi antara kedua baris bertambah 2 setiap tiga kolom. Pada pasangan terakhir, $(1,7)$ dan $(3,8)$, selisih tinggi yang dipaksa adalah $-5$. Jarak kedua titik itu hanya 3, sehingga pengangkatan sah tidak ada dan prapewarnaan tidak dapat dilengkapi. Pada grid dengan 7 kolom, barisan ini terlalu pendek untuk menimbulkan selisih sebesar itu.

### Hasil Pemeriksaan Awal

Kriteria perluasan dibandingkan dengan pencarian runut-balik pada 4000 prapewarnaan acak di grid berukuran sampai $6 \times 7$ dengan jarak aman 1 sampai 4. Keduanya selalu sepakat, dan 1335 di antaranya tidak dapat dilengkapi. Pada 126 graf bipartit acak, siklus panjang 6 dan 8, silinder $C_6 \square P_3$, serta grid $5 \times 5$ yang titik tengahnya dihilangkan, kriteria tidak pernah menyatakan dapat dilengkapi untuk prapewarnaan yang sebenarnya gagal. Sebaliknya, ditemukan prapewarnaan yang dapat dilengkapi walaupun kriteria tidak terpenuhi. Contoh terkecilnya adalah siklus panjang 6 dengan tiga titik berselang dikunci pada tiga warna berbeda. Di sini tinggi berputar sebesar 6 setelah satu keliling.

Pemeriksaan menyeluruh semua prapewarnaan dengan jarak aman 3 memberikan hasil berikut. Grid $P_2 \square P_n$ aman untuk $n \le 16$. Grid $P_3 \square P_n$ aman untuk $n \le 7$ dan gagal untuk $8 \le n \le 12$. Grid $P_4 \square P_4$ dan $P_4 \square P_5$ aman, sedangkan $P_4 \square P_6$ dan $P_5 \square P_5$ gagal. Karena grid kecil di dalam grid besar mempertahankan jarak, kegagalan pada grid kecil berlanjut ke setiap grid yang lebih besar. Pada tiga grid gagal terkecil, setiap penguncian yang gagal memuat paling sedikit enam titik terkunci. Dengan jarak aman 4, semua grid sampai $6 \times 6$ aman, sesuai dengan teorema Albertson.

## Ruang Lingkup

- Tiga warna dan graf bipartit, dengan graf grid $P_m \square P_n$ sebagai keluarga utama dan siklus genap, silinder, serta grid berlubang sebagai pembanding.
- Jarak aman $d \in \{2, 3, 4\}$, dengan $d = 3$ sebagai kasus inti.
- Data sintetis berupa grid dan tata letak titik akses atau kursi ujian rekaan; data denah nyata bersifat opsional.
- Pewarnaan dengan empat warna atau lebih, graf yang tidak bipartit, dan batasan interferensi antartitik yang tidak bertetangga tidak menjadi fokus.

## Arah Metode

1. Pelajari pewarnaan, prapewarnaan, dan teorema Albertson, lalu periksa contoh kecil dengan tangan, termasuk contoh grid $3 \times 8$ dan siklus panjang 6.
2. Buktikan kedua arah kriteria fungsi tinggi pada grid, dengan arah cukup berlaku untuk semua graf bipartit terhubung.
3. Susun sistem pertidaksamaan selisih dan pemeriksa siklus negatif dengan Bellman-Ford atau Floyd-Warshall, lalu cocokkan dengan pencarian runut-balik atau pemecah SAT pada banyak prapewarnaan acak.
4. Enumerasi semua himpunan titik terkunci maksimal dengan jarak aman 3 pada grid kecil untuk menyusun tabel pasangan $(m, n)$ yang aman. Buktikan kasus $P_2 \square P_n$ untuk semua $n$, dan buktikan bahwa kegagalan pada grid kecil berlanjut ke grid yang lebih besar.
5. Untuk data penerapan, kunci $k$ titik secara acak pada denah rekaan dan catat peluang kegagalan serta waktu pemeriksaan untuk setiap cara.

## Data dan Perangkat

- **Jenis dan sumber data:** Grid dan graf bipartit sintetis. Denah titik akses atau kursi ujian dapat disusun dari ukuran ruangan umum tanpa data pribadi.
- **Rencana pembentukan/pengumpulan:** Pembangkitan prapewarnaan acak dengan jarak aman tertentu dan enumerasi menyeluruh untuk grid kecil.
- **Perangkat:** Python dengan pustaka networkx, implementasi Bellman-Ford, serta pemecah SAT atau pemrograman bilangan bulat sebagai pembanding.
- **Kendala akses/etika:** Tidak ada, karena data bersifat sintetis.

## Potensi Temuan

- Ambang jarak aman 3 diduga berlaku tepat pada grid $P_2 \square P_n$, pada $P_3 \square P_n$ dengan $n \le 7$, serta pada $P_4 \square P_4$ dan $P_4 \square P_5$. Bila dugaan ini terbukti, aturan jarak sederhana dapat dinyatakan secara tepat untuk tata letak berbentuk persegi panjang.
- Kegagalan pada jarak aman 3 diduga selalu berasal dari dua barisan warna yang naik berlawanan arah, sehingga kegagalan dapat dikenali dari pola warna titik terkunci.
- Pada graf berlubang, kriteria tinggi mungkin terlalu ketat. Hasil ini menunjukkan bahwa lubang pada denah, misalnya tangga atau dinding, justru dapat membuat penguncian lebih longgar.
- Bila banyak titik terkunci minimum yang menggagalkan ternyata dapat lebih kecil dari enam pada grid besar, pola kegagalan lain perlu dicari dan dijelaskan.

Semua potensi di atas adalah hipotesis/kemungkinan, bukan temuan yang telah diverifikasi.

## Ide Terkait

- [S1-0003: Pengaruh Urutan Titik terhadap Jumlah Warna pada Pewarnaan Greedy](S1-0003-urutan-greedy-pewarnaan-graf.md): pewarnaan graf yang sama, tetapi tanpa titik terkunci dan dengan fokus pada urutan.
- [S1-0004: Stabilitas Lintasan Terpendek terhadap Perubahan Bobot Satu Sisi](S1-0004-stabilitas-lintasan-bobot.md): memakai algoritma lintasan terpendek yang juga memutuskan sistem pertidaksamaan selisih.

## Pertanyaan Terbuka

- Apakah fokus utama sebaiknya pada pembuktian kriteria atau pada karakterisasi ambang jarak pada grid.
- Apakah tata letak titik akses WiFi atau denah ruang ujian lebih tepat sebagai kasus penerapan.
- Apakah kasus $P_3 \square P_n$ dengan $n \le 7$ cukup diselesaikan dengan pemeriksaan komputer, atau perlu bukti dengan tangan.

## Referensi

- Albertson, M. O., Kostochka, A. V., dan West, D. B. (2005). [Precoloring extensions of Brooks' theorem](https://kostochk.web.illinois.edu/docs/2004/sidma04aw.pdf). SIAM Journal on Discrete Mathematics 18(3). Memuat pernyataan teorema Albertson (1998) tentang jarak 4 dan rujukan aslinya.
- Kratochvíl, J. (1993). [Precoloring extension with fixed color bound](https://geodesic.mathdoc.fr/item/AMUC_1993_62_2_a0/). Acta Mathematica Universitatis Comenianae 62(2).
- Ray, G. dan Spinka, Y. (2020). [Proper 3-colorings of $\mathbb{Z}^2$ are Bernoulli](https://arxiv.org/abs/2004.00028). arXiv:2004.00028.

## Riwayat Revisi

- 2026-12-26: Ide awal dicatat dari keterkaitan penelitian pewarnaan graf untuk jadwal ujian dan jadwal kuliah, pelabelan $L(2,1)$, serta pembobotan ulang dengan potensial dalam riwayat bimbingan. Kriteria fungsi tinggi, contoh grid $3 \times 8$, dan tabel ambang jarak diperiksa dengan komputasi.
