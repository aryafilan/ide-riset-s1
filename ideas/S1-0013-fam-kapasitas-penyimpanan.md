# Kapasitas Penyimpanan Efektif pada Fuzzy Associative Memory Max-Min

| Metadata | Nilai |
| --- | --- |
| ID | S1-0013 |
| Bidang utama | fuzzy |
| Bidang terkait | Tidak ada |
| Tingkat kesulitan | menengah |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-22 |

## Sekilas

- **Masalah:** Satu matriks FAM max-min dapat menampung berapa pun pasangan pola, tetapi penambahan pola menimbulkan interferensi, sehingga perlu dibedakan antara pola yang sekadar dimasukkan dan pola yang masih dapat dipanggil dengan galat kecil.
- **Kontribusi:** Definisi kapasitas efektif yang terukur menurut ambang galat, kurva galat terhadap jumlah pola, dan penjelasan interferensi melalui struktur matriks.
- **Penerapan:** Perangkat bermemori terbatas, basis pengetahuan sistem pakar, pengenalan rambu, sistem absensi, dan analogi interferensi memori.
- **Ruang eksplorasi:** Kepadatan pola, dimensi input, urutan penambahan, operator lain, dan pola lama yang paling terdampak.

## Masalah Penelitian

Satu matriks FAM menyimpan banyak pasangan pola dengan mengambil maksimum dari kontribusi setiap pasangan. Secara fisik, pasangan baru selalu dapat ditambahkan karena ukuran matriks tidak berubah. Yang hilang adalah ketepatan: kontribusi pasangan yang berbeda dapat saling menutupi. Pada contoh di bagian Bekal Teori, pola pertama dipanggil sempurna ketika disimpan sendirian, tetapi galatnya melonjak menjadi 0.5 setelah satu pasangan lain ditambahkan.

Masalahnya adalah mendefinisikan kapasitas secara operasional, yaitu berapa banyak pola yang masih dapat dipanggil dengan mutu yang dapat diterima, dan memahami sifat pola apa yang membuat kapasitas itu cepat habis. Kapasitas yang dikaji berlaku untuk model, data, dan ambang galat tertentu, bukan kapasitas universal.

## Mengapa Masalah Ini Penting?

Ukuran matriks yang tetap tidak berarti jumlah asosiasi yang dapat dipanggil akurat juga tetap. Definisi kapasitas efektif memungkinkan evaluasi terukur pada model penyimpanan tertentu tanpa membuat klaim tentang semua jenis FAM.

## Contoh Penerapan

Kapasitas efektif menjawab pertanyaan praktis: berapa banyak pola yang aman disimpan dalam satu memori sebelum pola-pola itu saling mengganggu.

- **Perangkat dengan memori terbatas** — Sistem pengenal pola pada mikrokontroler menyimpan satu matriks tetap; kapasitas efektif menentukan berapa kelas yang dapat dikenali dengan andal.
- **Basis pengetahuan sistem pakar** — Setiap aturan baru menambah asosiasi. Mengetahui kapan aturan mulai saling menutupi membantu memutuskan kapan basis pengetahuan perlu dipecah.
- **Pengenalan rambu atau simbol** — Menambah jenis rambu yang dikenali menambah pasangan pola; kurva galat menunjukkan batas jumlah rambu sebelum pengenalan memburuk.
- **Sistem absensi berbasis pola sederhana** — Setiap peserta baru menambah pola tersimpan; kapasitas efektif menunjukkan kapan memori perlu diperbesar atau dirancang ulang.
- **Analogi interferensi memori** — Fenomena lupa karena informasi baru menutupi yang lama dapat diperagakan secara terukur sebagai bahan pengajaran.

Penerapan di atas menggambarkan motivasi. Penelitian S1 ini bekerja pada model matematis dan data terkontrol; penerapan pada sistem nyata memerlukan data dan validasi tersendiri.

## Kontribusi yang Diharapkan

- Definisi kapasitas efektif $K^*$ untuk model, data, dan ambang $\tau$ tertentu, beserta cara melaporkannya bila memori masih lulus pada batas rentang uji.
- Kurva galat maksimum $E_K$ dan sebaran $K^*$ untuk beberapa kondisi tumpang tindih dan kepadatan pola.
- Penjelasan interferensi: elemen matriks yang naik dan pola lama yang terdampak.
- Kontrol program memakai sifat yang dapat diturunkan sendiri: pada input normal dan urutan bersarang, $E_K$ tidak pernah turun.

Sifat monoton pada butir terakhir adalah alat pemeriksaan; kontribusi utamanya adalah besarnya peningkatan galat dan struktur yang menyebabkannya.

## Usulan Rumusan Masalah

Setiap pertanyaan berikut dapat menjadi fokus satu skripsi. Mahasiswa memilih satu, lalu menyempitkannya bersama pembimbing.

1. Bagaimana galat maksimum recall FAM max-min berkembang ketika pasangan pola ditambahkan satu per satu?
2. Bagaimana tingkat tumpang tindih dan kepadatan pola memengaruhi kapasitas efektif $K^*$?
3. Seberapa peka kapasitas efektif terhadap pilihan ambang galat $\tau$?
4. Pada data pengenalan rambu atau simbol yang nyata, berapa kelas yang dapat dikenali dengan andal oleh satu matriks memori?
5. Apakah urutan penambahan pola mengubah kapasitas efektif?
6. Apakah FAM max-product menyimpan lebih banyak pola sebelum melewati ambang galat?

## Arah Eksplorasi

Cabang berikut dikerjakan setelah pertanyaan pilihan terjawab; mahasiswa cukup memilih satu atau dua.

- **Kepadatan pola** — Apakah pola jarang (sedikit komponen bernilai tinggi) menghasilkan kapasitas lebih besar daripada pola rapat? Yang divariasikan: proporsi komponen bernilai positif.
- **Dimensi input** — Bagaimana kapasitas efektif berubah ketika dimensi input diperbesar dengan skema pembentukan pola yang sama? Yang divariasikan: dimensi $n$.
- **Urutan penambahan** — Untuk himpunan pasangan yang sama, apakah urutan penambahan mengubah $K^*$? Yang divariasikan: permutasi urutan latih.
- **Operator lain** — Apakah FAM max-product menyimpan lebih banyak pola sebelum melewati ambang? Kaitkan dengan [S1-0012](S1-0012-fam-pengaruh-t-norm.md). Yang divariasikan: t-norm.
- **Pola yang paling terdampak** — Pola lama mana yang pertama kali gagal, dan apakah dapat diprediksi dari pasangan yang ditambahkan? Kaitkan dengan [S1-0015](S1-0015-fam-stabilitas-penambahan-pola.md). Yang divariasikan: pasangan baru.

## Objek Penelitian

- **Objek matematika:** FAM heteroasosiatif max-min dengan satu matriks berukuran tetap dan jumlah pasangan latih bertambah.
- **Input/kondisi:** pasangan pola latih dan input recall.
- **Fokus analisis:** Jumlah asosiasi $K$ dalam awalan urutan latih; ukuran matriks dan aturan encoding/recall tetap dalam satu percobaan.
- **Keluaran:** Galat recall bersih bagi semua pola yang disimpan, kapasitas efektif menurut ambang, dan pengaruh bentuk pola.

## Bekal Teori

### Mengenal FAM dari Dasar

Fuzzy Associative Memory (FAM) adalah model yang menyimpan pasangan pola. Pola direpresentasikan sebagai vektor fuzzy: $a^r\in[0,1]^n$ adalah input ke-$r$, sedangkan $b^r\in[0,1]^m$ adalah target output-nya. Heteroasosiatif berarti target dapat berbeda dari input dan kedua dimensi tidak harus sama. Angka 0 hingga 1 menyatakan derajat keanggotaan, bukan peluang. Misalkan terdapat $K$ pasangan. Untuk suatu t-norm $T$ (operasi irisan fuzzy), matriks memori berukuran $m\times n$ dibangun dan dibaca dengan

$$
w_{ij}=\max_{1\le r\le K}T(b_i^r,a_j^r),\qquad
F_W(x)_i=\max_{1\le j\le n}T(w_{ij},x_j).
$$

Proses membentuk matriks disebut encoding, sedangkan proses memperoleh keluaran disebut recall. Pada FAM max-min, $T(u,v)=\min(u,v)$. Model max-product memakai $T(u,v)=uv$. Untuk mengukur perbedaan dua vektor berdimensi $d$, gunakan $\operatorname{MAE}(y,z)=\frac1d\sum_{i=1}^d |y_i-z_i|$. MAE bernilai nol tepat ketika seluruh komponennya sama.

### Contoh Numerik

Simpan $a^1=(1,0)$ dan $b^1=(1,0)$: recall pola pertama adalah $(1,0)$. Tambahkan $a^2=(1,1)$ dan $b^2=(0,1)$. Matriks baru $W=\begin{pmatrix}1&0\\1&1\end{pmatrix}$; recall pada $a^1$ menjadi $(1,1)$, tidak lagi sama dengan target. Dengan ambang MAE 0.1, memori satu asosiasi lulus, tetapi memori dua asosiasi gagal karena galat pola pertama 0.5. Ini contoh interferensi, bukan kapasitas universal.

## Ruang Lingkup

- Gunakan input latih normal, output fuzzy, dimensi misalnya input 10 dan output 5; variasikan $K$ antara 1 dan 30.
- Bentuk himpunan latih bersarang: $K$ berikutnya menambahkan satu pasangan, tanpa menghapus pola sebelumnya.
- Evaluasi recall pada semua input bersih; fokus bukan generalisasi ke data tak dikenal atau kapasitas arsitektur FAM lain.

## Arah Metode

1. Verifikasi kasus satu pasangan dan contoh interferensi dua pasangan secara manual.
2. Buat beberapa urutan pasangan sintetis dengan pemilihan indeks puncak serta kepadatan nilai positif yang terkontrol. Jaga target sama pada perbandingan skenario jika memungkinkan.
3. Untuk tiap $K$, bentuk matriks $W^{(K)}$ dan hitung MAE tiap pola. Definisikan $E_K=\max_{r\le K}\operatorname{MAE}(F_W(a^r),b^r)$. Tetapkan $K^*$ sebagai $K$ terbesar dalam rentang uji dengan $E_K\le\tau$ (0 jika tidak ada). Misalnya gunakan $\tau=0.1$ dan cek sensitivitas pada 0.05 dan 0.2.
4. Ulangi dengan seed tercatat, misalnya 30 urutan latih per kondisi; laporkan kurva $E_K$, median dan rentang $K^*$, dan kasus jika masih lulus pada batas $K$ maksimum (kapasitas di luar batas belum diketahui).
5. Gunakan fakta bahwa pada input normal, recall memuat paling sedikit kontribusi pola sendiri sehingga tidak lebih rendah dari target, dan $W$ hanya meningkat ketika pola ditambah. Karena itu $E_K$ tidak turun pada urutan bersarang; selidiki besarnya peningkatan dan struktur yang menyebabkan interferensi.

## Data dan Perangkat

- **Jenis dan sumber data:** Pola sintetis dengan dimensi, kepadatan, dan puncak yang dapat dikendalikan. Simpan urutan latih dan seed; tidak perlu dataset luar.
- **Perangkat:** Python (NumPy dan Matplotlib) atau implementasi operasi langsung; spreadsheet untuk menghitung contoh kecil.
- **Keterulangan:** simpan parameter, pola, skrip, seed dan hasil mentah; cek hasil komputasi terhadap contoh manual.

## Potensi Temuan

- Pola dengan komponen input yang banyak bertumpang tindih dapat lebih cepat menimbulkan interferensi, terutama jika target berbeda.
- Bila kapasitas tidak banyak berbeda antar kondisi, jelaskan apakah desain target, ambang, atau ukuran pola yang membatasi perbedaan.

Potensi hasil di atas bukan temuan penelitian yang telah diverifikasi; contoh numerik hanya ilustrasi.

## Ide Terkait

- [S1-0011 — Ketahanan FAM terhadap gangguan](S1-0011-fam-ketahanan-gangguan.md): memori yang mendekati kapasitas diduga lebih rentan gangguan.
- [S1-0012 — Pengaruh pilihan t-norm](S1-0012-fam-pengaruh-t-norm.md): kapasitas dapat dibandingkan antaroperator.
- [S1-0015 — Stabilitas saat pola baru ditambahkan](S1-0015-fam-stabilitas-penambahan-pola.md): menganalisis dampak satu pembaruan secara lokal.

## Pertanyaan Terbuka

Tentukan ambang utama, rentang $K$, dan definisi tumpang tindih (misalnya rata-rata minimum antarpasangan input); bukan pengukuran kapasitas mutlak.

## Riwayat Revisi

- 2026-12-20 — Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20 — Struktur diperbarui: ringkasan sekilas, masalah penelitian, kontribusi yang diharapkan, subpertanyaan, arah eksplorasi, dan ide terkait dipertegas; pengantar teori dipindahkan ke Bekal Teori.
- 2026-12-20 — Judul dipertegas: kata "Analisis" dihapus agar judul langsung menyebut objek dan sifat yang dikaji.
- 2026-12-20 — Ditambahkan Contoh Penerapan.
- 2026-12-22 — Rumusan masalah tunggal diganti dengan usulan rumusan masalah yang lebih beragam; bagian prasyarat, luaran minimum, kelayakan, dan bacaan awal dihapus.
