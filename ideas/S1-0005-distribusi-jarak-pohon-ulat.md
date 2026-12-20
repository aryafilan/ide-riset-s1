# Pengaruh Letak Percabangan terhadap Sebaran Jarak pada Jaringan Berbentuk Pohon

| Metadata | Nilai |
| --- | --- |
| ID | S1-0005 |
| Bidang utama | graf |
| Bidang terkait | kombinatorika |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | tidak-diperlukan |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Sekilas

- **Masalah:** Rata-rata jarak (indeks Wiener) sering dipakai untuk meringkas seberapa "rapat" suatu jaringan pohon, padahal dua pohon dengan banyak titik dan rata-rata jarak yang persis sama dapat memiliki sebaran jarak yang berbeda; belum jelas bagaimana letak percabangan menentukan sebaran itu.
- **Kontribusi:** Rumus atau prosedur pencacahan banyak pasangan titik pada setiap jarak, dinyatakan dari letak dan banyak cabang, beserta contoh pohon yang rata-ratanya sama tetapi sebarannya berbeda.
- **Penerapan:** Struktur organisasi, deskriptor molekul, distribusi air dan listrik, jaringan sensor nirkabel, dan penyebaran informasi berantai.
- **Ruang eksplorasi:** Cabang bertingkat, pencarian pohon berbeda dengan sebaran sama, susunan ekstrem untuk jarak terjauh, dan perbandingan dengan ukuran jarak lain.

## Masalah Penelitian

Dalam jaringan berbentuk pohon, misalnya jaringan pipa, struktur organisasi, atau kerangka molekul, jarak antartitik menentukan berapa langkah yang ditempuh suatu pesan. Ringkasan yang paling sering dipakai adalah jumlah atau rata-rata seluruh jarak (indeks Wiener). Namun, ringkasan tunggal dapat menyembunyikan perbedaan penting.

Ambil dua pohon dengan 8 titik yang masing-masing tersusun dari batang tiga titik. Pada pohon pertama, ujung kiri batang mendapat 1 cabang dan ujung kanan 4 cabang; pada pohon kedua, ujung kiri mendapat 1 cabang, sedangkan titik tengah dan ujung kanan masing-masing 2 cabang. Keduanya memiliki jumlah jarak yang sama, yaitu 62. Akan tetapi, banyak pasangan berjarak 1, 2, 3, dan 4 adalah $(7,12,5,4)$ pada pohon pertama dan $(7,10,9,2)$ pada pohon kedua: pohon pertama memiliki dua kali lebih banyak pasangan yang berjauhan. Masalahnya adalah menjelaskan bagaimana letak dan banyak percabangan menentukan seluruh sebaran jarak, bukan hanya rata-ratanya.

## Mengapa Masalah Ini Penting?

Sebaran jarak memberi informasi lebih rinci daripada rata-rata: berapa pasangan yang dapat berkomunikasi cepat dan berapa yang harus menempuh jalur panjang. Dalam kimia matematis, indeks berbasis jarak dipakai untuk membedakan struktur molekul; contoh di atas menunjukkan bahwa satu indeks saja dapat gagal membedakan dua struktur.

## Contoh Penerapan

Sebaran jarak pada pohon menggambarkan berapa banyak pasangan yang dapat terhubung cepat dan berapa yang harus menempuh banyak langkah dalam struktur bercabang.

- **Struktur organisasi** — Unit kerja tersusun bertingkat. Letak unit pada struktur menentukan berapa pasang pegawai yang butuh banyak perantara untuk berkoordinasi; dua struktur dengan rata-rata sama dapat berbeda jauh dalam jumlah pasangan yang sulit berkomunikasi.
- **Kimia molekul** — Indeks Wiener dipakai untuk memperkirakan sifat molekul seperti titik didih alkana. Contoh molekul dengan indeks sama tetapi sebaran berbeda menunjukkan perlunya deskriptor yang lebih kaya.
- **Jaringan distribusi air dan listrik desa** — Jaringan radial berbentuk pohon. Letak percabangan memengaruhi berapa rumah yang jauh dari sumber, sehingga dapat dipakai untuk merencanakan letak penguat tekanan atau trafo.
- **Jaringan sensor nirkabel** — Data dikirim lewat pohon perutean. Banyak pasangan berjarak jauh berarti lebih banyak lompatan dan konsumsi baterai yang lebih besar.
- **Penyebaran informasi berantai** — Pesan yang diteruskan dari grup ke grup membentuk pohon. Sebaran jarak menunjukkan berapa banyak orang menerima informasi dengan cepat, dan di cabang mana klarifikasi fakta perlu disisipkan agar sampai lebih dulu.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Rumus atau prosedur pencacahan $N_k$, banyak pasangan berjarak $k$, untuk pohon yang tersusun dari batang dan cabang langsung, dinyatakan dari panjang batang dan vektor banyak cabang.
- Klasifikasi pasangan (batang–batang, batang–cabang, cabang–cabang) yang menjelaskan sumbangan setiap jenis pasangan.
- Kumpulan contoh pohon berbeda yang rata-rata jaraknya sama tetapi sebarannya berbeda, ditemukan dan diperiksa secara sistematis.
- Perbandingan penempatan cabang merata dan terkonsentrasi dengan banyak titik tetap.

Fakta bahwa jumlah seluruh $N_k$ sama dengan $\binom{|V|}{2}$ dan bahwa lintasan dan bintang adalah ekstrem indeks Wiener di antara pohon sudah dikenal; keduanya dipakai sebagai pemeriksaan.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana letak dan banyak percabangan di sepanjang batang menentukan sebaran jarak pasangan titik pada jaringan berbentuk pohon?

Subpertanyaan:

1. Bagaimana $N_k$ dinyatakan dari panjang batang dan vektor banyak cabang?
2. Bagaimana sebaran berubah ketika cabang dipindahkan dari ujung ke tengah batang dengan banyak titik tetap?
3. Syarat apa yang membuat dua susunan cabang berbeda memiliki rata-rata jarak sama, dan apakah sebarannya juga dapat sama?

## Arah Eksplorasi

Cabang berikut dikerjakan setelah luaran minimum tercapai; mahasiswa cukup memilih satu atau dua.

- **Cabang bertingkat** — Bagaimana rumus berubah jika cabang dapat memiliki cabang lagi (pohon dengan kedalaman cabang dua)? Yang divariasikan: kedalaman cabang.
- **Sebaran sama, pohon berbeda** — Adakah dua pohon tak isomorfik dengan sebaran jarak yang persis sama, dan berapa ukuran terkecilnya? Yang divariasikan: banyak titik.
- **Susunan ekstrem** — Susunan cabang mana yang memaksimumkan atau meminimumkan banyak pasangan yang berjarak jauh? Yang divariasikan: vektor banyak cabang.
- **Ukuran jarak lain** — Apakah indeks lain seperti eksentrisitas rata-rata membedakan contoh yang tidak dibedakan indeks Wiener? Yang divariasikan: ukuran ringkasan.

## Objek Penelitian

- **Objek matematika:** pohon yang tersusun dari batang berupa lintasan $x_1,\ldots,x_n$ dengan $a_i$ cabang (daun) langsung pada $x_i$; dalam literatur keluarga ini disebut pohon ulat (caterpillar) dan menjadi kasus uji awal.
- **Input/kondisi:** panjang batang $n$ dan vektor banyak cabang $(a_1,\ldots,a_n)$.
- **Fokus analisis:** banyak pasangan tak berurutan pada setiap jarak $k$.
- **Keluaran:** sebaran $N_k$ untuk setiap $k$ dan jumlah jarak sebagai ringkasan.

## Bekal Teori

Jarak $d(u,v)$ adalah banyak sisi pada lintasan terpendek antara $u$ dan $v$. Pada pohon, lintasan antara dua titik tunggal. Definisikan
$$
N_k=\bigl|\{\{u,v\}:u\ne v,\ d(u,v)=k\}\bigr|,\qquad W=\sum_{k\ge1}k\,N_k,
$$
dengan $W$ indeks Wiener. Rata-rata jarak sama dengan $W/\binom{|V|}{2}$.

Contoh pada bagian Masalah Penelitian memakai batang $x_1x_2x_3$ dengan vektor cabang $(1,0,4)$ dan $(1,2,2)$. Periksa: $7+12+5+4=28=\binom{8}{2}$ dan $1\cdot7+2\cdot12+3\cdot5+4\cdot4=62$; untuk pohon kedua $7+20+27+8=62$. Nilai-nilai ini dihitung dengan enumerasi lintasan terpendek dan berfungsi sebagai ilustrasi.

## Ruang Lingkup

- Kasus uji awal: batang lintasan dengan cabang langsung, bukan cabang bertingkat; cabang bertingkat hanya sebagai eksplorasi.
- Fokus pada pencacahan pasangan tak berurutan; tidak mencakup optimasi seluruh kelas pohon.
- Bandingkan beberapa pola dengan banyak titik total tetap.

## Arah Metode

1. Hitung contoh kecil dengan beberapa vektor cabang; klasifikasikan pasangan berdasarkan jenisnya.
2. Turunkan ekspresi jarak setiap jenis pasangan dari posisi pada batang dan sisi menuju cabang.
3. Susun rumus atau algoritma $N_k$; periksa bahwa $\sum_k N_k=\binom{|V|}{2}$.
4. Verifikasi dengan BFS pada contoh kecil. Bandingkan penempatan cabang merata, terkonsentrasi, dan pola lain dengan banyak titik tetap.
5. Cari secara sistematis pasangan susunan dengan $W$ sama tetapi sebaran berbeda pada ukuran kecil, lalu jelaskan perbedaannya melalui klasifikasi pasangan.

## Data dan Perangkat

- **Jenis dan sumber data:** tidak memerlukan dataset eksternal; keluarga pohon ditentukan secara matematis.
- **Perangkat:** perhitungan manual dan Python (misalnya NetworkX) opsional.
- **Kendala:** batasi variasi banyak cabang agar interpretasi mudah.

## Prasyarat

Pohon, jarak dalam graf, kombinasi, dan teknik pencacahan berbasis klasifikasi kasus.

## Luaran Minimum

Rumus atau prosedur pencacahan terverifikasi untuk keluarga pohon yang ditetapkan, perbandingan beberapa susunan cabang, dan sedikitnya satu contoh terperiksa dengan rata-rata jarak sama tetapi sebaran berbeda. Penelitian dianggap menjawab pertanyaan jika seluruh prosedur dan hasil pemeriksaan terdokumentasi, termasuk temuan yang tidak mendukung dugaan awal.

## Potensi Temuan

- Pasangan cabang–cabang yang menempel pada titik batang sama perlu dipisahkan dari yang menempel pada titik berbeda; pemisahan ini kemungkinan menjelaskan perbedaan sebaran.
- Memindahkan cabang ke ujung batang mungkin menambah pasangan berjarak jauh meskipun jumlah jarak tetap; bila tidak, contoh penyangkal tersebut tetap bernilai.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Kelayakan untuk S1

Objek dapat digambar dan dihitung manual, dan pencacahan dapat diturunkan dari struktur lintasan tunggal; formula untuk keluarga terpilih sudah merupakan luaran yang memadai. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika kualitas hasil dan penulisan mendukung, bukan syarat atau jaminan.

## Bacaan Awal

Literatur spesifik untuk ide ini belum ditelaah. Kata kunci: caterpillar tree distance distribution, distance polynomial, Wiener index caterpillar, Wiener index trees, distance-equivalent trees. Verifikasi definisi dan metode sebelum penelitian dimulai; tidak ada klaim kebaruan pada tahap ini.

## Pertanyaan Terbuka

Tetapkan apakah kasus tanpa cabang dan batang dengan satu titik disertakan sebagai kasus batas; dokumentasikan konvensi secara konsisten.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Dirumuskan ulang: judul menyebut pengaruh letak percabangan terhadap sebaran jarak; pohon ulat menjadi kasus uji awal; ditambahkan Sekilas, masalah penelitian dengan contoh rata-rata sama tetapi sebaran berbeda, kontribusi, subpertanyaan, dan arah eksplorasi.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
