# Dampak Penghapusan Satu Sisi terhadap Jarak dan Konektivitas Graf

| Metadata | Nilai |
| --- | --- |
| ID | S1-0001 |
| Bidang utama | graf |
| Bidang terkait | Tidak ada |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Inti Ide

Gagasan usulan awal untuk bank ide: pada suatu jaringan, sisi yang dihapus mungkin tidak memutus graf, tetapi tetap membuat banyak perjalanan menjadi lebih panjang. Penelitian membandingkan dua bentuk dampak tersebut secara sistematis.

## Objek Penelitian

- **Objek matematika:** graf sederhana tak berarah terhubung $G=(V,E)$ dan graf hasil penghapusan sisi $G-e$.
- **Input/kondisi:** kelas graf, banyak titik, dan satu sisi $e$ yang dipilih setiap kali.
- **Fokus analisis:** banyak pasangan titik yang menjadi tidak terhubung serta penambahan jarak pada pasangan yang tetap terhubung.
- **Keluaran:** dua ukuran dampak dan daftar sisi menurut masing-masing ukuran.

Gunakan jarak $d_G(u,v)$ sebagai panjang lintasan terpendek. Definisikan $A(e)$ sebagai banyak pasangan tak berurutan yang terpisah setelah penghapusan. Definisikan $B(e)$ sebagai jumlah $d_{G-e}(u,v)-d_G(u,v)$ hanya untuk pasangan yang tetap terhubung. Laporkan keduanya terpisah; jangan mengganti jarak tak hingga dengan angka arbitrer.

## Mengapa Masalah Ini Penting?

Tidak semua sisi yang bukan jembatan memiliki dampak yang sama terhadap jarak. Analisis ini membantu membedakan gangguan keterhubungan dari gangguan efisiensi lintasan.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana penghapusan satu sisi memengaruhi jumlah pasangan titik yang terpisah dan jarak pasangan yang tetap terhubung pada beberapa kelas graf?

## Ruang Lingkup

- Graf tak berbobot, sederhana, tak berarah, dan awalnya terhubung.
- Fokus pada penghapusan satu sisi; kegagalan beberapa sisi tidak diwajibkan.
- Uji pohon, siklus, dan graf tangga; graf acak terhubung merupakan perluasan opsional.

## Arah Metode

1. Hitung manual kedua ukuran pada lintasan, siklus, dan graf kecil dengan jembatan.
2. Implementasikan pencarian melebar (BFS) untuk memperoleh jarak dan komponen sebelum serta sesudah setiap penghapusan.
3. Validasi hasil terhadap analisis manual dan sifat jembatan; normalisasi ukuran bila membandingkan graf berbeda ukuran, tanpa mencampur dua ukuran.
4. Bandingkan sebaran dampak, sisi berperingkat tinggi, dan pola antar kelas; simpan generator dan seed jika memakai graf acak.

## Data dan Perangkat

- **Jenis dan sumber data:** graf sintetis berupa kelas graf yang dibentuk secara deterministik.
- **Perangkat:** Python dan pustaka graf opsional; BFS dapat diimplementasikan sendiri.
- **Kendala akses/etika:** tidak memerlukan data dunia nyata atau data pribadi.

## Prasyarat

Teori graf dasar, jembatan, lintasan terpendek, BFS, serta pemrograman dasar.

## Luaran Minimum

Peta dampak tiap sisi, analisis pada tiga kelas graf atau lebih, serta verifikasi dengan kasus kecil. Penelitian dianggap menjawab pertanyaan jika seluruh prosedur dan hasil pemeriksaan terdokumentasi, termasuk temuan yang tidak mendukung dugaan awal.

## Potensi Temuan

- Terdapat kemungkinan sisi bukan jembatan dengan penambahan jarak relatif besar.
- Jika pola dampak tidak konsisten antar kelas, perbedaan topologi tersebut tetap menjadi hasil analisis.
- Opsional: kembangkan ukuran gabungan setelah dua ukuran dasar dipahami.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Kelayakan untuk S1

Cakupan penghapusan tunggal dan graf berskala kecil memungkinkan verifikasi manual sekaligus eksperimen terstruktur. Tidak diperlukan teorema umum atau data jaringan besar. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika kualitas hasil dan penulisan mendukung, bukan syarat atau jaminan.

## Bacaan Awal

Literatur spesifik untuk ide ini belum ditelaah. Kata kunci: edge deletion graph vulnerability, bridge, shortest path distance, network robustness. Verifikasi definisi dan metode sebelum penelitian dimulai; tidak ada klaim kebaruan pada tahap ini.

## Pertanyaan Terbuka

Apakah ukuran jarak perlu dinormalisasi terhadap banyak pasangan yang tetap terhubung? Tetapkan sebelum membandingkan graf berbeda ukuran.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Judul dipertegas: kata "Analisis" dihapus agar judul langsung menyebut objek dan sifat yang dikaji.
