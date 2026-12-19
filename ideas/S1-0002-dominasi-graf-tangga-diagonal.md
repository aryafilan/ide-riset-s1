# Eksplorasi Bilangan Dominasi pada Graf Tangga dengan Penambahan Sisi Diagonal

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

## Inti Ide

Gagasan usulan awal: graf tangga merupakan keluarga graf teratur yang mudah digambar. Penambahan sisi diagonal satu arah pada petak-petak tertentu memberikan variasi struktur yang dapat dipelajari tanpa menangani semua graf.

## Objek Penelitian

- **Objek matematika:** graf dengan titik $u_1,\ldots,u_n$ dan $v_1,\ldots,v_n$, sisi horizontal serta sisi vertikal $u_iv_i$.
- **Input/kondisi:** $n$ kolom, dengan pola tanpa diagonal, diagonal $u_iv_{i+1}$ untuk semua $1\le i<n$, atau hanya untuk $i$ ganjil.
- **Fokus analisis:** bilangan dominasi dan susunan titik pada himpunan dominasi minimum.
- **Keluaran:** nilai eksak kecil, batas, konstruksi, dan pola yang dapat diperiksa.

Himpunan dominasi $D\subseteq V$ adalah himpunan titik sehingga setiap titik berada dalam $D$ atau bertetangga dengan sedikitnya satu titik di $D$. Bilangan dominasi $\gamma(G)$ adalah ukuran minimum himpunan tersebut.

## Mengapa Masalah Ini Penting?

Penambahan sisi memungkinkan cakupan titik yang berbeda. Penelitian menghubungkan struktur graf dengan efisiensi pemilihan titik dominasi.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana pola penambahan diagonal memengaruhi bilangan dominasi pada graf tangga?

## Ruang Lingkup

- Tiga pola diagonal tetap, bukan kombinasi diagonal sembarang.
- Nilai eksak untuk ukuran kecil; formula umum hanya jika dapat dibuktikan.
- Graf sederhana tak berarah tanpa bobot.

## Arah Metode

1. Gambar graf untuk beberapa nilai $n$ dan tentukan himpunan dominasi secara manual.
2. Enumerasi himpunan titik menurut ukuran hingga ditemukan himpunan dominasi, mulai dari $n$ kecil agar komputasi terkontrol.
3. Susun konstruksi dominasi berulang untuk memperoleh batas atas dan gunakan cakupan maksimum suatu titik untuk memperoleh batas bawah yang sah.
4. Bandingkan kedua batas dengan nilai eksak. Nyatakan pola sebagai dugaan apabila pembuktian belum lengkap. Uji khusus nilai awal dan sisa pembagian periodik.

## Data dan Perangkat

- **Jenis dan sumber data:** tidak memerlukan dataset eksternal; objek dibentuk dari definisi.
- **Perangkat:** kertas, Python untuk enumerasi, dan visualisasi graf opsional.
- **Kendala:** pencarian eksak dapat meningkat cepat; batasi nilai $n$.

## Prasyarat

Himpunan, kombinatorika dasar, teori graf, dominasi, dan teknik pembuktian dasar. Kemampuan Python membantu tetapi bukan syarat mutlak.

## Luaran Minimum

Definisi keluarga graf, bilangan dominasi eksak untuk ukuran kecil, konstruksi himpunan dominasi, dan batas yang terbukti. Penelitian dianggap menjawab pertanyaan jika seluruh prosedur dan hasil pemeriksaan terdokumentasi, termasuk temuan yang tidak mendukung dugaan awal.

## Potensi Temuan

- Penambahan sisi dapat membuat ukuran himpunan dominasi menurun atau tetap.
- Pola periodik mungkin muncul, tetapi tidak boleh dianggap sebagai teorema dari nilai eksak kecil saja.
- Opsional: selidiki pola diagonal lain setelah tiga pola dasar selesai.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Kelayakan untuk S1

Skripsi dapat selesai melalui konstruksi, batas, dan nilai eksak pada rentang terbatas tanpa harus menemukan formula tertutup untuk seluruh $n$. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika kualitas hasil dan penulisan mendukung, bukan syarat atau jaminan.

## Bacaan Awal

Literatur spesifik untuk ide ini belum ditelaah. Kata kunci: domination number ladder graph, domination triangulated ladder, minimum dominating set. Verifikasi definisi dan metode sebelum penelitian dimulai; tidak ada klaim kebaruan pada tahap ini.

## Pertanyaan Terbuka

Pilih batas maksimum $n$ untuk enumerasi setelah uji waktu awal; pisahkan hasil eksak dan dugaan secara tegas.

## Riwayat Revisi

- 2026-12-20 — Usulan awal agent atas permintaan pemilik untuk menyusun katalog perdana; siap didiskusikan, belum merupakan judul yang disetujui.
