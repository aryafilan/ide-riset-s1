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
| Diperbarui | 2026-12-22 |

## Sekilas

- **Masalah:** Saat syarat kekuatan hubungan dinaikkan, sisi yang lemah hilang dan jaringan dapat terpecah pada ambang yang berbeda.
- **Penerapan:** Jaringan interaksi, pengelompokan data, kelayakan jalan, dan kerja sama antardaerah.
- **Ruang eksplorasi:** Letak hubungan lemah, nilai keanggotaan yang sama, ukuran komponen, dan pembandingan dengan pohon perentang maksimum.

## Masalah Penelitian

Dalam suatu jaringan, hubungan tidak selalu sama kuat. Hubungan yang hanya sesekali terjadi dapat diabaikan ketika yang dicari adalah kelompok dengan hubungan kuat. Menaikkan batas kekuatan berarti menghapus sisi yang nilainya di bawah batas itu.

Tinjau tiga titik yang dihubungkan berurutan. Sisi pertama mempunyai kekuatan $0.8$ dan sisi kedua $0.4$. Pada batas $0.4$, ketiga titik masih terhubung. Tepat setelah batas melewati $0.4$, satu titik terpisah. Jika beberapa sisi memiliki nilai sama, beberapa perubahan dapat terjadi sekaligus.

Banyaknya sisi yang tersisa belum cukup menjelaskan hasil. Dua jaringan dapat mempunyai nilai sisi yang sama, tetapi letak sisi lemah yang berbeda menghasilkan pemecahan komponen yang berbeda.

Masalahnya adalah menentukan ambang perubahan dan susunan komponen dari letak serta nilai sisi pada keluarga graf yang dipilih.

## Mengapa Masalah Ini Penting?

Satu nilai ambang dapat menyembunyikan perubahan yang terjadi pada ambang lain. Profil seluruh perubahan menunjukkan hubungan mana yang menjaga keterhubungan dan kelompok mana yang tetap bertahan.

## Contoh Penerapan

Derajat keanggotaan sisi mewakili kekuatan atau kelayakan hubungan. Maknanya harus ditetapkan sesuai data.

- **Interaksi daring:** Frekuensi komunikasi dapat membentuk bobot hubungan; perubahan komponen membantu melihat kelompok yang bertahan pada syarat interaksi lebih kuat.
- **Pengelompokan data:** Kemiripan dua objek menjadi bobot sisi; kenaikan ambang memperlihatkan kapan kelompok besar terpecah.
- **Jalan saat musim hujan:** Kelayakan ruas dapat diberi skor; ambang menunjukkan standar kelayakan tertinggi yang masih menyediakan hubungan antarlokasi.
- **Kerja sama antardaerah:** Intensitas kerja sama menjadi bobot hubungan; komponen kecil menunjukkan wilayah yang hanya terhubung melalui hubungan lemah.
- **Jaringan sensor:** Kualitas komunikasi menjadi bobot sisi; pemilihan ambang membantu memeriksa bagian jaringan yang tetap saling terjangkau.

Contoh tersebut memberi motivasi. Penentuan bobot dan kesimpulan pada jaringan nyata memerlukan data serta validasi tersendiri.

## Kontribusi yang Diharapkan

- Profil jumlah dan ukuran komponen sebagai fungsi ambang untuk keluarga graf berparameter.
- Penjelasan pengaruh letak sisi lemah dan nilai sisi yang sama terhadap urutan pemecahan komponen.
- Perbandingan profil penuh dengan satu ambang keterhubungan yang diperoleh dari pohon perentang maksimum.

Fakta bahwa komponen tidak dapat bergabung ketika ambang dinaikkan dipakai sebagai pemeriksaan, bukan temuan baru.

## Usulan Rumusan Masalah

Satu skripsi cukup memilih satu pertanyaan utama.

1. Pada siklus dengan satu atau dua cabang, bagaimana letak sisi bernilai lemah menentukan urutan terpisahnya titik?
2. Jika beberapa sisi memiliki nilai keanggotaan yang sama, berapa komponen yang dapat muncul tepat setelah ambang melewati nilai tersebut?
3. Apakah dua penempatan dari kumpulan nilai sisi yang sama selalu menghasilkan profil komponen yang sama? Jika tidak, kapan keduanya berbeda?
4. Bagaimana ambang tertinggi yang masih menjaga graf terhubung berkaitan dengan pohon perentang maksimum?
5. Pada graf kemiripan dari data terbuka, apakah kelompok yang tampak pada satu ambang tetap bertahan pada ambang yang lebih tinggi?
6. Bagaimana distribusi nilai sisi memengaruhi ukuran komponen terbesar sepanjang perubahan ambang?

## Arah Eksplorasi

- **Nilai sama:** Apa yang terjadi jika beberapa sisi hilang serentak? Yang divariasikan: banyak dan letak sisi dengan nilai sama.
- **Pohon dan siklus:** Bagaimana satu sisi cadangan mengubah profil komponen? Yang divariasikan: ada atau tidaknya siklus.
- **Data nyata:** Apakah pola sintetis tampak pada graf kemiripan atau komunikasi? Yang divariasikan: aturan pembentukan bobot.
- **Keanggotaan titik:** Bagaimana hasil berubah jika titik juga mempunyai keanggotaan berbeda? Yang divariasikan: syarat sebuah titik dipertahankan.

## Objek Penelitian

- **Graf:** sederhana dan tak berarah; seluruh titik mempunyai keanggotaan penuh.
- **Input:** nilai keanggotaan sisi yang simetris serta ambang yang berubah.
- **Kasus utama:** pohon, siklus, dan siklus bercabang dengan bobot terkontrol.
- **Keluaran:** jumlah dan ukuran komponen, titik perubahan, serta ambang keterhubungan penuh.

## Bekal Teori

Misalkan $\mu(e)\in[0,1]$ adalah keanggotaan sisi $e$, sedangkan keanggotaan seluruh titik adalah $1$. Pada ambang $0<\alpha\le1$, graf potongan $G_\alpha$ memuat semua titik dan tepat sisi yang memenuhi $\mu(e)\ge\alpha$.

Ketika $\alpha$ naik, sisi hanya dapat hilang. Karena itu, komponen terhubung dapat tetap atau terpecah, tetapi tidak dapat bergabung. Nilai tepat pada ambang masih mempertahankan sisi yang nilainya sama dengan ambang.

Jika graf dengan semua sisi positif terhubung, ambang terbesar yang masih membuat $G_\alpha$ terhubung adalah nilai sisi terkecil pada suatu pohon perentang maksimum. Fakta dasar ini membantu memeriksa perhitungan; profil ukuran komponen tetap memerlukan informasi lebih banyak.

## Ruang Lingkup

- Keanggotaan titik tetap $1$ dan sisi bernilai nol dianggap tidak ada.
- Ambang positif, graf awal dengan sisi positif terhubung, dan bobot sintetis menjadi inti.
- Kajian tidak mencakup semua definisi konektivitas graf fuzzy atau pilihan t-norm lain.

## Arah Metode

1. Bentuk graf kecil dengan nilai sisi yang jelas dan hitung beberapa potongan secara manual.
2. Urutkan nilai sisi yang berbeda. Hitung komponen tepat pada setiap nilai dan segera setelah melewatinya.
3. Variasikan letak nilai lemah dengan kumpulan nilai dan ukuran graf tetap. Periksa bahwa jumlah komponen tidak menurun.
4. Rumuskan pola pada keluarga graf pilihan dan periksa ambang keterhubungan dengan pohon perentang maksimum.

## Data dan Perangkat

- **Data utama:** graf dan nilai sisi sintetis yang dibentuk dengan aturan serta seed terdokumentasi.
- **Kasus penerapan:** graf kemiripan kecil dari data terbuka; jelaskan cara nilai kemiripan dihitung sebelum menafsirkan komponennya.
- **Perangkat:** Python, DFS/BFS untuk komponen, serta algoritma pohon perentang maksimum.
- **Kendala:** pilihan bobot dapat mengubah profil; hasil sintetis tidak otomatis berlaku pada jaringan nyata.

## Potensi Temuan

Letak hubungan lemah mungkin lebih menentukan daripada banyaknya hubungan lemah. Beberapa sisi dengan nilai sama dapat menghasilkan satu lompatan besar pada profil komponen. Jika dua penempatan memberi profil yang sama, syarat kesamaan itu juga dapat dijelaskan.

Pernyataan tersebut adalah arah pengujian, bukan hasil yang telah dibuktikan.

## Ide Terkait

- [S1-0001: Dampak Penghapusan Satu Sisi terhadap Jarak dan Konektivitas Graf](S1-0001-dampak-penghapusan-sisi.md): menghapus satu sisi tertentu, bukan semua sisi di bawah ambang.

## Pertanyaan Terbuka

Bagaimana nilai keanggotaan sisi dibentuk dari data nyata? Pilihan tersebut perlu ditetapkan sebelum profil komponen ditafsirkan.

## Riwayat Revisi

- 2026-12-20: Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20: Judul dipertegas agar langsung menyebut objek dan sifat yang dikaji.
- 2026-12-20: Ditambahkan Contoh Penerapan.
- 2026-12-22: Usulan rumusan masalah diperluas dan bagian yang tidak lagi dipakai dihapus.
- 2026-12-22: Struktur lengkap ditambahkan dengan contoh ambang, profil komponen, dan pemisahan fakta dasar dari sasaran penelitian.
