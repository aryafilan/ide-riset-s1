# Pengaruh Urutan Titik terhadap Jumlah Warna pada Pewarnaan Greedy

| Metadata | Nilai |
| --- | --- |
| ID | S1-0003 |
| Bidang utama | graf |
| Bidang terkait | optimasi |
| Tingkat kesulitan | dasar |
| Status | ready |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-22 |

## Sekilas

- **Masalah:** Graf dan aturan greedy dapat tetap sama, tetapi jumlah warna berubah hanya karena urutan titiknya berbeda.
- **Penerapan:** Penjadwalan ujian, pembagian frekuensi, alokasi ruang, pengaturan lalu lintas, dan register komputer.
- **Ruang eksplorasi:** Kelas graf, aturan urutan, pemecahan ikatan, dan jarak hasil greedy dari pewarnaan terbaik.

## Masalah Penelitian

Pewarnaan graf memberi warna berbeda kepada titik yang bertetangga. Greedy mengerjakan titik satu per satu dan selalu memakai warna terkecil yang masih tersedia. Cara tersebut mudah, tetapi hasilnya bergantung pada urutan.

Pada lintasan dengan empat titik, urutan dari satu ujung ke ujung lain memakai dua warna. Jika kedua ujung dikerjakan lebih dulu, lalu dua titik tengah dari kiri ke kanan, greedy memakai tiga warna. Grafnya tidak berubah; yang berubah hanya urutannya.

Contoh tersebut menimbulkan pertanyaan yang lebih dalam daripada memilih satu urutan pemenang pada satu graf. Perlu diketahui ciri graf dan ciri urutan yang membuat warna tambahan muncul.

Masalahnya adalah menjelaskan kapan urutan mengubah jumlah warna greedy dan seberapa jauh hasilnya dari jumlah warna minimum pada keluarga graf yang dipilih.

## Mengapa Masalah Ini Penting?

Satu warna dapat mewakili satu slot atau satu sumber daya. Jika urutan yang kurang tepat menambah warna, sumber daya tambahan dapat terpakai meskipun konfliknya sama.

## Contoh Penerapan

Dua kegiatan yang bertentangan dihubungkan oleh sisi. Keduanya harus mendapat warna berbeda.

- **Penjadwalan ujian:** Mata kuliah yang diambil mahasiswa yang sama tidak dapat diuji bersamaan; warna mewakili slot ujian.
- **Frekuensi pemancar:** Pemancar yang saling mengganggu memerlukan frekuensi berbeda; warna mewakili kanal frekuensi.
- **Alokasi ruang:** Kegiatan yang berlangsung bersamaan tidak dapat memakai ruang yang sama; warna mewakili ruang.
- **Lampu lalu lintas:** Arus yang saling berpotongan tidak dapat hijau bersamaan; warna mewakili fase.
- **Register komputer:** Variabel yang aktif bersamaan tidak dapat memakai register yang sama; warna mewakili register.

Contoh tersebut memberi motivasi. Graf konflik pada kasus nyata perlu dibentuk dan diperiksa sebelum hasil algoritma ditafsirkan.

## Kontribusi yang Diharapkan

- Karakterisasi atau batas jumlah warna greedy untuk beberapa aturan urutan pada keluarga graf berparameter.
- Contoh terstruktur ketika dua aturan urutan memberi hasil berbeda, beserta penjelasan penyebabnya.
- Eksperimen berpasangan pada graf yang sama dengan pembanding warna minimum untuk ukuran kecil.

Contoh lintasan empat titik menunjukkan gejala dasar. Kontribusi penelitian terletak pada pola yang berlaku untuk keluarga graf, bukan pada contoh tunggal.

## Usulan Rumusan Masalah

Satu skripsi cukup memilih satu pertanyaan utama.

1. Pada lintasan dengan banyak titik yang bervariasi, urutan seperti apa yang membuat greedy memakai warna lebih banyak daripada minimum?
2. Apakah urutan derajat menurun selalu lebih baik daripada urutan derajat menaik pada pohon atau graf bipartit tertentu?
3. Bagaimana kepadatan graf memengaruhi sebaran jumlah warna dari berbagai urutan acak?
4. Seberapa jauh hasil greedy dari minimum pada graf kecil, dan apakah selisih itu bergantung pada struktur graf?
5. Pada graf konflik jadwal ujian yang diperoleh secara sah, berapa perubahan jumlah slot ketika aturan urutan diganti?
6. Bagaimana aturan pemecahan ikatan di antara titik berderajat sama mengubah hasil?

## Arah Eksplorasi

- **Urutan lokal:** Apakah memilih titik berdasarkan tetangga yang sudah berwarna lebih baik daripada derajat awal? Yang divariasikan: aturan pemilihan berikutnya.
- **Kelas graf:** Apakah selisih hasil tetap muncul pada pohon bercabang atau graf kisi? Yang divariasikan: struktur dan ukuran graf.
- **Kasus nyata:** Apakah pola pada graf sintetis tampak pada graf konflik jadwal? Yang divariasikan: bentuk dan kepadatan data.
- **Pewarnaan sisi:** Apakah pengaruh urutan serupa bila yang diberi warna adalah sisi? Yang divariasikan: objek pewarnaan.

## Objek Penelitian

- **Objek:** graf sederhana tak berarah dan pewarnaan titik yang sah.
- **Input:** graf yang sama untuk setiap strategi, urutan titik, dan aturan ikatan yang ditetapkan.
- **Pembanding:** jumlah warna minimum pada graf kecil.
- **Keluaran:** jumlah warna greedy, selisih dari minimum bila diketahui, dan sebaran hasil urutan acak.

## Bekal Teori

Pewarnaan sah memberi warna berbeda kepada dua titik yang bertetangga. Bilangan kromatik $\chi(G)$ adalah jumlah warna minimum untuk graf $G$.

Greedy memproses suatu urutan titik. Setiap titik menerima warna bernomor terkecil yang belum digunakan tetangganya yang telah diwarnai. Hasilnya sah, tetapi tidak selalu memakai $\chi(G)$ warna.

Misalkan titik lintasan berurutan $a,b,c,d$. Urutan $a,b,c,d$ menghasilkan dua warna. Urutan $a,d,b,c$ menghasilkan tiga: titik $a$ dan $d$ mendapat warna pertama, $b$ warna kedua, dan $c$ warna ketiga. Contoh ini dapat diperiksa langsung.

## Ruang Lingkup

- Lintasan dan pohon kecil menjadi kasus pembuktian awal; graf bipartit dan graf acak menjadi pembanding.
- Inti perbandingan memakai tiga urutan: acak, derajat menaik, dan derajat menurun.
- Warna minimum dihitung hanya pada ukuran yang memungkinkan pemeriksaan eksak.

## Arah Metode

1. Hitung contoh kecil dengan tangan dan periksa bahwa setiap pewarnaan sah.
2. Implementasikan satu prosedur greedy; ubah hanya urutannya pada graf yang sama.
3. Ulangi urutan acak dengan seed tercatat. Hitung bilangan kromatik secara eksak pada graf kecil.
4. Susun dugaan untuk keluarga graf pilihan. Buktikan pola yang terjangkau atau berikan contoh penyangkal.

## Data dan Perangkat

- **Data utama:** lintasan, pohon, graf bipartit, dan graf acak yang dibentuk dengan parameter tercatat.
- **Kasus penerapan:** graf konflik jadwal tanpa identitas mahasiswa, bila akses data diizinkan; data sintetis tetap cukup untuk kajian inti.
- **Perangkat:** Python untuk pewarnaan, pemeriksaan sisi, pencarian eksak kecil, dan ringkasan hasil.
- **Kendala:** pencarian warna minimum dibatasi pada graf kecil; hasil greedy pada graf besar tidak otomatis optimal.

## Potensi Temuan

Beberapa keluarga graf mungkin peka terhadap urutan, sedangkan keluarga lain stabil untuk aturan yang diuji. Urutan derajat menurun mungkin unggul pada sebagian kasus dan kalah pada kasus lain. Kesamaan hasil juga bernilai jika kondisi terjadinya dapat dijelaskan.

Pernyataan tersebut adalah arah pengujian, bukan hasil yang telah dibuktikan.

## Ide Terkait

- [S1-0010: Kondisi yang Memengaruhi Kualitas Solusi Greedy pada Masalah Knapsack 0–1](S1-0010-kualitas-greedy-knapsack.md): menelaah keputusan greedy pada masalah optimasi lain.

## Pertanyaan Terbuka

Keluarga graf mana yang cukup sederhana untuk pembuktian, tetapi masih memperlihatkan pengaruh urutan? Pilihan tersebut menentukan fokus satu skripsi.

## Riwayat Revisi

- 2026-12-20: Rancangan penelitian awal disusun untuk diskusi akademik.
- 2026-12-20: Ditambahkan Contoh Penerapan.
- 2026-12-22: Usulan rumusan masalah diperluas dan bagian yang tidak lagi dipakai dihapus.
- 2026-12-22: Struktur lengkap ditambahkan dengan contoh empat titik, kontribusi berparameter, dan pembanding eksak.
