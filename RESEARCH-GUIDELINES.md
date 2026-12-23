# Panduan Merumuskan Ide Penelitian S1

## Tujuan dan Batas Kualitas

Bank ini mengumpulkan masalah matematika yang layak dijadikan skripsi, bukan daftar judul yang tampak canggih. Sebuah ide yang baik memberi mahasiswa sesuatu yang dapat dipelajari, dianalisis, diuji, dan dijelaskan. Konstruksi masalah dapat sederhana; ketepatan dan kedalaman analisis lebih penting daripada klaim kebaruan.

### Kontribusi yang Realistis

| Jalur | Bentuk Luaran Minimum yang Sah |
| --- | --- |
| Teoretis | Karakterisasi, formula, batas, atau pembuktian untuk kelas objek terbatas; contoh dan contoh penyangkal yang terdokumentasi |
| Eksploratif | Enumerasi sistematis; pola yang teramati dan diuji; dugaan yang diberi batas jelas |
| Komputasional | Implementasi yang dapat dijalankan kembali, validasi hasil, dan analisis pada kasus uji |
| Perbandingan | Dua atau lebih metode pada input dan kondisi yang setara, ukuran evaluasi yang didefinisikan, dan interpretasi hasil |
| Sensitivitas | Pengaruh perubahan parameter atau pilihan metode terhadap keluaran, termasuk skenario stabil dan tidak stabil |
| Aplikatif | Objek dunia nyata yang dimodelkan secara jelas, solusi, dan interpretasi keterbatasan model |

Hasil yang berbeda dari hipotesis awal tetap dapat bernilai. Skripsi tidak harus membuat metode baru. Pengulangan penelitian yang terarah perlu disertai pertanyaan, konteks, analisis, atau kondisi pengujian yang jelas; sekadar menyalin langkah tanpa pemahaman bukan tujuan.

## Menemukan Pertanyaan Inti

Mulai dari objek matematika yang tertentu. Misalnya, suatu kelas graf, konfigurasi kombinatorial, model optimasi, atau metode keputusan fuzzy. Nyatakan apa yang diketahui/ditetapkan sebagai input, apa yang diubah/fokus penelitian, dan apa yang diamati/diturunkan sebagai output.

Satu ide adalah wilayah masalah, bukan satu rumusan skripsi. Karena itu berkas ide memuat **Usulan Rumusan Masalah**: minimal lima pertanyaan yang benar-benar berbeda, masing-masing dapat menjadi fokus satu skripsi, mencakup jalur pembuktian atau eksperimen terkontrol, faktor yang memengaruhi hasil, pengujian pada data atau kasus nyata, dan perbandingan dengan model lain. Mahasiswa memilih satu dan menyempitkannya bersama pembimbing. Judul tetap sementara hingga cakupan dan definisi stabil. Jangan memakai kata **"Analisis"** dalam judul ide atau judul arah pengembangan: kata itu terlalu luas dan ambigu. Judul langsung menyebut objek dan sifat yang dikaji, misalnya "Ketahanan Fuzzy Associative Memory terhadap Gangguan", bukan "Analisis Ketahanan ...". Judul resmi karya terdahulu pada riwayat tetap ditulis sesuai sumber. Judul juga harus memperlihatkan fenomena atau pertanyaan yang memotivasi penelitian, bukan bertumpu pada kelas objek yang sempit. Kelas khusus seperti pohon ulat, graf tangga, atau graf berbentuk tertentu ditempatkan sebagai kasus uji awal pada Objek Penelitian dan Ruang Lingkup, bukan sebagai inti judul. Pengecualian hanya untuk judul resmi karya terdahulu pada riwayat, yang dicantumkan sebagai rujukan.

**Kriteria minat pembimbing.** Bank ide ini hanya memuat ide dengan aplikasi dunia nyata yang jelas dan dapat diujicobakan pada data atau kasus nyata. Kombinatorika tetap termasuk bidang pemilik, tetapi teka-teki pencacahan murni yang menariknya hanya bagi komunitas kombinatorika (misalnya menghitung string biner dengan pola terlarang tanpa konteks penerapan) tidak dicatat. Sebelum mencatat ide, tanyakan: masalah nyata apa yang dijawab, data atau kasus apa yang dapat dipakai untuk mengujinya, dan apakah hasilnya mengubah suatu keputusan.

**Kontribusi harus matematis.** Ide bukan penerapan metode untuk menghasilkan satu keluaran (satu rute, satu jadwal, satu peringkat), karena di situ matematika hanya menjadi alat. Inti ide adalah suatu **keluarga objek matematis dengan parameter**: besaran yang diamati ketika parameter divariasikan, pola yang muncul, lalu rumus, batas, karakterisasi, atau contoh penyangkal yang dibuktikan sejauh mungkin. Komputasi dipakai untuk menjelajah parameter dan menyusun dugaan, bukan sebagai hasil akhir. Data nyata berperan sebagai motivasi dan bahan uji bagi hasil matematis tersebut. Contoh yang sesuai: S1-0013 (kapasitas FAM terhadap tumpang tindih pola) dan S1-0002 (penghematan dominasi terhadap pola sisi pintasan).

### Masalah, Kontribusi, dan Ruang Eksplorasi

Kotak **Sekilas** berfungsi sebagai pengantar: masalah, bidang penerapan, dan ruang eksplorasi, masing-masing satu kalimat, sebelum pengantar teori. Kontribusi tidak dimasukkan ke Sekilas; kontribusi diuraikan di bagian Kontribusi yang Diharapkan.

- **Masalah penelitian** ditulis sebagai gejala konkret, bukan sekadar topik: hasil contoh kecil yang mengejutkan, dua sumber galat yang bercampur, atau sifat yang berlaku pada satu kasus tetapi gagal pada kasus lain. Tutup dengan kalimat "Masalahnya adalah ...".
- **Kontribusi yang diharapkan** menyebut keluaran konkret (prosedur, kurva, karakterisasi, bukti terbatas, katalog kasus gagal) dan membedakannya dari fakta yang sudah diketahui dan hanya dipakai sebagai pemeriksaan. Ini bukan klaim kebaruan.
- **Contoh penerapan** berisi minimal empat (lebih baik lima) narasi dari bidang berbeda. Setiap narasi menerjemahkan objek matematika ke dunia nyata dan menyebut keputusan yang dibantu, misalnya: mengetahui jalur penghubung terpenting dalam jaringan akun membantu mengawasi dan menyisipkan klarifikasi fakta sebelum disinformasi menyeberang ke kelompok lain. Penerapan adalah motivasi, bukan klaim hasil; tutup dengan kalimat bahwa penerapan nyata memerlukan data dan validasi tersendiri.
- **Arah eksplorasi** berisi 3–5 cabang setelah pertanyaan pilihan terjawab; setiap cabang memuat pertanyaan dan variabel yang divariasikan, serta tautan ke ide terkait bila ada. Cabang adalah pilihan, bukan beban wajib.

### Implikasi Per Bidang

- **Graf:** nyatakan kelas graf, berarah/tak berarah, sederhana/tidak, pembobotan jika relevan, parameter yang dicari, dan apakah hasil berlaku umum atau hanya kelas tertentu.
- **Kombinatorika:** nyatakan himpunan atau konfigurasi valid, batas ukuran, aturan pencacahan, serta pembeda antara enumerasi komputasional dan formula teoretis.
- **Optimasi:** nyatakan variabel keputusan, fungsi objektif, kendala, metode pembanding, dan ukuran kualitas solusi. Bedakan solusi layak, terbaik yang ditemukan, dan optimal yang terbukti.
- **Fuzzy:** nyatakan jenis himpunan/representasi fuzzy, metode, operator/parameter, prosedur agregasi/defuzzifikasi jika relevan, dan keluaran keputusan. Jangan menyamakan skor dengan peringkat tanpa menjelaskan aturan perangkingannya.

### Mengapa Penting?

Dua macam alasan cukup berguna: alasan matematis (misalnya memahami kapan suatu sifat berlaku, atau kapan keluaran berubah) dan alasan praktis (misalnya mengetahui keandalan suatu pilihan model). Jangan memaksakan keduanya jika satu saja sudah substantif. Hindari klaim bahwa penelitian penting hanya karena populer.

## Merancang Metode yang Dapat Dilakukan

1. Identifikasi prasyarat: mata kuliah/konsep utama, perangkat lunak, kemampuan pemrograman, dan waktu yang realistis menurut pembimbing.
2. Tentukan skala minimum: contoh kecil yang dapat dihitung manual, kelas objek terbatas, atau dataset simulasi yang terkontrol sebagai awal; besar data ditingkatkan bila perlu.
3. Tetapkan strategi pemeriksaan: verifikasi definisi dan contoh, uji kasus batas, atau pembanding sederhana/hasil manual sebelum menarik kesimpulan.
4. Jika menggunakan data, tentukan sumber (nyata terbuka, primer dengan izin, sintetis, atau belum dikonfirmasi), unit analisis, cara pembentukan data, dan keterbatasan. Jangan mewajibkan akses berbayar atau perangkat keras khusus sebagai kondisi dasar.
5. Tetapkan luaran minimum sebelum luaran tambahan. Luaran dapat berupa bukti terbatas, tabel hasil, visualisasi dan interpretasi, perangkat lunak, atau analisis sensitivitas. Tentukan apa yang sudah cukup untuk menjawab pertanyaan utama, meskipun dugaan tidak terbukti.
6. Bila terlalu luas, batasi kelas objek, jumlah metode, parameter, atau kasus data. Perluasan adalah opsi, bukan syarat.

Untuk eksperimen: gunakan input dan kondisi yang adil, seed yang terekam untuk simulasi, ukuran evaluasi yang tepat, data/skrip yang dapat digunakan ulang bila diizinkan, serta pemeriksaan kesalahan. Jangan menyamakan korelasi dengan sebab-akibat atau waktu komputasi dengan bukti kompleksitas teoretis. Untuk bukti: nyatakan asumsi dan kuantor; contoh tidak membuktikan klaim umum.

## Kriteria Kelayakan

Kriteria berikut dipakai untuk mengkalibrasi ide secara internal. Hasilnya tidak ditulis sebagai bagian tersendiri di berkas ide (bagian Prasyarat, Luaran Minimum, Kelayakan untuk S1, dan Bacaan Awal sudah dihapus dari template). Sumber yang dapat dipertimbangkan dicantumkan di bagian opsional Referensi.

| Pertanyaan | Lulus Jika |
| --- | --- |
| Objek | Objek dan terminologi inti dapat ditentukan. |
| Masalah | Ada pertanyaan yang tidak sekadar "menerapkan metode". |
| Prasyarat | Dapat dipelajari mahasiswa S1 dengan bimbingan. |
| Data | Akses/alternatif yang realistis tersedia, atau tidak diperlukan. |
| Metode | Langkah utama dapat dijelaskan dan kondisi keberhasilannya diketahui. |
| Evaluasi | Hasil dapat diperiksa atau dinilai memakai kriteria yang relevan. |
| Cakupan | Ada luaran minimum mandiri; keberhasilan bukan bergantung pada penemuan besar. |
| Etika | Pengumpulan, pemrosesan, dan publikasi data dapat dilakukan secara sah dan bertanggung jawab. |

Kelayakan dinilai kualitatif: **dasar** (konsep pokok dan pekerjaan terarah), **menengah** (beberapa analisis/metode atau komputasi), **lanjut** (tantangan lebih tinggi namun tetap dapat dibatasi untuk mahasiswa S1). Tingkat lanjut tidak boleh menjadi default.

## Literatur, Kebaruan, dan Publikasi

Tinjauan literatur awal dipakai untuk memahami definisi, metode, dan penelitian sejenis, bukan memaksa klaim novelty. Daftar bacaan boleh belum lengkap pada tahap ide. Cantumkan status pustaka dan kata kunci pencarian bila belum diperiksa; rujukan yang dimuat harus benar-benar tersedia dan identitasnya dapat diverifikasi. Tidak menemukan artikel dalam suatu pencarian tidak membuktikan kebaruan.

Sasaran opsional: artikel pada jurnal setara **SINTA 4**, bergantung pada kualitas hasil, relevansi jurnal, ketentuan institusi, dan penilaian editorial. Status indeks jurnal dan keputusan penerimaan tidak dijamin. Jangan menaikkan standar menjadi Scopus/Q1, disertasi, atau kontribusi mayor kecuali pemilik secara eksplisit mengubah mandat untuk proyek tertentu.

## Status Ide

- `draft` — gagasan awal sudah tercatat, tetapi definisi, data, atau metode masih perlu dipertegas.
- `ready` — gagasan cukup jelas dan realistis untuk dibaca/didiskusikan mahasiswa bersama pembimbing. Bukan persetujuan judul atau hasil penelitian.
- `archived` — dipertahankan sebagai jejak, tetapi tidak direkomendasikan untuk pilihan aktif. Catat alasan.

Status bukan nilai kualitas mahasiswa atau klaim novelty. Bila suatu ide belum memiliki data nyata, simulasi dapat menjadi desain alternatif yang sah jika sesuai tujuan, sambil menjelaskan batas generalisasinya.
