# Pangkat Fuzzy Kritis yang Menyatukan Semua Pusat Klaster pada Fuzzy C-Means

| Metadata | Nilai |
| --- | --- |
| ID | S1-0018 |
| Bidang utama | fuzzy |
| Bidang terkait | optimasi |
| Tingkat kesulitan | menengah |
| Status | draft |
| Data | terbuka |
| Dibuat | 2026-12-24 |
| Diperbarui | 2026-12-24 |

## Sekilas

- **Masalah:** Fuzzy C-Means dapat menghasilkan semua pusat klaster di satu tempat dan semua derajat keanggotaan sama besar, padahal data jelas terdiri atas beberapa kelompok, dan belum jelas kapan hal itu terjadi.
- **Penerapan:** Pemetaan wilayah rawan stunting, pengelompokan daerah menurut indikator kemiskinan, segmentasi pelanggan, pengelompokan gen menurut pola ekspresi, dan segmentasi citra.
- **Ruang eksplorasi:** Banyak klaster lebih dari dua, pengaruh standardisasi dan pengurangan dimensi, pencilan, varian Fuzzy Possibilistic C-Means, dan pengaruh banyaknya data.

## Masalah Penelitian

Fuzzy C-Means (FCM) adalah metode pengelompokan yang tidak memasukkan setiap objek ke satu klaster secara tegas. Setiap objek memperoleh derajat keanggotaan antara 0 dan 1 pada setiap klaster, dan jumlah derajatnya satu. Tingkat kekaburan pembagian diatur oleh satu bilangan yang disebut pangkat fuzzy. Semakin besar pangkat fuzzy, semakin rata derajat keanggotaan. Dalam praktik, pangkat fuzzy hampir selalu ditetapkan sama dengan 2 tanpa pemeriksaan.

Tinjau data sintetis berikut. Sebanyak 400 objek diukur pada 10 indikator. Objek terbagi atas dua kelompok yang pusatnya berjarak tiga kali simpangan baku pada indikator pertama. Kedua kelompok ini tampak sebagai dua puncak pada histogram indikator pertama. Namun, FCM dengan dua klaster dan pangkat fuzzy 2 menghasilkan dua pusat klaster yang sama persis, yaitu rata-rata seluruh data. Setiap objek memperoleh derajat keanggotaan 0.5 pada kedua klaster. Hasil yang sama muncul walaupun pusat awal diletakkan tepat di pusat kedua kelompok. Dengan pangkat fuzzy 1.5, kedua pusat kembali terpisah dan mendekati pusat kedua kelompok.

Masalahnya adalah menentukan batas pangkat fuzzy, yang disebut pangkat fuzzy kritis, yang memisahkan hasil bermakna dari hasil yang menyatukan semua pusat klaster, serta memahami bagaimana batas itu bergantung pada banyaknya indikator, jarak antarkelompok, dan bentuk sebaran data.

## Mengapa Masalah Ini Penting?

Hasil yang menyatukan semua pusat tidak menampilkan pesan galat. Program tetap mengeluarkan tabel keanggotaan dan label klaster. Bila label ditetapkan dengan aturan keanggotaan terbesar atau ambang 0.5, keluarannya dapat berupa klaster kosong atau pembagian yang hanya ditentukan oleh galat pembulatan. Pengguna yang tidak memeriksa jarak antarpusat dapat menafsirkan hasil ini sebagai pengelompokan yang sah.

Dari sisi matematika, rata-rata seluruh data selalu menjadi titik tetap langkah perbaikan FCM. Pertanyaannya adalah kapan titik tetap itu menarik, yaitu kapan iterasi yang dimulai di dekatnya kembali ke sana. Kestabilan titik tetap ini dapat dinyatakan dengan nilai eigen terbesar suatu matriks yang dihitung dari data. Kriteria tersebut menghasilkan rumus pangkat fuzzy kritis yang tepat untuk keluarga data tertentu dan pendekatan yang dapat diuji untuk keluarga lain.

Dua penelitian dalam riwayat bimbingan mengelompokkan puskesmas serta kabupaten dan kota berdasarkan indikator stunting dengan FCM dan Fuzzy Possibilistic C-Means. Pada salah satunya, satu klaster FCM menjadi kosong karena tidak ada puskesmas dengan derajat keanggotaan di atas 0.5. Klaster kosong seperti itu dapat muncul ketika pusat-pusat klaster saling berdekatan, sehingga jarak pangkat fuzzy yang dipakai dari nilai kritisnya layak diperiksa.

## Contoh Penerapan

Setiap objek dinyatakan sebagai vektor indikator. Pangkat fuzzy kritis menunjukkan apakah pengaturan FCM yang dipakai masih mampu memperlihatkan kelompok di dalam data atau justru menyatukan semuanya.

- **Kesehatan masyarakat:** Puskesmas atau kabupaten dikelompokkan menurut indikator penyebab stunting untuk menentukan prioritas intervensi gizi. Mengetahui pangkat fuzzy kritis mencegah keputusan alokasi yang didasarkan pada klaster semu.
- **Perencanaan wilayah:** Kabupaten dan kota dikelompokkan menurut belasan indikator kemiskinan. Bila banyaknya indikator membuat pangkat fuzzy 2 berada di atas nilai kritis, pengelompokan perlu diulang dengan pangkat lebih kecil atau setelah pengurangan dimensi.
- **Pemasaran:** Pelanggan dikelompokkan menurut banyak variabel perilaku belanja untuk merancang promosi. Hasil dengan pusat yang menyatu berarti segmen yang diumumkan sebenarnya tidak ada.
- **Bioinformatika:** Gen dikelompokkan menurut pola ekspresi pada puluhan kondisi percobaan. Banyaknya kondisi membuat masalah penyatuan pusat sangat mungkin terjadi, sehingga pemilihan pangkat fuzzy menentukan apakah kelompok gen yang bermakna dapat dilihat.
- **Pengolahan citra:** Piksel dikelompokkan menurut intensitas untuk memisahkan jaringan pada citra medis. Pada data berdimensi satu atau dua, kriteria kestabilan menunjukkan bahwa penyatuan total tidak pernah menarik, sehingga pangkat fuzzy dapat dipilih lebih leluasa.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Penurunan lengkap kriteria kestabilan rata-rata seluruh data dengan linearisasi langkah FCM, termasuk akibatnya bahwa penyatuan total tidak pernah menarik pada data berdimensi satu atau dua.
- Rumus tepat pangkat fuzzy kritis untuk keluarga data simetris, misalnya titik sudut kubus berdimensi $d$ dengan $m^{*} = d/(d-2)$.
- Kurva pangkat fuzzy kritis terhadap jarak antarkelompok dan banyaknya indikator untuk model dua kelompok Gaussian, beserta jarak minimum antarkelompok yang diperlukan agar pangkat fuzzy 2 masih memperlihatkan kelompok.
- Gambaran perilaku di sekitar nilai kritis: laju mengecilnya jarak antarpusat dan ada tidaknya rentang pangkat fuzzy dengan dua kemungkinan hasil yang bergantung pada pusat awal.
- Nilai pangkat fuzzy kritis pada beberapa data terbuka dan perbandingannya dengan pangkat fuzzy 2.

Sifat bahwa rata-rata seluruh data adalah titik tetap serta keterkaitan kestabilannya dengan data sudah dikenal dari Yu, Cheng, dan Huang (2004). Sifat itu menjadi bekal. Kontribusi penelitian ini adalah penurunan yang dapat diperiksa, rumus untuk keluarga data tertentu, peta parameter, dan pengujian pada data nyata.

## Usulan Rumusan Masalah

Setiap pertanyaan berikut cukup untuk satu skripsi dan dapat dipersempit lagi dalam diskusi bimbingan.

1. Bagaimana menurunkan syarat agar rata-rata seluruh data menjadi titik tetap yang menarik bagi FCM, dan berapa pangkat fuzzy kritis untuk keluarga data simetris seperti titik sudut kubus, titik sudut politop silang, dan sebaran yang simetris terhadap rotasi?
2. Bagaimana pangkat fuzzy kritis pada model dua kelompok Gaussian bergantung pada jarak antarkelompok dan banyaknya indikator, dan berapa jarak minimum agar pangkat fuzzy 2 masih memisahkan kedua kelompok?
3. Bagaimana jarak antarpusat berubah ketika pangkat fuzzy mendekati nilai kritis dari bawah, dan apakah terdapat rentang pangkat fuzzy di atas nilai kritis yang masih memiliki pengelompokan bermakna bila pusat awal dipilih dengan baik?
4. Pada data terbuka seperti indikator stunting atau kemiskinan kabupaten dan kota serta data kimia anggur dari repositori UCI, berapa pangkat fuzzy kritisnya, dan bagaimana standardisasi serta pengurangan dimensi dengan komponen utama menggeser nilai itu?
5. Untuk tiga klaster atau lebih, kapan sebagian pusat menyatu lebih dahulu sehingga terbentuk klaster kembar, dan apakah urutan penyatuan dapat diramalkan dari nilai eigen matriks data atau dari subkelompok di dalam data?
6. Apakah ambang pangkat fuzzy dari rumus empiris Schwämmle dan Jensen untuk data tanpa struktur sesuai dengan pangkat fuzzy kritis dari kriteria kestabilan?

## Arah Eksplorasi

Cabang berikut menjadi perluasan setelah pertanyaan pilihan terjawab; satu atau dua cabang sudah memadai.

- **Pengaruh standardisasi:** Apakah standardisasi skor-z, normalisasi min-max, atau pembobotan indikator menaikkan atau menurunkan pangkat fuzzy kritis? Yang divariasikan: cara penskalaan indikator.
- **Pengurangan dimensi:** Berapa komponen utama yang perlu dipertahankan agar pangkat fuzzy 2 berada di bawah nilai kritis tanpa kehilangan kelompok? Yang divariasikan: banyaknya komponen utama.
- **Pencilan:** Bagaimana beberapa objek yang sangat jauh dari yang lain menggeser nilai eigen terbesar dan pangkat fuzzy kritis? Yang divariasikan: banyak dan jarak pencilan.
- **Varian possibilistic:** Apakah Fuzzy Possibilistic C-Means mempunyai titik tetap serupa dan ambang yang berbeda? Yang divariasikan: bobot suku tipikalitas.
- **Banyaknya data:** Seberapa besar pangkat fuzzy kritis yang dihitung dari sampel berbeda dari nilai populasinya ketika banyak objek kecil, misalnya 26 puskesmas? Yang divariasikan: banyak objek.

## Objek Penelitian

- **Objek matematika:** Iterasi FCM sebagai pemetaan pada himpunan pusat klaster, titik tetap rata-rata seluruh data, dan matriks arah data $M$ yang menentukan kestabilannya.
- **Input/kondisi:** Data $x_1, \dots, x_n \in \mathbb{R}^{d}$, banyak klaster $c$, dan pangkat fuzzy $m > 1$.
- **Fokus analisis:** Pangkat fuzzy kritis $m^{*}$ sebagai fungsi bentuk data, banyaknya indikator $d$, dan jarak antarkelompok.
- **Keluaran:** Rumus $m^{*}$ untuk keluarga data tertentu, kurva dan tabel $m^{*}$, jarak antarpusat sebagai fungsi $m$, dan katalog kasus dengan klaster kembar.

## Bekal Teori

### Langkah Perbaikan FCM

Misalkan pusat klaster adalah $v_1, \dots, v_c$ dan $d_{ik} = \lVert x_k - v_i \rVert$ adalah jarak objek $k$ ke pusat $i$. FCM mengulang dua langkah. Langkah pertama menghitung derajat keanggotaan

$$
u_{ik} = \frac{d_{ik}^{-2/(m-1)}}{\sum_{j=1}^{c} d_{jk}^{-2/(m-1)}}.
$$

Langkah kedua menghitung pusat baru sebagai rata-rata berbobot

$$
v_i = \frac{\sum_{k=1}^{n} u_{ik}^{m}\, x_k}{\sum_{k=1}^{n} u_{ik}^{m}}.
$$

Kedua langkah ini menurunkan fungsi objektif $J = \sum_{i}\sum_{k} u_{ik}^{m} d_{ik}^{2}$ (Bezdek, Ehrlich, dan Full, 1984).

### Rata-rata Seluruh Data sebagai Titik Tetap

Misalkan $\bar{x}$ adalah rata-rata seluruh data dan tidak ada objek yang tepat sama dengan $\bar{x}$. Jika semua pusat sama dengan $\bar{x}$, semua jarak sebuah objek ke setiap pusat sama. Akibatnya $u_{ik} = 1/c$ untuk semua $i$ dan $k$, dan pusat baru kembali sama dengan $\bar{x}$. Dengan demikian, keadaan "semua pusat menyatu" adalah titik tetap untuk setiap $m$.

### Kriteria Kestabilan

Tulis $y_k = x_k - \bar{x}$ dan definisikan matriks arah data

$$
M = \frac{1}{n}\sum_{k=1}^{n} \frac{y_k\, y_k^{\top}}{\lVert y_k \rVert^{2}}.
$$

Matriks $M$ simetris, semidefinit positif, dan jejaknya sama dengan 1. Geser setiap pusat sedikit menjadi $\bar{x} + \varepsilon_i$. Penghitungan orde pertama menunjukkan bahwa selisih $\delta_i = \varepsilon_i - \bar{\varepsilon}$ terhadap rata-rata geseran berubah setelah satu iterasi menjadi kira-kira

$$
\delta_i \;\longmapsto\; \frac{2m}{m-1}\, M\, \delta_i .
$$

Geseran bersama semua pusat langsung hilang dalam satu iterasi. Oleh karena itu, penyatuan menarik bila $\frac{2m}{m-1}\lambda_{\max}(M) < 1$, dengan $\lambda_{\max}(M)$ nilai eigen terbesar $M$. Syarat ini setara dengan $\lambda_{\max}(M) < 1/2$ dan

$$
m > m^{*} = \frac{1}{1 - 2\lambda_{\max}(M)} .
$$

Karena jejak $M$ sama dengan 1, berlaku $\lambda_{\max}(M) \ge 1/d$. Untuk $d \le 2$ diperoleh $\lambda_{\max}(M) \ge 1/2$, sehingga penyatuan total tidak pernah menarik. Masalah penyatuan baru muncul pada data dengan paling sedikit tiga indikator.

### Contoh Numerik

Tinjau 16 titik sudut kubus berdimensi empat, yaitu semua vektor dengan komponen $1$ atau $-1$. Rata-ratanya adalah vektor nol. Setiap $y_k$ memenuhi $\lVert y_k \rVert^{2} = 4$. Rata-rata $y_k y_k^{\top}$ atas semua titik sudut adalah matriks identitas $I$. Dengan demikian $M = I/4$ dan $\lambda_{\max}(M) = 1/4$. Faktor penguatnya adalah $\frac{2m}{m-1} \cdot \frac14 = \frac{m}{2(m-1)}$, yang kurang dari 1 tepat ketika $m > 2$. Dengan demikian $m^{*} = 2$. Secara umum, untuk titik sudut kubus berdimensi $d \ge 3$ berlaku $M = I/d$ dan $m^{*} = d/(d-2)$.

Perhitungan FCM dengan dua klaster pada data ini sesuai dengan rumus tersebut. Pada $m = 1.5$ jarak antarpusat adalah 1.576. Pada $m = 1.8$ jaraknya 0.937. Pada $m = 1.95$ jaraknya 0.452. Pada $m = 2.2$ kedua pusat menyatu di vektor nol dan semua derajat keanggotaan 0.5. Jarak antarpusat mengecil kira-kira sebanding dengan $\sqrt{m^{*} - m}$. Pola ini masih berupa pengamatan yang perlu dibuktikan.

## Ruang Lingkup

- FCM baku dengan jarak Euclid, $c = 2$ sebagai kasus utama, dan $c = 3$ sebagai perluasan.
- Keluarga data sintetis: titik sudut kubus dan politop silang, sebaran Gaussian isotropik, dan dua kelompok Gaussian dengan jarak $2s$ dalam $\mathbb{R}^{d}$ untuk $3 \le d \le 100$.
- Data nyata terbuka dengan belasan indikator, misalnya data kimia anggur dari repositori UCI dan indikator stunting atau kemiskinan dari publikasi resmi.
- Kestabilan dianalisis secara lokal melalui linearisasi. Kekonvergenan global FCM dan pemilihan banyak klaster tidak menjadi fokus.

## Arah Metode

1. Turunkan pemetaan orde pertama di sekitar rata-rata seluruh data, lalu periksa faktor $\frac{2m}{m-1} M$ secara numerik dengan geseran kecil.
2. Hitung $M$ dan $m^{*}$ secara tepat untuk keluarga data simetris, lalu cocokkan dengan hasil FCM pada pangkat fuzzy sedikit di bawah dan sedikit di atas $m^{*}$.
3. Untuk dua kelompok Gaussian, nyatakan nilai eigen terbesar populasi sebagai harapan $\mathrm{E}\!\left[(s+Z)^{2} / \big((s+Z)^{2} + Q\big)\right]$ dengan $Z$ normal baku dan $Q$ berdistribusi khi-kuadrat berderajat bebas $d-1$, lalu hitung secara numerik dan bandingkan dengan simulasi.
4. Jalankan FCM dari beberapa pusat awal, termasuk pusat yang benar, untuk mencari rentang pangkat fuzzy dengan dua kemungkinan hasil.
5. Terapkan pada data nyata: hitung $m^{*}$ sebelum dan sesudah standardisasi atau pengurangan dimensi, lalu laporkan jarak antarpusat dan derajat keanggotaan.

Simulasi memakai seed tercatat. Ukuran evaluasi utama adalah jarak antarpusat terbesar dan kesesuaian label dengan kelompok sebenarnya pada data sintetis.

## Data dan Perangkat

- **Jenis dan sumber data:** Data sintetis yang dibangkitkan dengan parameter terkendali, ditambah data terbuka seperti data anggur UCI dan indikator kesehatan atau kemiskinan daerah dari publikasi resmi.
- **Rencana pembentukan/pengumpulan:** Data sintetis dibangkitkan dengan seed tercatat; data resmi diunduh dan distandardisasi dengan prosedur yang dilaporkan.
- **Perangkat:** Python dengan NumPy dan SciPy; FCM cukup diprogram sendiri dalam beberapa baris agar setiap langkah dapat diperiksa.
- **Kendala akses/etika:** Data daerah bersifat agregat dan publik. Bila data puskesmas tidak tersedia terbuka, gunakan data tingkat kabupaten dan kota.

## Potensi Temuan

- Pemeriksaan awal pada data sintetis 400 objek menunjukkan nilai $m^{*}$ sekitar 1.94 untuk 10 indikator dengan kelompok berjarak tiga simpangan baku, dan sekitar 1.73 untuk 100 indikator dengan kelompok berjarak sepuluh simpangan baku. Dengan demikian, pangkat fuzzy 2 dapat menyatukan kelompok yang terpisah sangat jauh bila indikatornya banyak.
- Perhitungan numerik model dua kelompok Gaussian memberi setengah jarak minimum sekitar 0.68, 0.93, 1.12, dan 1.28 simpangan baku untuk 5, 6, 7, dan 8 indikator agar pangkat fuzzy 2 masih berada di bawah nilai kritis. Jarak minimum ini diduga tumbuh kira-kira sebanding dengan akar banyaknya indikator.
- Pada data anggur UCI yang distandardisasi (178 objek, 13 indikator), pemeriksaan awal memberi $m^{*}$ sekitar 3.52, sehingga pangkat fuzzy 2 masih aman.
- Pada kasus yang sudah diperiksa, hasil FCM di atas nilai kritis selalu menyatu, berapa pun pusat awalnya. Bila ditemukan rentang dengan dua kemungkinan hasil, hal itu menjadi temuan tentang peran pusat awal.

Semua potensi di atas adalah hipotesis/kemungkinan, bukan temuan yang telah diverifikasi.

## Ide Terkait

- [S1-0008: Sensitivitas keluaran inferensi Mamdani terhadap bentuk fungsi keanggotaan](S1-0008-fungsi-keanggotaan-mamdani.md): sama-sama menelaah pengaruh pilihan parameter fuzzy yang sering ditetapkan tanpa pemeriksaan.
- [S1-0006: Perubahan konektivitas graf fuzzy akibat variasi ambang keanggotaan sisi](S1-0006-ambang-konektivitas-graf-fuzzy.md): sama-sama mencari nilai ambang tempat struktur yang terlihat berubah secara mendadak.

## Pertanyaan Terbuka

Perlu dipastikan data stunting atau kemiskinan daerah yang terbuka dan cara standardisasinya. Belum diketahui apakah selalu tidak ada rentang pangkat fuzzy dengan dua kemungkinan hasil; Winkler, Klawonn, dan Kruse (2011) melaporkan bahwa pada dimensi tinggi FCM hanya berhasil bila pusat awal sangat dekat dengan pusat kelompok. Perilaku penyatuan sebagian untuk $c \ge 3$ juga masih terbuka.

## Referensi

- Bezdek, J. C., Ehrlich, R., Full, W. (1984). [FCM: The fuzzy c-means clustering algorithm](https://doi.org/10.1016/0098-3004(84)90020-7). Computers & Geosciences 10(2-3).
- Yu, J., Cheng, Q., Huang, H. (2004). [Analysis of the weighting exponent in the FCM](https://doi.org/10.1109/TSMCB.2003.810951). IEEE Transactions on Systems, Man, and Cybernetics (Cybernetics) 34(1).
- Winkler, R., Klawonn, F., Kruse, R. (2011). [Fuzzy C-Means in high dimensional spaces](https://doi.org/10.4018/ijfsa.2011010101). International Journal of Fuzzy System Applications 1(1).
- Schwämmle, V., Jensen, O. N. (2010). [A simple and fast method to determine the parameters for fuzzy c-means cluster analysis](https://doi.org/10.1093/bioinformatics/btq534). Bioinformatics 26(22).

## Riwayat Revisi

- 2026-12-24: Ide awal dicatat sebagai usulan topik yang menghubungkan dua penelitian pengelompokan fuzzy pada riwayat bimbingan.
