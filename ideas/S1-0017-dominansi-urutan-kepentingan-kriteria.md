# Dominansi Alternatif ketika Hanya Urutan Kepentingan Kriteria yang Diketahui

| Metadata | Nilai |
| --- | --- |
| ID | S1-0017 |
| Bidang utama | optimasi |
| Bidang terkait | kombinatorika, graf |
| Tingkat kesulitan | menengah |
| Status | draft |
| Data | terbuka |
| Dibuat | 2026-12-24 |
| Diperbarui | 2026-12-24 |

## Sekilas

- **Masalah:** Para pengambil keputusan sering sepakat tentang kriteria mana yang lebih penting, tetapi tidak sepakat tentang besar bobotnya, sehingga belum jelas perbandingan alternatif mana yang tetap berlaku apa pun bobot yang dipilih.
- **Penerapan:** Penentuan daerah prioritas bantuan, seleksi beasiswa, prioritas penagihan pajak, pemilihan pemasok, dan prioritas intervensi kesehatan.
- **Ruang eksplorasi:** Urutan kepentingan yang hanya diketahui sebagian, batas selisih antarbobot, kriteria yang saling berkorelasi, skor fuzzy, dan pertumbuhan banyaknya alternatif.

## Masalah Penelitian

Misalkan pemerintah provinsi hendak menentukan daerah yang paling membutuhkan bantuan. Setiap daerah dinilai pada beberapa indikator, misalnya pengeluaran per kapita, angka harapan hidup, dan angka melek huruf. Panitia sepakat bahwa indikator pertama paling penting, indikator kedua berikutnya, dan indikator ketiga paling kurang penting. Panitia tidak sepakat tentang besar bobot setiap indikator.

Terdapat dua cara yang sering dipakai pada keadaan ini. Cara pertama hanya menyatakan daerah $A$ lebih membutuhkan daripada daerah $B$ bila $A$ tidak lebih baik pada satu indikator pun. Cara ini tidak memakai bobot sama sekali, tetapi banyak pasangan daerah menjadi tidak dapat dibandingkan. Cara kedua memilih satu rumus bobot yang sesuai dengan urutan kepentingan, misalnya bobot Rank Order Centroid (ROC). Cara ini selalu menghasilkan satu peringkat, tetapi bobot ROC hanyalah satu dari tak hingga banyaknya bobot yang sesuai dengan urutan tersebut.

Pada contoh tiga daerah di bagian Bekal Teori, daerah $P$ dan $Q$ tidak dapat dibandingkan dengan cara pertama, sebab $Q$ lebih tinggi pada indikator kedua. Namun, $P$ memperoleh skor lebih tinggi daripada $Q$ untuk setiap bobot yang sesuai dengan urutan kepentingan. Sebaliknya, daerah teratas berganti antara $P$ dan $R$. Dengan bobot ROC, daerah $P$ berada di urutan pertama. Dengan bobot sama besar, daerah $R$ yang berada di urutan pertama.

Masalahnya adalah menentukan perbandingan mana yang tetap berlaku untuk semua bobot yang sesuai dengan urutan kepentingan kriteria, seberapa banyak pasangan alternatif yang dapat diputuskan dengan cara itu, dan peringkat apa saja yang masih mungkin ditempati setiap alternatif.

## Mengapa Masalah Ini Penting?

Keputusan publik memerlukan alasan yang dapat dipertanggungjawabkan. Pernyataan "daerah $P$ lebih membutuhkan daripada daerah $Q$ untuk setiap bobot yang sesuai dengan urutan kepentingan yang disepakati" jauh lebih kuat daripada "daerah $P$ lebih tinggi menurut bobot ROC". Pernyataan pertama tidak dapat dibantah dengan memilih bobot lain. Pasangan yang tidak dapat diputuskan dengan cara ini justru menunjukkan bagian keputusan yang memang memerlukan musyawarah tentang besar bobot.

Dari sisi matematika, relasi ini membentuk urutan parsial yang terletak di antara dominasi tanpa bobot dan peringkat dengan satu bobot tetap. Relasi tersebut mempunyai syarat aljabar yang sederhana, diagram Hasse yang dapat digambar, dan peluang keterbandingan yang dapat dihitung secara tepat dalam model acak tertentu. Hal ini memberi ruang bagi pembuktian, perhitungan, dan pengujian pada data.

Dua penelitian dalam riwayat bimbingan memakai data kemiskinan kabupaten dan kota di Jawa Timur dengan kedua cara di atas. Penelitian pertama menyusun urutan parsial dengan diagram Hasse tanpa bobot. Penelitian kedua memakai bobot ROC dan membandingkan 24 urutan kriteria. Usulan topik ini mengisi celah di antara keduanya.

## Contoh Penerapan

Setiap alternatif dinyatakan sebagai vektor nilai pada beberapa kriteria yang sudah dinormalisasi. Urutan kepentingan kriteria diketahui, sedangkan besar bobotnya tidak diketahui.

- **Penentuan daerah prioritas bantuan:** Kabupaten dan kota dinilai dengan indikator kemiskinan. Pasangan daerah yang perbandingannya tetap untuk semua bobot dapat langsung diputuskan, sedangkan pasangan lain dibawa ke pembahasan bobot.
- **Seleksi beasiswa:** Pelamar dinilai pada prestasi akademik, kondisi ekonomi, dan prestasi nonakademik dengan urutan kepentingan yang ditetapkan pedoman. Rentang peringkat setiap pelamar menunjukkan siapa yang pasti lolos, pasti tidak lolos, atau bergantung pada besar bobot.
- **Prioritas penagihan pajak:** Objek pajak dinilai menurut besar tunggakan, lama tunggakan, dan riwayat pembayaran. Objek yang tidak pernah berada di bawah objek lain mana pun dapat didahulukan tanpa perdebatan bobot.
- **Pemilihan pemasok:** Pemasok dibandingkan pada harga, mutu, dan ketepatan waktu pengiriman. Pemasok yang selalu kalah dari pemasok lain untuk semua bobot yang sesuai urutan dapat dikeluarkan lebih awal dari daftar pendek.
- **Prioritas intervensi kesehatan:** Puskesmas dinilai dengan indikator gizi dan pelayanan ibu dan anak. Diagram Hasse dari relasi dominansi memperlihatkan kelompok puskesmas yang pasti didahulukan dan kelompok yang urutannya bergantung pada kebijakan.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Uraian dan bukti lengkap syarat jumlah parsial untuk dominansi menurut urutan kepentingan, beserta sifat relasinya: urutan parsial, memuat dominasi tanpa bobot, dan dipertahankan oleh peringkat ROC.
- Perluasan syarat tersebut ke urutan kepentingan yang hanya diketahui sebagian, yaitu ketika sebagian pasangan kriteria tidak dibandingkan.
- Rumus peluang dua alternatif acak dapat dibandingkan sebagai fungsi banyaknya kriteria, serta pola penyimpangannya ketika skala kriteria berbeda atau kriteria saling berkorelasi.
- Rentang peringkat terbaik dan terburuk setiap alternatif, batas rentang itu dari diagram Hasse, dan katalog contoh penyangkal ketika batas tersebut tidak tercapai.
- Penerapan pada data kemiskinan kabupaten dan kota di Jawa Timur yang membandingkan tiga cara: dominasi tanpa bobot, dominansi menurut urutan kepentingan, dan bobot ROC.

Syarat jumlah parsial dan teorema Sparre Andersen sudah dikenal dan dipakai sebagai bekal. Kontribusi yang dicari adalah struktur relasi yang dihasilkan, peluang keterbandingannya, rentang peringkat, dan perilakunya pada data nyata.

## Usulan Rumusan Masalah

Setiap pertanyaan berikut cukup untuk satu skripsi dan dapat dipersempit lagi dalam diskusi bimbingan.

1. Bagaimana membuktikan bahwa alternatif $A$ memperoleh skor tidak lebih kecil daripada $B$ untuk setiap bobot yang sesuai dengan urutan kepentingan jika dan hanya jika semua jumlah parsial selisihnya tak negatif, dan sifat apa saja yang dimiliki relasi tersebut?
2. Jika nilai setiap alternatif pada setiap kriteria saling bebas dan berdistribusi sama, berapa peluang dua alternatif dapat dibandingkan, dan bagaimana peluang itu berubah ketika kriteria saling berkorelasi atau mempunyai sebaran yang berbeda?
3. Bagaimana pilihan normalisasi data, misalnya normalisasi min-maks, pembagian dengan nilai maksimum, atau skor baku, mengubah relasi dominansi dan banyaknya pasangan yang dapat dibandingkan?
4. Untuk setiap alternatif, berapa peringkat terbaik dan terburuk yang mungkin dicapai atas semua bobot yang sesuai dengan urutan kepentingan, dan kapan rentang itu sama dengan batas yang diperoleh dari banyaknya alternatif yang mendominasi dan didominasi?
5. Pada data indikator kemiskinan kabupaten dan kota di Jawa Timur dari BPS, berapa banyak pasangan daerah yang dapat diputuskan oleh tiap cara, dan apakah daerah yang paling sering menjadi prioritas pada penelitian terdahulu tetap berada di urutan teratas untuk semua bobot yang sesuai urutan?
6. Apakah syarat yang sama berlaku untuk metode Weighted Product setelah nilai kriteria diubah ke logaritma, dan bagaimana relasi tersebut berubah bila nilai kriteria berupa bilangan fuzzy segitiga?
7. Jika urutan kepentingan hanya diketahui sebagian, misalnya kriteria pertama lebih penting daripada kedua kriteria lain tetapi kedua kriteria itu tidak dibandingkan, bagaimana syarat dominansinya dan berapa banyak pasangan tambahan yang tidak dapat diputuskan?

## Arah Eksplorasi

Cabang berikut menjadi perluasan setelah pertanyaan pilihan terjawab; satu atau dua cabang sudah memadai.

- **Urutan kepentingan sebagian:** Bagaimana banyaknya pasangan yang dapat dibandingkan berubah ketika urutan kepentingan kriteria hanya diketahui sebagian? Yang divariasikan: urutan parsial pada himpunan kriteria, dari urutan total sampai tanpa urutan.
- **Batas selisih bobot:** Bagaimana dominansi berubah bila disepakati pula bahwa bobot kriteria yang lebih penting paling sedikit $r$ kali bobot kriteria berikutnya? Yang divariasikan: rasio $r \ge 1$.
- **Kriteria berkorelasi:** Seberapa besar korelasi antarkriteria menaikkan peluang keterbandingan dibandingkan rumus untuk kriteria saling bebas? Yang divariasikan: koefisien korelasi dan banyaknya kriteria.
- **Skor fuzzy:** Apakah dominansi yang diperoleh dari skor tegas tetap berlaku ketika setiap nilai diganti bilangan fuzzy dan didefuzzifikasi dengan berbagai cara? Kaitkan dengan [S1-0007](S1-0007-defuzzifikasi-fuzzy-electre.md). Yang divariasikan: lebar bilangan fuzzy dan metode defuzzifikasi.
- **Banyak alternatif:** Bagaimana tinggi dan lebar urutan parsial tumbuh ketika banyaknya alternatif bertambah? Yang divariasikan: banyaknya alternatif $m$ dan banyaknya kriteria $n$.

## Objek Penelitian

- **Objek matematika:** Himpunan $m$ alternatif yang masing-masing berupa vektor $x \in \mathbb{R}^n$, himpunan bobot terurut $W_n$, dan relasi dominansi yang ditentukan oleh $W_n$. Relasi ini membentuk urutan parsial yang digambarkan sebagai diagram Hasse, yaitu graf berarah tanpa siklus.
- **Input/kondisi:** Matriks keputusan yang sudah dinormalisasi sehingga nilai lebih besar berarti lebih diprioritaskan, serta urutan kepentingan kriteria.
- **Fokus analisis:** Syarat dominansi, sifat urutan parsial, peluang keterbandingan, dan rentang peringkat setiap alternatif.
- **Keluaran:** Diagram Hasse, banyaknya pasangan yang dapat dibandingkan, peringkat terbaik dan terburuk setiap alternatif, serta himpunan alternatif yang mungkin menempati urutan pertama.

## Bekal Teori

### 1. Skor Berbobot dan Bobot Terurut

Misalkan terdapat $n$ kriteria yang sudah diurutkan dari yang paling penting. Nilai alternatif $A$ pada kriteria ke-$k$ dinotasikan dengan $a_k$. Metode Simple Additive Weighting (SAW) memberi skor

$$
s(A)=w_1a_1+w_2a_2+\cdots+w_na_n,
$$

dengan $w_k$ bobot kriteria ke-$k$. Bobot yang sesuai dengan urutan kepentingan adalah anggota himpunan

$$
W_n=\{w : w_1 \ge w_2 \ge \cdots \ge w_n \ge 0,\ w_1+w_2+\cdots+w_n=1\}.
$$

Bobot ROC adalah $w_k=\frac{1}{n}\sum_{j=k}^{n}\frac{1}{j}$. Untuk $n=3$, bobot ROC adalah $(11/18,\,5/18,\,2/18)$. Bobot ROC merupakan salah satu anggota $W_n$, demikian pula bobot sama besar $(1/n,\dots,1/n)$.

### 2. Dominansi menurut Urutan Kepentingan

Alternatif $A$ dikatakan mendominasi $B$ menurut urutan kepentingan bila $s(A) \ge s(B)$ untuk setiap $w \in W_n$ dan $A \ne B$. Misalkan $d_k=a_k-b_k$ dan $S_k=d_1+d_2+\cdots+d_k$ adalah jumlah parsial selisihnya. Dengan $w_{n+1}=0$, penjumlahan Abel memberikan

$$
s(A)-s(B)=\sum_{k=1}^{n} w_kd_k=\sum_{k=1}^{n}(w_k-w_{k+1})S_k.
$$

Setiap koefisien $w_k-w_{k+1}$ tak negatif. Oleh karena itu, bila semua $S_k \ge 0$, selisih skor tidak pernah negatif. Sebaliknya, bobot $(1/k,\dots,1/k,0,\dots,0)$ dengan $k$ komponen pertama bernilai $1/k$ termasuk dalam $W_n$ dan memberi selisih skor $S_k/k$. Dengan demikian, $A$ mendominasi $B$ jika dan hanya jika

$$
S_k \ge 0 \quad \text{untuk setiap } k=1,2,\dots,n.
$$

Syarat ini sudah dikenal dalam kajian keputusan dengan informasi bobot parsial. Dominasi tanpa bobot (setiap $d_k \ge 0$) merupakan kasus khusus, sehingga setiap pasangan yang sebanding tanpa bobot juga sebanding menurut urutan kepentingan. Karena bobot ROC termasuk dalam $W_n$, peringkat ROC tidak pernah melanggar relasi dominansi ini.

Untuk metode Weighted Product, skor $\prod_k a_k^{w_k}$ dibandingkan melalui logaritmanya. Syarat yang sama berlaku pada selisih $\ln a_k-\ln b_k$.

### 3. Contoh Numerik

Misalkan tiga daerah dinilai pada tiga kriteria yang sudah dinormalisasi. Kriteria pertama paling penting. Nilai lebih besar berarti lebih membutuhkan bantuan.

| Daerah | Kriteria 1 | Kriteria 2 | Kriteria 3 |
| --- | ---: | ---: | ---: |
| $P$ | 0.8 | 0.3 | 0.4 |
| $Q$ | 0.6 | 0.4 | 0.3 |
| $R$ | 0.5 | 0.7 | 0.9 |

Bandingkan $P$ dengan $Q$. Selisihnya $(0.2,\,-0.1,\,0.1)$. Tanpa bobot, kedua daerah tidak sebanding karena $Q$ lebih tinggi pada kriteria kedua. Jumlah parsialnya adalah $0.2$, $0.1$, dan $0.2$. Ketiganya positif, sehingga $P$ mendominasi $Q$ untuk setiap bobot yang sesuai urutan.

Bandingkan $P$ dengan $R$. Jumlah parsial selisihnya adalah $0.3$, $-0.1$, dan $-0.6$. Tandanya berganti, sehingga keduanya tidak sebanding. Hal yang sama terjadi pada $Q$ dan $R$.

Tabel berikut memuat skor pada tiga bobot titik sudut $W_3$ dan pada bobot ROC.

| Bobot | $s(P)$ | $s(Q)$ | $s(R)$ | Urutan pertama |
| --- | ---: | ---: | ---: | --- |
| $(1,\,0,\,0)$ | 0.800 | 0.600 | 0.500 | $P$ |
| $(1/2,\,1/2,\,0)$ | 0.550 | 0.500 | 0.600 | $R$ |
| $(1/3,\,1/3,\,1/3)$ | 0.500 | 0.433 | 0.700 | $R$ |
| ROC $(11/18,\,5/18,\,2/18)$ | 0.617 | 0.511 | 0.600 | $P$ |

Daerah $Q$ tidak pernah berada di atas $P$. Akibatnya, $Q$ tidak mungkin menempati urutan pertama. Sebaliknya, urutan pertama berganti antara $P$ dan $R$ bergantung pada besar bobot. Bobot ROC memilih $P$ dengan selisih skor hanya $0.017$. Keputusan antara $P$ dan $R$ memerlukan kesepakatan tentang besar bobot, sedangkan keputusan antara $P$ dan $Q$ tidak.

### 4. Tidak Didominasi Belum Berarti Dapat Menjadi Urutan Pertama

Misalkan hanya ada dua kriteria, sehingga setiap bobot berbentuk $(t,\,1-t)$ dengan $1/2 \le t \le 1$. Tinjau $I=(0.5,\,0.5)$, $J_1=(0.9,\,0)$, dan $J_2=(0.45,\,0.6)$. Jumlah parsial $J_1-I$ adalah $0.4$ dan $-0.1$, sedangkan jumlah parsial $J_2-I$ adalah $-0.05$ dan $0.05$. Tidak ada alternatif yang mendominasi $I$. Namun, $J_1$ lebih tinggi daripada $I$ bila $t>5/9$, dan $J_2$ lebih tinggi daripada $I$ bila $t<2/3$. Kedua selang itu menutupi seluruh $[1/2,\,1]$. Dengan demikian, $I$ tidak pernah berada di urutan pertama, meskipun tidak didominasi alternatif mana pun. Contoh ini menunjukkan bahwa diagram Hasse hanya memberi batas bagi rentang peringkat.

### 5. Peluang Dua Alternatif Dapat Dibandingkan

Misalkan nilai setiap alternatif pada setiap kriteria saling bebas dan berdistribusi kontinu yang sama. Selisih $d_1,\dots,d_n$ kemudian saling bebas, berdistribusi sama, dan simetris terhadap nol. Teorema Sparre Andersen menyatakan bahwa peluang semua jumlah parsial positif adalah

$$
\Pr(S_1>0,\dots,S_n>0)=\binom{2n}{n}2^{-2n},
$$

apa pun distribusi kontinu simetris yang mendasarinya. Akibatnya, peluang dua alternatif acak dapat dibandingkan adalah $2\binom{2n}{n}2^{-2n}$, yang mendekati $2/\sqrt{\pi n}$ untuk $n$ besar. Tanpa bobot, peluangnya hanya $2^{1-n}$. Untuk $n=4$, nilainya $0.547$ dibandingkan $0.125$. Untuk $n=8$, nilainya $0.393$ dibandingkan $0.008$.

Simulasi awal dengan nilai seragam pada $[0,1]$ dan $400\,000$ pasangan untuk $n=1,\dots,8$ cocok dengan rumus ini sampai tiga angka desimal. Rumus ini tidak berlaku lagi bila asumsinya dilanggar. Untuk $n=4$ dengan korelasi antarkriteria $0.5$, simulasi memberi peluang sekitar $0.73$. Untuk $n=2$, bila kriteria kedua mempunyai skala sepuluh kali kriteria pertama, peluangnya turun menjadi sekitar $0.53$ dari nilai rumus $0.75$. Hasil ini menunjukkan bahwa pilihan normalisasi data ikut menentukan relasi dominansi, berbeda dengan dominasi tanpa bobot yang tidak berubah oleh penskalaan kriteria.

## Ruang Lingkup

- Kajian utama memakai skor aditif SAW dengan urutan kepentingan kriteria yang total dan diketahui. Weighted Product, urutan kepentingan sebagian, dan skor fuzzy menjadi perluasan.
- Data dinormalisasi lebih dahulu sehingga nilai lebih besar berarti lebih diprioritaskan. Pengaruh cara normalisasi dikaji sebagai pertanyaan tersendiri, bukan diabaikan.
- Model peluang memakai asumsi kriteria saling bebas dan berdistribusi sama. Penyimpangan dari asumsi ini diselidiki melalui simulasi dan, bila memungkinkan, rumus untuk $n=2$.
- Perhitungan rentang peringkat dimulai pada $m \le 40$ alternatif dan $n \le 6$ kriteria agar pemrograman linear dan pemeriksaan dapat dijalankan dengan perangkat biasa.
- Penelitian tidak menentukan bobot yang benar dan tidak menggantikan musyawarah pengambil keputusan.

## Arah Metode

1. Hitung contoh tiga daerah secara manual. Periksa jumlah parsial setiap pasangan dan skor pada titik sudut $W_3$.
2. Tuliskan bukti syarat jumlah parsial dengan penjumlahan Abel. Buktikan bahwa relasinya refleksif, antisimetris, dan transitif, memuat dominasi tanpa bobot, dan dipertahankan oleh bobot ROC.
3. Buat program yang membentuk relasi dominansi dan diagram Hasse untuk matriks keputusan yang diberikan. Periksa program dengan pemrograman linear: nilai minimum $\sum_k w_kd_k$ atas $W_n$ harus sama dengan $\min_k S_k/k$.
4. Untuk model acak, bandingkan proporsi pasangan sebanding hasil simulasi dengan rumus $2\binom{2n}{n}2^{-2n}$. Variasikan korelasi, skala, dan bentuk sebaran satu faktor pada satu waktu. Catat bilangan awal pembangkit acak.
5. Untuk rentang peringkat, hitung peringkat terbaik dan terburuk dengan pemrograman bilangan bulat campuran atau dengan pembagian $W_n$ menjadi daerah yang urutan skornya tetap. Bandingkan dengan batas dari banyaknya pendominasi dan yang didominasi, lalu kumpulkan contoh penyangkal.
6. Terapkan pada data kabupaten dan kota di Jawa Timur. Bandingkan diagram Hasse tanpa bobot, diagram Hasse menurut urutan kepentingan, dan peringkat ROC. Laporkan daerah yang urutannya pasti dan daerah yang bergantung pada bobot.

## Data dan Perangkat

- **Jenis dan sumber data:** Indikator kabupaten dan kota yang dipublikasikan BPS, misalnya pengeluaran per kapita, angka harapan hidup, rata-rata lama sekolah, dan persentase penduduk miskin. Data sintetis dipakai untuk model peluang dan pencarian contoh penyangkal.
- **Rencana pembentukan/pengumpulan:** Unduh tabel resmi untuk satu tahun, tetapkan arah setiap indikator, lalu normalisasi dengan beberapa cara yang dibandingkan.
- **Perangkat:** Python dengan NumPy, SciPy (pemrograman linear), NetworkX untuk diagram Hasse, dan Matplotlib untuk visualisasi.
- **Kendala akses/etika:** Data BPS bersifat publik dan agregat per wilayah. Hasil peringkat bukan rekomendasi resmi alokasi bantuan.

## Potensi Temuan

- Sebagian besar pasangan daerah yang tidak sebanding tanpa bobot mungkin menjadi sebanding menurut urutan kepentingan. Pasangan yang tersisa menunjukkan bagian keputusan yang benar-benar bergantung pada besar bobot.
- Daerah yang menjadi prioritas pada peringkat ROC mungkin tidak selalu berada di urutan pertama untuk semua bobot. Hasil seperti ini tetap bernilai karena memperlihatkan seberapa kuat kesimpulan penelitian terdahulu.
- Korelasi antarindikator kemiskinan diduga menaikkan peluang keterbandingan di atas nilai rumus. Bila ternyata tidak, sebaran indikator atau cara normalisasi perlu diperiksa sebagai penyebab.
- Batas rentang peringkat dari diagram Hasse mungkin tercapai pada sebagian besar alternatif, dengan sedikit pengecualian seperti contoh pada Bekal Teori.

Semua potensi di atas adalah hipotesis/kemungkinan, bukan temuan yang telah diverifikasi.

## Ide Terkait

- [S1-0007: Sensitivitas perangkingan Fuzzy ELECTRE terhadap metode defuzzifikasi](S1-0007-defuzzifikasi-fuzzy-electre.md): sama-sama mencari bagian peringkat yang tetap ketika pilihan teknis dalam metode keputusan diubah.

## Pertanyaan Terbuka

Perlu ditetapkan indikator dan arah setiap indikator pada data Jawa Timur, cara normalisasi utama, serta perlakuan terhadap nilai yang sama. Rumus peluang untuk kriteria dengan skala berbeda atau saling berkorelasi masih terbuka. Bukti perluasan ke urutan kepentingan sebagian perlu disusun; pemeriksaan numerik awal pada 2000 kasus acak tidak menemukan contoh penyangkal bagi dugaan bahwa titik sudut himpunan bobotnya adalah bobot rata pada himpunan atas kriteria.

## Referensi

- Kirkwood, C. W., Sarin, R. K. (1985). [Ranking with partial information: A method and an application](https://doi.org/10.1287/opre.33.1.38). Operations Research 33(1).
- Barron, F. H., Barrett, B. E. (1996). [Decision quality using ranked attribute weights](https://doi.org/10.1287/mnsc.42.11.1515). Management Science 42(11).
- Sparre Andersen, E. (1953). [On the fluctuations of sums of random variables](https://doi.org/10.7146/math.scand.a-10385). Mathematica Scandinavica 1.
- Majumdar, S. N. (2010). [Universal first-passage properties of discrete-time random walks and Lévy flights on a line: Statistics of the global maximum and records](https://arxiv.org/abs/0912.2586). arXiv:0912.2586.
- Lahdelma, R., Hokkanen, J., Salminen, P. (1998). [SMAA: Stochastic multiobjective acceptability analysis](https://ideas.repec.org/a/eee/ejores/v106y1998i1p137-143.html). European Journal of Operational Research 106(1).

## Riwayat Revisi

- 2026-12-24: Usulan topik dicatat dari keterkaitan dua penelitian terdahulu pada data kemiskinan Jawa Timur, yaitu urutan parsial dengan diagram Hasse dan pembobotan Rank Order Centroid, serta penelitian pemeringkatan dengan Fuzzy SAW dan Fuzzy Weighted Product.
