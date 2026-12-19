# Distribusi Jarak Pasangan Titik pada Pohon Ulat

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

## Inti Ide

Gagasan usulan awal: mulai dari lintasan sebagai batang utama, kemudian tempelkan daun pada beberapa titik. Banyak daun dan posisi penempelannya dapat diubah. Penelitian membahas dampaknya terhadap distribusi jarak.

## Objek Penelitian

- **Objek matematika:** pohon dengan batang utama lintasan $x_1,\ldots,x_n$; pada $x_i$ ditempelkan $a_i$ daun baru, dengan $a_i$ bilangan bulat tak negatif.
- **Input/kondisi:** panjang batang $n$ dan vektor jumlah daun $(a_1,\ldots,a_n)$.
- **Fokus analisis:** banyak pasangan tak berurutan yang berjarak $k$.
- **Keluaran:** distribusi $N_k$ untuk setiap jarak yang mungkin dan jumlah jarak sebagai ringkasan.

Definisikan $N_k=|\{\{u,v\}:u\ne v,\ d(u,v)=k\}|$. Karena graf yang diteliti merupakan pohon, setiap pasangan mempunyai satu lintasan sederhana. Klasifikasikan pasangan batang–batang, batang–daun, dan daun–daun, termasuk daun yang melekat pada titik batang yang sama.

## Mengapa Masalah Ini Penting?

Dua pohon dengan jumlah titik sama dapat memiliki distribusi jarak yang berbeda. Distribusi ini memberi informasi lebih rinci daripada rata-rata jarak saja.

## Rumusan Masalah

**Pertanyaan utama:** Bagaimana distribusi jumlah dan posisi daun menentukan distribusi jarak pasangan titik pada keluarga pohon tersebut?

## Ruang Lingkup

- Batang utama berupa lintasan dengan daun yang langsung menempel, bukan cabang bertingkat.
- Fokus pada pencacahan pasangan tak berurutan; tidak mencakup optimasi semua jenis pohon.
- Bandingkan beberapa pola dengan banyak titik total tetap.

## Arah Metode

1. Hitung contoh kecil dengan beberapa distribusi daun; klasifikasikan pasangan berdasarkan jenisnya.
2. Turunkan ekspresi jarak setiap jenis pasangan dari posisi pada batang dan jumlah sisi menuju daun.
3. Gunakan pencacahan tersebut untuk menyusun rumus atau algoritma $N_k$; periksa bahwa jumlah seluruh $N_k$ sama dengan $\binom{|V|}{2}$.
4. Verifikasi dengan BFS pada contoh kecil. Bandingkan penempatan daun merata, terkonsentrasi, dan beberapa pola lain dengan jumlah daun tetap.

## Data dan Perangkat

- **Jenis dan sumber data:** tidak memerlukan dataset eksternal; keluarga pohon ditentukan secara matematis.
- **Perangkat:** perhitungan simbolik/manual dan Python opsional.
- **Kendala:** batasi variasi jumlah daun agar interpretasi mudah.

## Prasyarat

Pohon, jarak dalam graf, kombinasi, dan teknik pencacahan berbasis klasifikasi kasus.

## Luaran Minimum

Rumus atau prosedur pencacahan terverifikasi untuk keluarga pohon yang ditetapkan serta beberapa perbandingan struktur. Penelitian dianggap menjawab pertanyaan jika seluruh prosedur dan hasil pemeriksaan terdokumentasi, termasuk temuan yang tidak mendukung dugaan awal.

## Potensi Temuan

- Kontribusi pasangan dengan daun menempel pada titik sama perlu dipisahkan dari pasangan yang menempel pada titik berbeda.
- Pola penempatan daun tertentu mungkin meningkatkan jarak rata-rata meskipun jumlah titik sama.
- Opsional: analisis ekstrem untuk kelas distribusi daun yang lebih sempit.

Potensi di atas merupakan dugaan atau kemungkinan hasil, bukan temuan yang telah diverifikasi.

## Kelayakan untuk S1

Keluarga objek dapat digambar dan pencacahan dapat diturunkan dari struktur lintasan tunggal; formula untuk keluarga terpilih sudah merupakan luaran yang memadai. Artikel setara SINTA 4 dapat menjadi sasaran tambahan jika kualitas hasil dan penulisan mendukung, bukan syarat atau jaminan.

## Bacaan Awal

Literatur spesifik untuk ide ini belum ditelaah. Kata kunci: caterpillar tree distance distribution, distance polynomial, Wiener index caterpillar. Verifikasi definisi dan metode sebelum penelitian dimulai; tidak ada klaim kebaruan pada tahap ini.

## Pertanyaan Terbuka

Tetapkan apakah kasus tanpa daun dan batang dengan satu titik disertakan sebagai kasus batas; dokumentasikan konvensi secara konsisten.

## Riwayat Revisi

- 2026-12-20 — Usulan awal agent atas permintaan pemilik untuk menyusun katalog perdana; siap didiskusikan, belum merupakan judul yang disetujui.
