# Perubahan Konektivitas Graf Fuzzy akibat Variasi Ambang Keanggotaan Sisi

| Metadata | Nilai |
| --- | --- |
| ID | S1-0006 |
| Bidang utama | graf |
| Bidang terkait | fuzzy |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Inti Ide

Suatu graf fuzzy dapat dipandang sebagai beberapa graf biasa berdasarkan ambang keanggotaan sisi. Ketika ambang dinaikkan, sisi tertentu dikeluarkan. Penelitian mendeskripsikan kapan struktur keterhubungan berubah.

## Objek Penelitian

- **Objek matematika:** himpunan titik $V$ dengan keanggotaan 1 dan nilai keanggotaan sisi $\mu(u,v)\in[0,1]$ yang simetris, tanpa gelang.
- **Input/kondisi:** pasangan calon sisi dengan nilai keanggotaan positif serta ambang $0<\alpha\le1$.
- **Fokus analisis:** graf potongan $G_\alpha$ yang mempertahankan sisi dengan $\mu(u,v)\ge\alpha$.
- **Keluaran:** jumlah dan ukuran komponen, status keterhubungan, dan ambang terakhir yang mempertahankan graf terhubung jika ada.

Semua titik tetap dipertahankan dalam setiap potongan. Untuk $\alpha_1<\alpha_2$, himpunan sisi $G_{\alpha_2}$ merupakan subhimpunan sisi $G_{\alpha_1}$; mahasiswa dapat menggunakan hubungan ini untuk memeriksa hasil.

## Mengapa Masalah Ini Penting?

Ambang yang berbeda dapat menghasilkan gambaran jaringan yang berbeda. Analisis membantu memahami informasi konektivitas yang hilang saat sisi lemah diabaikan.

## Contoh Penerapan

Derajat keanggotaan sisi menggambarkan kekuatan hubungan; ambang menentukan hubungan mana yang dianggap cukup kuat, sehingga perubahan komponen menunjukkan kapan suatu jaringan terpecah.

- **Ruang gema dan disinformasi** — Kekuatan hubungan antarakun diukur dari frekuensi interaksi. Kelompok yang tetap utuh pada ambang tinggi adalah kelompok tertutup tempat hoaks mudah berputar; anggota penghubung antarkelompok menjadi sasaran klarifikasi fakta.
- **Deteksi komunitas pertemanan** — Pada ambang rendah semua orang terhubung, pada ambang tinggi muncul kelompok inti. Ambang saat graf terpecah menunjukkan struktur komunitas yang sebenarnya.
- **Kelayakan jalan pada musim hujan** — Derajat keanggotaan menyatakan kelayakan ruas jalan. Ambang terakhir yang masih menghubungkan seluruh desa menunjukkan standar minimum perbaikan yang harus dicapai.
- **Pengelompokan data dan citra** — Graf kemiripan antardata dipotong pada suatu ambang untuk membentuk kelompok; penelitian ini menjelaskan bagaimana banyak kelompok berubah ketika ambang digeser.
- **Kerja sama antardaerah** — Kekuatan hubungan dagang atau kerja sama antarkabupaten. Ambang saat jaringan terpecah menunjukkan daerah yang hanya terhubung lewat hubungan lemah dan perlu diperkuat.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana peningkatan ambang keanggotaan sisi memengaruhi jumlah dan ukuran komponen terhubung pada beberapa topologi graf fuzzy?

## Ruang Lingkup

- Keanggotaan titik tetap 1; tidak membahas variasi t-norm atau semua definisi konektivitas fuzzy.
- Gunakan ambang positif; sisi berkeanggotaan nol dianggap tidak ada.
- Graf dasar terhubung dengan bobot sintetis; pilih pohon, siklus dan graf berjejaring.

## Arah Metode

1. Bentuk beberapa graf kecil dan potongan ambang secara manual.
2. Untuk setiap nilai keanggotaan sisi yang unik, serta ambang yang relevan, bentuk graf potongan dan hitung komponen melalui DFS/BFS.
3. Periksa konsistensi jumlah komponen yang tidak menurun ketika ambang meningkat; catat perlakuan tepat pada nilai ambang dan setelah nilai tersebut.
4. Bandingkan topologi dan pola distribusi nilai keanggotaan sisi dengan ukuran graf yang dikontrol. Sajikan plot tangga dan struktur sebelum/sesudah perubahan penting.

## Data dan Perangkat

- **Jenis dan sumber data:** graf sintetis dengan nilai keanggotaan terkontrol, misalnya diskret.
- **Perangkat:** Python dan algoritma DFS/BFS.
- **Kendala:** model sintetis tidak dapat langsung digeneralisasi ke jaringan nyata.

## Prasyarat

Graf terhubung, komponen, himpunan fuzzy, dan konsep alpha-cut.

## Luaran Minimum

Definisi graf potongan ambang, tabel jumlah komponen, analisis beberapa graf, dan verifikasi keruntutan perubahan. Penelitian dianggap menjawab pertanyaan jika seluruh prosedur dan hasil pemeriksaan terdokumentasi, termasuk temuan yang tidak mendukung dugaan awal.

## Potensi Temuan

- Perubahan komponen hanya perlu diperiksa di sekitar nilai keanggotaan sisi yang relevan.
- Graf berbeda dengan jumlah sisi sama mungkin mempunyai profil keterhubungan berbeda jika penempatan nilai keanggotaannya berbeda.
- Opsional: bandingkan ambang yang mempertahankan komponen terbesar dengan ambang keterhubungan penuh.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Kelayakan untuk S1

Cukup menggunakan transformasi sederhana ke graf biasa dan algoritma komponen. Mahasiswa dapat membuktikan sifat monoton dasar dan mengembangkan eksperimen terkontrol. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika kualitas hasil dan penulisan mendukung, bukan syarat atau jaminan.

## Bacaan Awal

Literatur spesifik untuk ide ini belum ditelaah. Kata kunci: fuzzy graph alpha cut connectivity, threshold graph filtration connected components, fuzzy graph connectedness. Verifikasi definisi dan metode sebelum penelitian dimulai; tidak ada klaim kebaruan pada tahap ini.

## Pertanyaan Terbuka

Pilih konvensi keanggotaan sisi dan cara menyajikan interval ambang agar kasus nilai tepat pada batas tidak ambigu.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Judul dipertegas: kata "Analisis" dihapus agar judul langsung menyebut objek dan sifat yang dikaji.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
