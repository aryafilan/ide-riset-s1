# Dampak Penghapusan Satu Sisi terhadap Jarak dan Konektivitas Graf

| Metadata | Nilai |
| --- | --- |
| ID | S1-0001 |
| Bidang utama | graf |
| Bidang terkait | Tidak ada |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | terbuka |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-22 |

## Sekilas

- **Masalah:** Satu ruas ditutup. Sebagian pasangan titik terputus; pasangan lain harus memutar. Apa yang menentukan besar kedua akibat itu?
- **Penerapan:** Menilai gangguan pada jalan, jaringan komputer, angkutan umum, dan distribusi barang.
- **Ruang eksplorasi:** Letak cabang pada siklus, sisi cadangan, panjang ruas, dan dua sisi yang gagal.

## Masalah Penelitian

Penutupan satu ruas jalan dapat memisahkan dua wilayah. Penutupan ruas lain mungkin tidak memutus hubungan, tetapi membuat perjalanan lebih jauh. Kedua akibat tersebut disebut **pasangan terputus** dan **tambahan jarak**.

Tinjau graf berbentuk persegi dengan satu titik tambahan yang menempel pada satu sudut. Menghapus sisi menuju titik tambahan memutus empat pasangan. Menghapus sisi persegi di dekat sudut tersebut tidak memutus pasangan, tetapi jumlah jarak bertambah empat. Sisi persegi yang lebih jauh hanya menambah jumlah jarak sebesar dua.

Perbedaan itu bukan kebetulan. Sisi yang merupakan jembatan dapat memutus pasangan, tetapi tidak menambah jarak pasangan yang tersisa. Sisi yang bukan jembatan tidak memutus pasangan, tetapi memperpanjang sedikitnya satu jarak.

Masalahnya adalah menentukan besar kedua akibat tersebut dari **letak sisi** dan **susunan cabang** pada suatu keluarga graf.

## Mengapa Masalah Ini Penting?

Jembatan memerlukan perhatian karena putusnya akses. Sisi lain juga penting bila rute penggantinya terlalu panjang. Kedua risiko perlu dilaporkan secara terpisah.

## Contoh Penerapan

Titik mewakili lokasi atau perangkat. Sisi mewakili hubungan langsung.

- **Jalan** — Persimpangan dihubungkan oleh ruas. Hasilnya membantu memilih ruas yang perlu jalur pengganti.
- **Jaringan komputer** — Perangkat dihubungkan oleh sambungan. Hasilnya menunjukkan sambungan yang perlu cadangan.
- **Angkutan umum** — Halte dihubungkan oleh layanan langsung. Hasilnya menunjukkan gangguan akses dan tambahan perpindahan.
- **Distribusi barang** — Gudang dan tujuan dihubungkan oleh rute. Hasilnya membantu menilai putusnya layanan atau panjang rute alternatif.

Penerapan tersebut memerlukan penyesuaian model dan pemeriksaan data nyata. Panjang perjalanan, misalnya, tidak selalu sama dengan banyak ruas.

## Kontribusi yang Diharapkan

- Rumus pasangan terputus pada jembatan dan tambahan jarak pada sisi siklus untuk keluarga graf yang dipilih.
- Penjelasan pengaruh ukuran dan letak cabang terhadap sisi dengan tambahan jarak terbesar.
- Contoh batas atau contoh penyangkal bila pola yang diduga tidak berlaku.

Rumus dasar jembatan sudah dikenal dan menjadi pemeriksaan, bukan klaim temuan baru.

## Usulan Rumusan Masalah

Satu skripsi cukup memilih satu pertanyaan utama.

1. Pada siklus dengan satu cabang berbentuk lintasan, bagaimana ukuran siklus dan cabang menentukan tambahan jarak setelah satu sisi siklus dihapus?
2. Jika dua cabang menempel pada siklus, bagaimana jarak antara kedua cabang mengubah sisi dengan tambahan jarak terbesar?
3. Pada keluarga tersebut, sisi jembatan mana yang memutus pasangan terbanyak? Bagaimana hasilnya bergantung pada ukuran kedua bagian graf?
4. Jika satu sisi cadangan ditambahkan, di mana letaknya agar kerugian terburuk akibat kegagalan satu sisi lama menjadi sekecil mungkin?
5. Apakah sisi siklus dengan sentralitas antara terbesar selalu memberi tambahan jarak terbesar? Jika tidak, berikan contoh penyangkal.
6. Apakah pola yang diperoleh pada keluarga graf tersebut juga muncul pada jaringan jalan kecil dari data terbuka?

## Arah Eksplorasi

- **Bentuk cabang** — Ganti lintasan dengan pohon; variasikan ukuran dan tempat menempelnya.
- **Sisi berbobot** — Ganti banyak ruas dengan panjang perjalanan.
- **Dua sisi gagal** — Periksa akibat gabungan menurut letak kedua sisi.
- **Sisi cadangan** — Cari tambahan satu sisi yang mengurangi kerugian terburuk.

## Objek Penelitian

- **Graf:** sederhana, tak berarah, dan mula-mula terhubung.
- **Kasus utama:** satu siklus dengan satu atau dua cabang berupa lintasan.
- **Input:** ukuran siklus, ukuran dan letak cabang, serta sisi yang dihapus.
- **Keluaran:** banyak pasangan terputus atau total tambahan jarak.

## Bekal Teori

Jarak $d_G(u,v)$ ialah banyak sisi pada lintasan terpendek antara $u$ dan $v$ dalam graf $G$.

Untuk sisi $e$, **pasangan terputus** $A(e)$ menghitung pasangan titik yang menjadi tidak terhubung setelah $e$ dihapus. **Tambahan jarak** $B(e)$ menjumlahkan kenaikan jarak hanya untuk pasangan yang tetap terhubung:
$$
B(e)=\sum_{\substack{\{u,v\}\subseteq V(G)\\u,v\ \text{terhubung dalam }G-e}}
\bigl(d_{G-e}(u,v)-d_G(u,v)\bigr).
$$

Jika $e$ adalah jembatan yang membagi graf menjadi bagian berukuran $a$ dan $b$, maka $A(e)=ab$ dan $B(e)=0$. Jika $e$ bukan jembatan, maka $A(e)=0$ dan $B(e)>0$: jarak kedua ujungnya naik dari satu menjadi sedikitnya dua.

Pada contoh persegi dengan satu titik tambahan, sisi cabang memberi $(A(e),B(e))=(4,0)$. Dua jenis sisi persegi masing-masing memberi $(0,4)$ dan $(0,2)$. Perhitungan ini dapat diperiksa dengan mencatat jarak seluruh pasangan sebelum dan sesudah sisi dihapus.

## Ruang Lingkup

- Pembuktian dimulai dari siklus dengan satu cabang lintasan; dua cabang menjadi perluasan.
- Hanya satu sisi dihapus pada satu waktu. Jaringan nyata dipakai untuk pemeriksaan penerapan.

## Arah Metode

1. Hitung jarak semua pasangan pada graf kecil sebelum dan sesudah setiap sisi dihapus.
2. Pisahkan jembatan dan sisi lain. Periksa hasil awal dengan rumus $A(e)=ab$.
3. Variasikan ukuran dan letak cabang. Rumuskan lalu buktikan pola pada keluarga pilihan.
4. Ulangi perhitungan pada jaringan jalan kecil; laporkan data dan aturan pembentukan graf.

## Data dan Perangkat

- **Graf uji:** dibentuk dari definisi; tidak memerlukan data luar.
- **Data nyata:** ruas dan persimpangan OpenStreetMap pada wilayah kecil.
- **Perangkat:** perhitungan manual, Python, dan NetworkX; OSMnx dapat mengambil data jalan.
- **Penyiapan:** pilih komponen terhubung dan catat cara mengubah ruas paralel menjadi satu sisi.

## Potensi Temuan

Letak cabang mungkin mengubah sisi dengan tambahan jarak terbesar. Beberapa sisi mungkin juga memberi nilai yang sama; syarat kesamaan itu dapat menjadi hasil. Jaringan nyata dapat menunjukkan pola berbeda karena cabangnya lebih rumit.

Pernyataan tersebut merupakan arah pengujian, bukan hasil yang sudah dibuktikan.

## Ide Terkait

- [S1-0004 — Stabilitas Lintasan Terpendek terhadap Perubahan Bobot Satu Sisi](S1-0004-stabilitas-lintasan-bobot.md): mengubah panjang sisi tanpa menghapusnya.
- [S1-0006 — Perubahan Konektivitas Graf Fuzzy akibat Variasi Ambang Keanggotaan Sisi](S1-0006-ambang-konektivitas-graf-fuzzy.md): mengubah himpunan sisi melalui ambang.

## Pertanyaan Terbuka

Pada data jalan, apakah jarak diukur dengan banyak ruas atau panjang ruas? Pilihan tersebut menentukan model yang digunakan.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Judul dipertegas: kata "Analisis" dihapus agar judul langsung menyebut objek dan sifat yang dikaji.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
- 2026-12-22 — Dirumuskan ulang dengan narasi masalah yang lebih runtut, Sekilas, kontribusi, usulan rumusan masalah, arah eksplorasi, contoh numerik, dan pengujian pada jaringan nyata; bagian prasyarat, luaran minimum, kelayakan, dan bacaan awal dihapus.
- 2026-12-22 — Ditulis ulang agar lebih mudah dibaca: kalimat dipendekkan, kedua kerugian diberi nama sejak awal, simbol dipakai setelah dikenalkan, dan usulan rumusan masalah diarahkan ke keluarga graf berparameter.
- 2026-12-22 — Fokus diarahkan pada ukuran dan letak cabang; akibat penghapusan jembatan dan sisi lain dipisahkan secara tegas.
- 2026-12-22 — Sekilas dipadatkan dengan contoh penutupan ruas dan pertanyaan tentang dua akibatnya.
