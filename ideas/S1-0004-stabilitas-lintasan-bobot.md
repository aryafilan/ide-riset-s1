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

## Inti Ide

Suatu lintasan terpendek dipilih berdasarkan bobot sisi. Bila bobot salah satu sisi berubah, kapan lintasan yang semula terpendek tidak lagi optimal? Pertanyaan dapat dijawab melalui contoh eksak kecil dan pengujian komputasional.

## Objek Penelitian

- **Objek matematika:** graf sederhana tak berarah terhubung $G=(V,E)$ dengan bobot $w(e)>0$.
- **Input/kondisi:** titik asal $s$, tujuan $t$, sisi yang diuji, dan variasi bobot yang menjaga nilai positif.
- **Fokus analisis:** kestabilan lintasan minimum awal dan perubahan jarak minimum.
- **Keluaran:** nilai jarak, status kelayakan lintasan awal sebagai lintasan terpendek, dan kisaran perubahan yang teramati.

Untuk lintasan $P$, panjang berbobotnya $L(P)=\sum_{e\in P}w(e)$. Lintasan awal dianggap tetap optimal bila panjangnya sama dengan jarak minimum baru, meskipun terdapat lintasan lain dengan panjang yang sama. Gunakan toleransi numerik yang ditetapkan atau bobot bilangan bulat.

## Mengapa Masalah Ini Penting?

Jika bobot sisi tidak pasti, lintasan pilihan dapat berubah walaupun struktur graf tetap. Analisis membantu memahami kestabilan keputusan rute.

## Contoh Penerapan

Bobot sisi menggambarkan waktu tempuh, biaya, atau risiko yang dapat berubah; batas kestabilan menunjukkan seberapa besar perubahan yang masih dapat ditoleransi sebelum keputusan rute harus diganti.

- **Aplikasi navigasi dan ojek daring** — Kemacetan menaikkan bobot satu ruas. Rute yang stabil tidak perlu dihitung ulang untuk perubahan kecil, sedangkan rute yang rapuh perlu dipantau lebih ketat.
- **Rute evakuasi bencana** — Ruas yang mulai tergenang atau tertutup asap menaikkan bobotnya. Batas kestabilan memberi tanda kapan petugas harus mengalihkan rute evakuasi.
- **Biaya logistik** — Kenaikan tarif tol atau biaya bahan bakar pada satu ruas dapat diuji: apakah rute pengiriman tetap optimal, atau sudah waktunya pindah jalur.
- **Perutean jaringan internet** — Protokol perutean memilih jalur terpendek berdasarkan latensi. Mengetahui tautan yang paling sensitif membantu mencegah perubahan rute yang terlalu sering.
- **Prioritas pemeliharaan jalan** — Ruas yang perubahan kecil bobotnya langsung mengubah banyak rute terbaik adalah ruas kritis; ruas ini layak didahulukan dalam pemeliharaan.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Usulan Rumusan Masalah

Setiap pertanyaan berikut dapat menjadi fokus satu skripsi. Mahasiswa memilih satu, lalu menyempitkannya bersama pembimbing.

1. Seberapa besar bobot satu sisi boleh berubah sebelum lintasan terpendek antara dua titik berganti?
2. Sisi mana pada lintasan terpendek yang paling sensitif terhadap perubahan bobot, dan bagaimana kepekaannya dihitung tanpa mencoba semua nilai?
3. Pada jaringan jalan nyata dengan waktu tempuh sebagai bobot, ruas mana yang kemacetan kecilnya sudah mengubah rute terbaik?
4. Bagaimana batas kestabilan dinyatakan secara eksak dari selisih panjang lintasan terpendek dan lintasan alternatif terbaik?
5. Apakah graf dengan banyak lintasan alternatif selalu lebih stabil daripada graf yang hampir berbentuk pohon?
6. Bagaimana kestabilan berubah bila dua sisi berubah bobot bersamaan?

## Ruang Lingkup

- Bobot positif, perubahan satu sisi sekali waktu.
- Graf kecil dengan lintasan alternatif, misalnya siklus dan graf tangga, diikuti graf acak terhubung bila diperlukan.
- Tidak menangani bobot negatif, optimasi jaringan dinamis, atau kegagalan beberapa sisi sekaligus.

## Arah Metode

1. Hitung lintasan terpendek dan lintasan alternatif secara manual pada graf kecil.
2. Implementasikan Dijkstra dan periksa hasilnya dengan enumerasi lintasan sederhana pada graf kecil.
3. Variasikan satu bobot pada grid nilai yang telah ditetapkan; untuk setiap variasi, hitung jarak minimum baru dan panjang lintasan awal. Petakan rentang yang teramati stabil serta kasus ikatan.
4. Bandingkan pola antar posisi sisi dan topologi. Bedakan batas analitis yang dibuktikan dari ambang numerik yang hanya teramati pada grid.

## Data dan Perangkat

- **Jenis dan sumber data:** graf sintetis dengan bobot bilangan bulat positif.
- **Perangkat:** Python, Dijkstra, enumerasi lintasan untuk graf kecil.
- **Kendala:** jumlah lintasan dapat besar; enumerasi hanya digunakan untuk validasi kecil.

## Potensi Temuan

- Penambahan bobot sisi pada lintasan awal dapat memunculkan lintasan alternatif yang lebih pendek.
- Sisi di luar lintasan awal dapat menjadi penting bila bobotnya diturunkan cukup besar.
- Opsional: turunkan interval analitis untuk struktur graf dengan hanya beberapa lintasan alternatif.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Pertanyaan Terbuka

Tetapkan grid perubahan bobot, kriteria ikatan, dan batas ukuran graf sebelum eksperimen.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
- 2026-12-22 — Rumusan masalah tunggal diganti dengan usulan rumusan masalah yang lebih beragam; bagian prasyarat, luaran minimum, kelayakan, dan bacaan awal dihapus.
