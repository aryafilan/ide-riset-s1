# Sensitivitas Perangkingan Fuzzy ELECTRE terhadap Metode Defuzzifikasi

| Metadata | Nilai |
| --- | --- |
| ID | S1-0007 |
| Bidang utama | fuzzy |
| Bidang terkait | optimasi |
| Tingkat kesulitan | menengah |
| Status | draft |
| Data | sintetis |
| Dibuat | 2026-12-20 |
| Diperbarui | 2026-12-22 |

## Sekilas

- **Masalah:** Penilaian fuzzy yang sama dapat menghasilkan urutan nilai berbeda ketika aturan defuzzifikasinya diganti.
- **Penerapan:** Pemilihan pemasok, lokasi fasilitas, program desa, beasiswa, dan rekrutmen.
- **Ruang eksplorasi:** Lebar penilaian fuzzy, bentuk yang tidak simetris, kedekatan alternatif, dan aturan pembentukan peringkat.

## Masalah Penelitian

Penilaian fuzzy menyatakan suatu nilai sebagai rentang, bukan satu angka pasti. Sebelum prosedur keputusan tertentu dijalankan, rentang itu dapat diubah menjadi satu angka dengan aturan defuzzifikasi. Aturan yang berbeda tidak selalu mempertahankan urutan nilai.

Sebagai contoh, satu penilaian dapat mempunyai nilai tengah lebih tinggi, tetapi bagian rentangnya lebih berat ke nilai rendah. Aturan yang menekankan nilai tengah akan mengunggulkannya. Aturan yang merata-ratakan rentang dapat memberi urutan sebaliknya. Perubahan urutan pada satu kriteria belum tentu mengubah keputusan akhir, sebab ELECTRE juga memakai kriteria lain dan relasi antaralternatif.

Masalahnya adalah menentukan kondisi ketika pilihan defuzzifikasi benar-benar mengubah relasi outranking atau peringkat akhir pada satu varian ELECTRE yang ditetapkan.

## Mengapa Masalah Ini Penting?

Pilihan rumus yang tampak teknis dapat mengubah keputusan ketika alternatif berdekatan. Laporan hasil perlu menunjukkan keputusan mana yang tetap dan mana yang bergantung pada pilihan tersebut.

## Contoh Penerapan

Alternatif dinilai pada beberapa kriteria dengan bilangan fuzzy. Setiap contoh memerlukan aturan bobot dan penanganan ikatan yang jelas.

- **Pemilihan pemasok:** Harga, mutu, dan ketepatan waktu dibandingkan; perubahan alternatif teratas perlu terlihat sebelum kontrak dipilih.
- **Lokasi fasilitas:** Lokasi dibandingkan dari biaya dan akses; perubahan peringkat menunjukkan keputusan yang peka terhadap cara penilaian.
- **Program desa:** Usulan kegiatan dinilai pada beberapa kriteria; hasil yang tidak stabil dapat ditinjau dalam musyawarah.
- **Seleksi beasiswa:** Penilaian linguistik dapat diuji kepekaannya; keputusan nyata tetap memerlukan prosedur dan pertanggungjawaban tersendiri.
- **Rekrutmen:** Penilaian kandidat dapat dibandingkan antaraturan; hasilnya menjadi bahan pemeriksaan, bukan keputusan otomatis.

Penerapan tersebut merupakan motivasi. Penelitian utama memakai data terkontrol dan tidak menilai orang sungguhan.

## Kontribusi yang Diharapkan

- Protokol perbandingan beberapa defuzzifikasi pada matriks, bobot, normalisasi, ambang, dan aturan pemeringkatan yang sama.
- Peta kondisi ketika relasi outranking atau alternatif teratas berubah, termasuk contoh kecil yang dapat diperiksa manual.
- Penjelasan kasus stabil dan kasus berubah menurut lebar serta ketidaksimetrian bilangan fuzzy.

Perubahan urutan nilai pada satu kriteria hanyalah gejala awal. Hasil penelitian harus diperiksa sampai tahap relasi dan peringkat akhir.

## Usulan Rumusan Masalah

Satu skripsi cukup memilih satu pertanyaan utama.

1. Pada varian ELECTRE yang dipilih, kapan tiga aturan defuzzifikasi memberi alternatif teratas yang berbeda?
2. Bagaimana lebar dan ketidaksimetrian bilangan fuzzy memengaruhi frekuensi perubahan relasi outranking?
3. Apakah kedekatan nilai alternatif lebih menentukan perubahan peringkat daripada lebar penilaian fuzzy?
4. Bagaimana ikatan atau ketakterbandingan antaralternatif dilaporkan tanpa memaksakan peringkat total?
5. Pada data keputusan terbuka yang relevan, apakah alternatif teratas tetap sama setelah aturan defuzzifikasi diganti?
6. Apakah pola kepekaan yang ditemukan tetap muncul jika bobot kriteria diubah dalam rentang kecil?

## Arah Eksplorasi

- **Bentuk penilaian:** Kapan asimetri lebih penting daripada lebar? Yang divariasikan: bentuk bilangan fuzzy.
- **Ambang ELECTRE:** Apakah perubahan relasi bertahan jika ambang digeser? Yang divariasikan: ambang konkordansi dan diskordansi.
- **Aturan peringkat:** Apakah kesimpulan berbeda jika relasi tidak diubah menjadi urutan total? Yang divariasikan: cara menyajikan hasil.
- **Metode pembanding:** Apakah pola serupa muncul pada metode keputusan lain? Yang divariasikan: metode, setelah kajian inti selesai.

## Objek Penelitian

- **Input:** matriks keputusan dengan bilangan fuzzy segitiga, bobot kriteria, dan alternatif yang sama.
- **Proses tetap:** satu varian ELECTRE, normalisasi, ambang, dan aturan penanganan ikatan.
- **Faktor yang diubah:** aturan defuzzifikasi.
- **Keluaran:** nilai hasil defuzzifikasi, relasi outranking, alternatif teratas, dan ukuran perubahan peringkat jika peringkat total dibentuk.

## Bekal Teori

Bilangan fuzzy segitiga ditulis $(l,m,u)$ dengan $l\le m\le u$. Tiga contoh aturan defuzzifikasi adalah $(l+m+u)/3$, $(l+4m+u)/6$, dan nilai modal $m$.

Sebagai pemeriksaan, penilaian $A=(0,0.6,0.6)$ dan $B=(0.4,0.5,0.7)$ memberi $m_A>m_B$, tetapi rata-rata tiga komponennya memenuhi $(l_A+m_A+u_A)/3<(l_B+m_B+u_B)/3$. Contoh ini hanya membalik urutan dua nilai crisp pada satu kriteria; perubahan keputusan ELECTRE masih harus dihitung.

ELECTRE dapat menghasilkan relasi outranking yang tidak merupakan urutan total. Jika peringkat total diperlukan, aturan konversinya ditetapkan sebelum eksperimen dan ikatan dipertahankan.

## Ruang Lingkup

- Tiga sampai sepuluh alternatif dan beberapa kriteria manfaat pada kajian awal.
- Matriks, bobot, normalisasi, ambang, dan prosedur ELECTRE tetap untuk setiap aturan defuzzifikasi.
- Varian ELECTRE dan aturan peringkat akhir belum dipilih; karena itu status ide tetap draft.

## Arah Metode

1. Tetapkan varian ELECTRE dan cara menampilkan relasi serta ikatan; hitung satu contoh kecil secara manual.
2. Bentuk matriks fuzzy segitiga valid dengan seed yang dicatat. Variasikan lebar, asimetri, dan kedekatan alternatif.
3. Jalankan setiap aturan pada matriks yang sama. Bandingkan relasi, himpunan alternatif teratas, ikatan, dan peringkat jika terdefinisi.
4. Simpan contoh kasus berubah dan stabil. Jelaskan faktor yang berubah tanpa menyimpulkan sebab dari korelasi simulasi semata.

## Data dan Perangkat

- **Data utama:** matriks sintetis dari generator terkontrol dengan parameter dan seed tercatat.
- **Kasus penerapan:** data keputusan terbuka dengan kriteria yang sesuai, bila tersedia; jangan memakai data pribadi kandidat atau penerima beasiswa.
- **Perangkat:** Python dan perhitungan manual pada contoh kecil.
- **Kendala:** korelasi peringkat hanya dihitung jika kedua hasil memiliki bentuk peringkat yang sebanding.

## Potensi Temuan

Penilaian yang sempit mungkin stabil terhadap semua aturan yang diuji. Penilaian yang lebar dan tidak simetris mungkin lebih peka, tetapi perubahan nilai crisp tidak harus mengubah relasi outranking. Hasil nol tetap bermakna bila ruang skenario sudah memuat kasus yang berpeluang berubah.

Pernyataan tersebut adalah dugaan untuk diuji, bukan hasil yang telah dibuktikan.

## Ide Terkait

- [S1-0008: Sensitivitas Keluaran Inferensi Mamdani terhadap Bentuk Fungsi Keanggotaan](S1-0008-fungsi-keanggotaan-mamdani.md): menguji pilihan desain lain dalam sistem fuzzy.

## Pertanyaan Terbuka

Varian ELECTRE, posisi defuzzifikasi dalam alur perhitungan, dan aturan untuk hasil yang seri perlu ditetapkan sebelum ide berstatus ready.

## Riwayat Revisi

- 2026-12-20: Rancangan penelitian awal disusun; varian ELECTRE belum ditetapkan.
- 2026-12-20: Judul dipertegas agar langsung menyebut objek dan sifat yang dikaji.
- 2026-12-20: Ditambahkan Contoh Penerapan.
- 2026-12-22: Usulan rumusan masalah diperluas dan bagian yang tidak lagi dipakai dihapus.
- 2026-12-22: Struktur lengkap ditambahkan dengan contoh perubahan urutan nilai dan batas penafsirannya; status draft dipertahankan.
