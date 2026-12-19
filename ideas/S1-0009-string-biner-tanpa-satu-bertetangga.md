# Pencacahan String Biner Tanpa Dua Angka Satu Bertetangga pada Susunan Linear dan Melingkar

| Metadata | Nilai |
| --- | --- |
| ID | S1-0009 |
| Bidang utama | kombinatorika |
| Bidang terkait | Tidak ada |
| Tingkat kesulitan | dasar |
| Status | ready |
| Data | tidak-diperlukan |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-20 |

## Inti Ide

Gagasan usulan awal: memilih $k$ posisi pada string biner agar tidak ada dua angka satu bertetangga. Dalam susunan melingkar, posisi pertama dan terakhir juga dihitung bertetangga. Penelitian menguraikan bagaimana kondisi batas mengubah pencacahan.

## Objek Penelitian

- **Objek matematika:** string biner panjang $n$ dengan label posisi $1,\ldots,n$ dan tepat $k$ angka satu.
- **Input/kondisi:** $n\ge2$ dan $0\le k\le n$, dengan dua aturan ketetanggaan.
- **Fokus analisis:** banyak konfigurasi sah pada model linear dan melingkar.
- **Keluaran:** formula atau rekurensi, syarat kelayakan, dan pembuktian hubungan antara kedua model.

Pada model linear, hanya posisi berurutan yang bertetangga. Pada model melingkar, posisi $n$ dan 1 juga bertetangga. Posisi berlabel sehingga rotasi suatu konfigurasi dihitung berbeda jika string berbeda; penelitian tidak menghitung kelas ekuivalensi rotasi.

## Mengapa Masalah Ini Penting?

Penutupan susunan linear menjadi lingkaran mengubah kondisi batas. Masalah memberi latihan pencacahan, pemodelan kasus, dan rekurensi.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana kondisi ketetanggaan melingkar mengubah banyak string biner yang sah dengan tepat $k$ angka satu dibandingkan kondisi linear?

## Ruang Lingkup

- Posisi berlabel; bukan masalah necklace yang mengidentifikasi rotasi.
- Larangan hanya untuk pasangan angka satu bertetangga.
- Sertakan $k=0$, $k=1$, batas maksimum yang memungkinkan, dan nilai $n$ kecil.

## Arah Metode

1. Enumerasi manual string pendek untuk memahami batas dan pola.
2. Untuk model linear, pilih pendekatan pemisah atau rekurensi berdasarkan simbol terakhir; definisikan kondisi awal.
3. Untuk model melingkar, pisahkan kasus posisi pertama 0 atau 1 dan turunkan masalah linear berukuran lebih kecil dengan kondisi ujung yang sesuai.
4. Buktikan rumus atau rekurensi, lalu validasi melalui enumerasi bitmask pada ukuran kecil. Bandingkan rasio atau selisih jumlah pada beberapa $n,k$ tanpa mengklaim pola umum yang belum dibuktikan.

## Data dan Perangkat

- **Jenis dan sumber data:** tidak memerlukan data eksternal; hasil enumerasi berasal dari definisi.
- **Perangkat:** perhitungan manual dan Python opsional untuk validasi.
- **Kendala:** enumerasi eksponensial dibatasi pada ukuran kecil.

## Prasyarat

Kombinasi, relasi rekurensi, pemisahan kasus, serta pembuktian kombinatorial dasar.

## Luaran Minimum

Formula atau rekurensi untuk kedua model, pembuktian, dan verifikasi enumerasi ukuran kecil. Penelitian dianggap menjawab pertanyaan jika seluruh prosedur dan hasil pemeriksaan terdokumentasi, termasuk temuan yang tidak mendukung dugaan awal.

## Potensi Temuan

- Syarat ujung pada model melingkar dapat mengurangi konfigurasi sah dibandingkan model linear.
- Kasus batas mengungkap kapan perbedaan menghilang atau menjadi besar.
- Opsional: ubah larangan menjadi jarak minimum dua atau tiga posisi antar angka satu setelah kasus awal selesai.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Kelayakan untuk S1

Pertanyaan hanya melibatkan dua aturan ketetanggaan dan pencacahan. Cocok untuk mahasiswa yang ingin skripsi teoretis dengan validasi komputasional sederhana; hasil dikenal pun dapat dipelajari dan dibuktikan secara mandiri. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika kualitas hasil dan penulisan mendukung, bukan syarat atau jaminan.

## Bacaan Awal

Literatur spesifik untuk ide ini belum ditelaah. Kata kunci: binary strings no consecutive ones fixed weight, independent sets path cycle, combinatorial recurrence. Verifikasi definisi dan metode sebelum penelitian dimulai; tidak ada klaim kebaruan pada tahap ini.

## Pertanyaan Terbuka

Gunakan posisi berlabel pada seluruh bagian. Jika ingin mengidentifikasi rotasi, jadikan pengembangan terpisah.

## Riwayat Revisi

- 2026-12-20 — Usulan awal agent atas permintaan pemilik untuk menyusun katalog perdana; siap didiskusikan, belum merupakan judul yang disetujui.
