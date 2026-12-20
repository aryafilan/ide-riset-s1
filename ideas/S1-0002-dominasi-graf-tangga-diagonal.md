# Penghematan Titik Dominasi akibat Penambahan Sisi Pintasan pada Graf Berpola Berulang

| Metadata | Nilai |
| --- | --- |
| ID | S1-0002 |
| Bidang utama | graf |
| Bidang terkait | kombinatorika |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | tidak-diperlukan |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Sekilas

- **Masalah:** Menambah sisi pada graf tidak pernah menambah banyak titik yang dibutuhkan untuk mendominasi seluruh graf, tetapi besar penghematannya tidak sebanding dengan banyak sisi yang ditambahkan dan belum jelas pola penambahan mana yang paling efisien.
- **Kontribusi:** Bilangan dominasi eksak untuk ukuran kecil, konstruksi dan batas terbukti untuk beberapa pola sisi pintasan, serta ukuran efisiensi berupa titik yang dihemat per sisi tambahan.
- **Penerapan:** Pos pemadam kebakaran atau ambulans, kamera dan penjaga gudang, pemancar Wi-Fi, moderator komunitas daring, dan sensor jaringan pipa atau jalan.
- **Ruang eksplorasi:** Graf dasar lain yang berpola berulang, pola pintasan acak dibandingkan teratur, pintasan berjarak jauh, varian dominasi lain, dan penempatan pintasan dengan anggaran terbatas.

## Masalah Penelitian

Bayangkan sejumlah pos pengawas harus ditempatkan di persimpangan jaringan jalan sehingga setiap persimpangan memiliki pos atau bersebelahan dengan pos. Banyak pos minimum itulah bilangan dominasi. Jika pengelola membangun beberapa jalan pintas baru, jumlah pos yang dibutuhkan tidak mungkin bertambah, sebab penempatan lama tetap sah. Namun, berapa pos yang benar-benar dapat dihemat, dan apakah membangun dua kali lebih banyak jalan pintas menghemat dua kali lebih banyak pos?

Enumerasi kecil pada jaringan dua jalur sejajar yang dihubungkan di setiap kolom (graf tangga) memperlihatkan bahwa jawabannya tidak sederhana. Untuk 10 kolom dibutuhkan 6 pos. Menambahkan pintasan diagonal di setiap petak (9 sisi) menurunkannya menjadi 4, sedangkan menambahkan pintasan hanya di petak ganjil (5 sisi) menurunkannya menjadi 5. Penghematan per sisi berbeda, dan pada beberapa ukuran penambahan pintasan tidak menghemat apa pun. Masalahnya adalah menjelaskan bagaimana pola penempatan sisi pintasan menentukan besar penghematan bilangan dominasi, dan kapan penambahan sisi menjadi sia-sia.

## Mengapa Masalah Ini Penting?

Banyak jaringan nyata dibangun dari pola yang berulang: jalur sejajar, kisi, atau cincin. Mengetahui kapan sisi tambahan benar-benar mengurangi kebutuhan titik pengawas memberi pemahaman matematis tentang hubungan antara struktur lokal dan cakupan global, sekaligus contoh konkret bahwa "lebih banyak koneksi" tidak selalu berarti "lebih efisien".

## Contoh Penerapan

Himpunan dominasi menggambarkan penempatan pengawas atau layanan sehingga setiap lokasi terjangkau dalam satu langkah; sisi pintasan menggambarkan koneksi baru yang dibangun.

- **Pos pemadam kebakaran atau ambulans** — Persimpangan jalan sebagai titik dan ruas jalan sebagai sisi. Pertanyaannya: apakah membangun jalan penghubung baru lebih hemat daripada menambah pos layanan?
- **Penjaga dan kamera di gudang berlorong** — Gudang dengan rak sejajar membentuk pola tangga. Menambah lorong silang dapat mengurangi banyak kamera atau penjaga yang dibutuhkan; penelitian ini menunjukkan lorong mana yang benar-benar menghemat.
- **Pemancar Wi-Fi di kompleks berblok** — Gedung atau blok yang tersusun berulang membutuhkan titik akses. Kabel penghubung tambahan antargedung dapat mengurangi jumlah titik akses, tetapi tidak selalu sebanding dengan biayanya.
- **Moderator dan pemeriksa fakta di komunitas daring** — Setiap moderator mengawasi grupnya dan grup yang terhubung langsung. Menambah koneksi antargrup dapat mengurangi kebutuhan moderator; efisiensi per koneksi menentukan strategi yang layak.
- **Sensor pemantau di jaringan pipa atau jalan tol** — Sensor dipasang di titik tertentu untuk memantau titik sekitarnya. Mengetahui pola sambungan yang paling menghemat sensor membantu perencanaan anggaran.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Nilai bilangan dominasi eksak untuk ukuran kecil pada graf dasar dan beberapa pola pintasan, diperoleh dengan enumerasi yang dapat diulang.
- Konstruksi himpunan dominasi berulang (batas atas) dan argumen cakupan (batas bawah) untuk setiap pola, dengan formula umum bila kedua batas bertemu.
- Ukuran efisiensi berupa titik yang dihemat per sisi tambahan, dibandingkan antarpola.
- Penjelasan kasus ketika penambahan pintasan tidak mengubah bilangan dominasi.

Bilangan dominasi graf tangga tanpa pintasan sudah dikenal di literatur dan dipakai sebagai pembanding; fakta bahwa penambahan sisi tidak menaikkan bilangan dominasi hanya dipakai sebagai pemeriksaan.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana pola penempatan sisi pintasan pada graf berpola berulang menentukan besar penurunan bilangan dominasi?

Subpertanyaan:

1. Berapa bilangan dominasi eksak untuk setiap pola pintasan pada ukuran kecil, dan pola periodik apa yang tampak?
2. Untuk pola mana batas atas konstruktif dan batas bawah dapat dibuktikan bertemu?
3. Pola pintasan mana yang memberi penghematan terbesar per sisi tambahan, dan pada ukuran berapa penambahan sisi tidak menghemat apa pun?

## Arah Eksplorasi

Cabang berikut dikerjakan setelah luaran minimum tercapai; mahasiswa cukup memilih satu atau dua.

- **Graf dasar lain** — Apakah pola penghematan serupa muncul pada graf prisma (dua siklus), kisi tiga baris, atau tangga Möbius? Yang divariasikan: graf dasar.
- **Acak dibandingkan teratur** — Apakah sejumlah pintasan yang ditempatkan acak menghemat lebih sedikit daripada pola teratur dengan jumlah sisi sama? Yang divariasikan: cara penempatan.
- **Pintasan berjarak jauh** — Bagaimana jika pintasan menghubungkan kolom yang berjauhan, bukan petak bersebelahan? Yang divariasikan: jangkauan pintasan.
- **Anggaran terbatas** — Dengan hanya $b$ sisi tambahan, di mana sisi harus ditempatkan agar penghematan maksimum? Yang divariasikan: anggaran $b$.
- **Varian dominasi** — Apakah kesimpulan berubah untuk dominasi total atau dominasi terhubung? Yang divariasikan: jenis dominasi.

## Objek Penelitian

- **Objek matematika:** graf sederhana tak berarah yang tersusun dari pola berulang, dengan graf tangga dua baris sebagai kasus uji awal, ditambah sisi pintasan menurut pola yang ditetapkan.
- **Input/kondisi:** banyak kolom $n$ dan pola pintasan (tanpa pintasan, pintasan di setiap petak, pintasan di petak ganjil).
- **Fokus analisis:** bilangan dominasi dan penghematannya dibandingkan graf tanpa pintasan.
- **Keluaran:** nilai eksak kecil, konstruksi himpunan dominasi, batas terbukti, dan ukuran efisiensi per sisi.

## Bekal Teori

Himpunan dominasi $D\subseteq V$ adalah himpunan titik sehingga setiap titik berada dalam $D$ atau bertetangga dengan sedikitnya satu titik di $D$. Bilangan dominasi $\gamma(G)$ adalah ukuran minimum himpunan tersebut. Jika $G'$ diperoleh dari $G$ dengan menambah sisi, setiap himpunan dominasi $G$ tetap mendominasi $G'$, sehingga $\gamma(G')\le\gamma(G)$.

Graf tangga dengan $n$ kolom memiliki titik $u_1,\ldots,u_n$ dan $v_1,\ldots,v_n$, sisi horizontal $u_iu_{i+1}$ dan $v_iv_{i+1}$, serta sisi vertikal $u_iv_i$. Sisi pintasan diagonal adalah $u_iv_{i+1}$. Penghematan didefinisikan sebagai $\gamma(G)-\gamma(G')$, dan efisiensi sebagai penghematan dibagi banyak sisi pintasan.

Contoh pada bagian Masalah Penelitian diperoleh dengan enumerasi semua himpunan titik untuk $n$ kecil dan hanya berfungsi sebagai ilustrasi, bukan dasar klaim umum.

## Ruang Lingkup

- Kasus uji awal: graf tangga dengan tiga pola pintasan tetap; graf dasar lain hanya sebagai eksplorasi.
- Nilai eksak untuk ukuran kecil; formula umum hanya jika dapat dibuktikan.
- Graf sederhana tak berarah tanpa bobot; tidak membahas algoritma dominasi untuk graf sembarang.

## Arah Metode

1. Gambar graf untuk beberapa nilai $n$ dan tentukan himpunan dominasi secara manual.
2. Enumerasi himpunan titik menurut ukuran hingga ditemukan himpunan dominasi, mulai dari $n$ kecil agar komputasi terkontrol.
3. Susun konstruksi dominasi berulang untuk memperoleh batas atas dan gunakan cakupan maksimum suatu titik untuk memperoleh batas bawah yang sah.
4. Bandingkan kedua batas dengan nilai eksak. Nyatakan pola sebagai dugaan apabila pembuktian belum lengkap. Uji khusus nilai awal dan sisa pembagian periodik.
5. Hitung penghematan dan efisiensi per sisi untuk setiap pola dan ukuran, lalu jelaskan ukuran ketika penghematan nol.

## Data dan Perangkat

- **Jenis dan sumber data:** tidak memerlukan dataset eksternal; objek dibentuk dari definisi.
- **Perangkat:** kertas, Python untuk enumerasi, dan visualisasi graf opsional.
- **Kendala:** pencarian eksak dapat meningkat cepat; batasi nilai $n$.

## Prasyarat

Himpunan, kombinatorika dasar, teori graf, dominasi, dan teknik pembuktian dasar. Kemampuan Python membantu tetapi bukan syarat mutlak.

## Luaran Minimum

Definisi keluarga graf dan pola pintasan, bilangan dominasi eksak untuk ukuran kecil, konstruksi himpunan dominasi, batas yang terbukti, dan perbandingan efisiensi antarpola. Penelitian dianggap menjawab pertanyaan jika seluruh prosedur dan hasil pemeriksaan terdokumentasi, termasuk temuan yang tidak mendukung dugaan awal.

## Potensi Temuan

- Penghematan dapat bersifat periodik terhadap $n$, dengan ukuran kecil sebagai pengecualian.
- Pola dengan sisi lebih sedikit mungkin memberi efisiensi per sisi yang lebih tinggi; bila tidak, hasil itu tetap menjawab pertanyaan.
- Pola periodik dari nilai eksak kecil tidak boleh dianggap sebagai teorema tanpa pembuktian.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Kelayakan untuk S1

Skripsi dapat selesai melalui konstruksi, batas, dan nilai eksak pada rentang terbatas tanpa harus menemukan formula tertutup untuk seluruh $n$. Graf tangga cukup kecil untuk dihitung manual, sehingga mahasiswa dapat memeriksa setiap langkah. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika kualitas hasil dan penulisan mendukung, bukan syarat atau jaminan.

## Bacaan Awal

Literatur spesifik untuk ide ini belum ditelaah. Kata kunci: domination number ladder graph, domination triangulated ladder, domination edge addition, domination grid graphs, minimum dominating set. Verifikasi definisi dan metode sebelum penelitian dimulai; tidak ada klaim kebaruan pada tahap ini.

## Pertanyaan Terbuka

Pilih batas maksimum $n$ untuk enumerasi setelah uji waktu awal; pisahkan hasil eksak dan dugaan secara tegas; sepakati apakah efisiensi diukur per sisi atau per petak.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Dirumuskan ulang: judul menyebut fenomena penghematan akibat sisi pintasan; graf tangga menjadi kasus uji awal; ditambahkan Sekilas, masalah penelitian, kontribusi, subpertanyaan, dan arah eksplorasi.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
