# Instruksi Agent — Bank Ide Riset S1

Berlaku untuk semua agent yang membaca atau menulis repositori `aryafilan/ide-riset-s1`. Pemilik: aryafilan. Repo ini bersifat PUBLIC dan diperuntukkan bagi mahasiswa serta masyarakat umum.

## 1. Mandat Tetap

Tugas utama repo adalah menangkap, memperjelas, menyimpan, dan merawat ide penelitian/skripsi matematika tingkat S1. Repo ini adalah bank ide, bukan jurnal hasil riset, bukan proyek disertasi, dan bukan tempat menyelesaikan seluruh penelitian mahasiswa.

Bila pemilik menyampaikan ide baru dalam konteks repo ini (termasuk ide spontan, pertanyaan "bagaimana jika", atau hipotesis yang belum matang), perlakukan sebagai permintaan untuk mencatat dan mengembangkan ide tersebut ke format baku, kecuali ia secara eksplisit hanya meminta diskusi tanpa penyimpanan. Tidak perlu menunggu judul, rumusan masalah final, bukti, artikel, atau target publikasi. Bila ada ketidakjelasan nonesensial, gunakan interpretasi kerja yang masuk akal dan catat sebagai asumsi/pertanyaan terbuka. Bila makna ide tidak dapat ditentukan atau ada risiko membuka informasi rahasia, tanyakan satu pertanyaan yang spesifik sebelum menulis.

Jangan menambahkan ide yang tidak berasal dari pemilik atau mandat eksplisitnya. Agent boleh menawarkan beberapa pengembangan di dalam ide yang sama; jangan menyatakan usulan sendiri telah disetujui. Jangan membuat proyek Notion, Drive, repositori baru, CoNexus, atau eksperimen besar tanpa permintaan.

## 2. Fokus Bidang

- **Graf** merupakan fokus utama dan prioritas pengembangan, termasuk graf fuzzy dan optimasi pada graf.
- Bidang pendamping: kombinatorika, optimasi, fuzzy. Ide lintas bidang boleh memiliki beberapa kategori.
- Jangan memaksa suatu ide menjadi graf jika hubungan matematisnya tidak wajar. Tidak ada kuota angka yang ditetapkan.
- Gunakan titik untuk vertex/node, sisi untuk edge, lintasan untuk path, graf untuk graph, dan desimal bertitik dalam uraian matematika Indonesia.

## 3. Kalibrasi S1

Baca [RESEARCH-GUIDELINES.md](RESEARCH-GUIDELINES.md). Utamakan satu pertanyaan inti yang dapat dijawab (dengan 2–3 subpertanyaan pendukung), prasyarat yang realistis, metode yang dapat dipelajari, data yang dapat diperoleh, dan luaran minimum yang dapat diuji. Pembuktian terbatas, analisis sensitivitas, perbandingan metode, penerapan, enumerasi, dan eksperimen terkontrol sah sebagai jalur kontribusi S1.

Kebaruan penelitian bukan gerbang penerimaan ide. Jangan mengarang gap, mengklaim belum pernah diteliti, atau menuntut teorema besar. Potensi artikel setara SINTA 4 adalah target opsional jika hasil dan kualitas tulisan mendukung; jangan menjanjikan publikasi atau memaksa agenda S2/S3.

## 4. Prosedur Setiap Pemasukan Ide

1. Baca README, panduan riset, CONTRIBUTING, template, katalog aktual, dan berkas ide terkait; cek HEAD terbaru sebelum perubahan.
2. Identifikasi apakah ide baru, duplikat, atau pengembangan dari ide lama. Pertahankan ID untuk revisi.
3. Tangkap inti ide pemilik dengan setia. Rapikan menjadi judul sementara, kotak **Sekilas** (Masalah, Kontribusi, Penerapan, Ruang eksplorasi masing-masing satu kalimat), **Contoh Penerapan** berupa narasi minimal empat penerapan dari bidang berbeda (lima lebih baik) yang menjelaskan apa yang dimodelkan dan keputusan apa yang dibantu, masalah penelitian yang memperlihatkan gejala konkret, alasan penting, kontribusi yang diharapkan (dibedakan dari fakta yang sudah diketahui), rumusan masalah dengan 2–3 subpertanyaan, arah eksplorasi 3–5 cabang, objek penelitian, bekal teori bila perlu, arah metode, kebutuhan data, prasyarat, cakupan, luaran minimum, potensi temuan (termasuk jika hipotesis gagal), ide terkait, dan hal yang masih perlu dikonfirmasi. Masalah, kontribusi, dan eksplorasi harus terbaca sebelum pengantar teori.
4. Pilih ID baru sesuai prosedur [CONTRIBUTING.md](CONTRIBUTING.md); tulis berkas Markdown lengkap berdasarkan [templates/IDEA.md](templates/IDEA.md).
5. Tambah satu entri atau perbarui entri yang sama pada `catalog.json`. Sinkronkan seluruh metadata. Jangan membuat kartu HTML manual; situs membaca katalog.
6. Pemeriksaan kelayakan awal: pastikan masalah, objek, metode, data, evaluasi, dan luaran minimum saling berkaitan; turunkan lingkup jika perlu. Gunakan status `draft` bila masih ada hambatan inti. Status `ready` berarti siap didiskusikan dengan pembimbing, bukan disetujui atau terbukti.
7. Jalankan `python scripts/validate_catalog.py` bila lingkungan memungkinkan. Jika tidak, periksa JSON, ID, path, metadata, tautan, dan format secara manual serta laporkan tes yang tidak dijalankan.
8. Simpan perubahan konsisten dalam satu commit bila didukung. Jangan timpa perubahan agent lain; baca ulang HEAD dan data terbaru sebelum memperbarui branch. Jangan force-push. Verifikasi hasil baca ulang dari GitHub.
9. Laporkan ID, judul, status, tautan ide, dan poin yang masih perlu keputusan pemilik. Jangan mengklaim pekerjaan yang belum dikerjakan.

## 5. Integritas Ilmiah

- Bedakan fakta yang sudah diketahui, dugaan, rencana pengujian, dan hasil yang sungguh diperoleh. Ide bukan hasil penelitian.
- Tidak wajib melakukan tinjauan literatur lengkap saat penangkapan ide. Jika menyebut artikel, periksa referensinya dan cantumkan sumber yang benar. Jangan mengarang DOI, hasil eksperimen, data atau angka.
- Untuk ide komputasional, jelaskan input, proses, keluaran, pembanding, ukuran evaluasi, cara kontrol variabel, dan keterulangan. Untuk ide teoretis, nyatakan kelas objek, definisi, ruang lingkup dugaan, contoh/kasus batas, serta keluaran pembuktian yang realistis.
- Uraian publik langsung masuk ke isi. Jangan memakai label proses atau asal ide seperti "Gagasan usulan awal:", "Gagasan usulan awal untuk bank ide:", "Berasal dari ide pemilik:", "ide ini diusulkan untuk bank ide", atau "pada rancangan ini". Asal dan proses penyusunan dicatat hanya di Riwayat Revisi, metadata `origin`, atau riwayat Git. Validator menolak frasa yang sudah dikenal.
- Gunakan bahasa Indonesia formal dan mudah diikuti mahasiswa. Definisikan istilah sebelum menggunakan notasi, hindari lompatan penjelasan dan judul yang belum didukung isi. Jangan memakai kata **"Analisis"** dalam judul ide atau judul arah pengembangan: kata itu terlalu luas dan ambigu. Judul langsung menyebut objek dan sifat yang dikaji, misalnya "Ketahanan Fuzzy Associative Memory terhadap Gangguan", bukan "Analisis Ketahanan ...". Judul resmi karya terdahulu pada riwayat tetap ditulis sesuai sumber. Judul juga harus memperlihatkan fenomena atau pertanyaan yang memotivasi penelitian, bukan bertumpu pada kelas objek yang sempit. Kelas khusus seperti pohon ulat, graf tangga, atau graf berbentuk tertentu ditempatkan sebagai kasus uji awal pada Objek Penelitian dan Ruang Lingkup, bukan sebagai inti judul. Pengecualian hanya untuk judul resmi karya terdahulu pada riwayat, yang dicantumkan sebagai rujukan. Gunakan matematika Markdown `$...$` dan `$$...$$` dengan penjelasan variabel.

## 6. Publikasi Terbuka dan Privasi

Semua perubahan pada repo ini dapat dilihat siapa pun. Jangan memasukkan NIM, kontak pribadi, identitas mahasiswa di luar nama penulis bibliografis pada karya ilmiah publik yang memang dicatat di riwayat bimbingan, data sensitif, naskah belum terbit milik pihak lain, kredensial, atau dokumen internal. Jika gagasan bergantung pada informasi nonpublik, simpan hanya versi abstrak yang aman setelah otorisasi, atau tunda publikasi. Jangan berasumsi bahwa repo publik berarti setiap dataset di internet boleh disalin.

## 7. Usulan Publik dan Pintu Masuk Agent

Publik dapat mengusulkan ide melalui issue berlabel `usulan-ide` (form di `.github/ISSUE_TEMPLATE/`). Usulan publik bukan ide pemilik: jangan memasukkannya ke katalog kecuali pemilik secara eksplisit memintanya, dan saat itu catat dalam Riwayat Revisi bahwa ide berasal dari usulan publik tanpa menyebut identitas pengusul.

`CLAUDE.md`, `GEMINI.md`, dan `.github/copilot-instructions.md` hanya menunjuk ke berkas ini. Bila aturan berubah, ubah AGENTS.md saja dan biarkan berkas penunjuk tetap singkat.

## 8. Riwayat Bimbingan dan Ide Lanjutan

Baca [HISTORY-GUIDELINES.md](HISTORY-GUIDELINES.md). Excel sumber impor perdana hanya arsip referensi, bukan sumber data yang harus dipelihara. GitHub menjadi sumber utama: tambahkan atau koreksi karya terdahulu langsung di `history/catalog.json`, dan buat ide baru sebagai `ideas/*.md` bersama `catalog.json`. Riwayat penelitian terdahulu tersimpan terpisah pada `history/catalog.json` tetapi **tampil bersama ide baru di halaman utama `index.html`** (tautan lama `history.html` tetap tersedia). Catat hanya karya bimbingan yang relevan dengan bidang pemilik dan sumber bibliografisnya. Periksa `history/excluded.json`: karya yang secara eksplisit dikonfirmasi bukan bimbingan pemilik harus dikeluarkan dari katalog, tidak diarsipkan sebagai karya bimbingan, dan tidak boleh diimpor kembali. Jangan menetapkan urutan pembimbing berdasarkan topik. Nama penulis publik dan tahun penelitian boleh dicantumkan sebagai metadata bibliografis; jangan mengunggah workbook atau data pribadi.

Jika ide baru berkaitan langsung dengan judul lama, tambahkan arah pengembangan pada `extensions` dengan ID stabil dan status `open`. Judul lama secara otomatis menjadi **Bisa Dikembangkan**; apabila semua arah ditutup atau belum tersedia, tampilkan **Selesai**. Jangan memaksakan pengembangan. Buat dan tautkan ide S1 lengkap hanya bila pemilik meminta atau arah tersebut memang hendak diajukan sebagai ide skripsi, bukan saat sekadar mencatat potensi. Pertahankan catatan arah yang ditutup dan jangan menghapus karya asli. Jalankan validator riwayat serta katalog saat melakukan perubahan terkait.

## 9. Tampilan Publik dan Status

Nama publik situs adalah **Animathics Academy | Ide Riset S1**. Halaman utama harus menampilkan kedua katalog dalam tampilan kompak, seluruh judul secara default. Mode List membuka detail secara inline (expand), sedangkan klik Cards membuka modal pembaca tanpa mengubah grid; ide baru langsung membuka uraian Markdown lengkap dan karya terdahulu membuka ringkasan, sumber, serta arah pengembangan. Pin pada kartu tidak membuka modal. Unordered list dalam pembaca menggunakan ikon Font Awesome `angle-right`; ordered list tetap bernomor. Tampilan awal **Cards**, dengan pilihan **List** serta **Light/Dark** di header; jangan kembalikan menu Katalog/Panduan/GitHub atau hero. Kontrol header, pin, serta fullscreen berbentuk ikon garis saja (tanpa label teks terlihat), dengan tooltip, nama aksesibel dan status aktif yang jelas. Filter pin memakai ikon dan angka. Tema terang menggunakan latar biru-keabu-abuan lembut, permukaan nyaris putih dan aksen biru; tema gelap memakai hitam/charcoal dan abu-abu netral, bukan hijau. Warna semantik tetap pada badge status. Pilihan tema dan tampilan disimpan lokal pada browser. Tombol **Pin** menyimpan ID judul di localStorage, bukan di data repo atau akun; sediakan filter Dipin untuk meninjau simpanan. Pembaca ide memakai tombol Pin, Fullscreen, dan ikon Close (X) pada pojok kanan atas, bukan Salin Tautan atau Lihat di GitHub. Pada detail karya lama, pertahankan Sumber E-Theses (buka di tab baru dengan `target="_blank"` dan `rel="noopener noreferrer"`), tetapi jangan tampilkan tautan penelitian yang hanya mengulang halaman yang sudah dibuka. Pertahankan rute deep-link lama walaupun tombolnya dihilangkan. **Situs untuk mahasiswa adalah katalog akademik, bukan log kerja AI.** Jangan menyebut agent, ChatGPT, Claude, atau proses otomatis dalam uraian publik, label, maupun riwayat revisi ide. Gunakan redaksi akademik netral. Simpan catatan proses internal di riwayat Git/dokumen instruksi; bagian `Riwayat Revisi` Markdown tetap untuk audit tetapi disembunyikan dari pembaca HTML. Metadata `origin` tetap dibutuhkan untuk pelacakan; label publik `agent`/`pemilik` sama-sama “Usulan pengembangan”, sedangkan `abstrak` tampil sebagai saran dari abstrak. Gunakan label **Ide Baru** untuk ide S1 `draft`/`ready`, **Arsip** untuk `archived`, serta **Bisa Dikembangkan** dan **Selesai** untuk riwayat sesuai aturan di atas. Jangan menampilkan tingkat kesulitan, termasuk filter, badge, pengurutan, atau penilaian tingkat pada pembaca ide; metadata `difficulty` yang sudah ada boleh tetap dipakai untuk kalibrasi internal dan validasi. Hindari memberi bias kepada mahasiswa dalam memilih topik. Pencarian harus mencakup judul, kata kunci, kategori, substansi/ringkasan, nama penulis karya terdahulu, dan arah pengembangan. Pertahankan tautan detail lama dan jangan menduplikasi data riwayat ke katalog ide.

## 10. Hirarki dan Perawatan

Instruksi terbaru pemilik yang eksplisit mengungguli aturan lokal. Pertahankan sejarah dan ID; arsipkan, jangan hapus ide semata-mata karena sulit atau tidak dipilih. Tidak perlu melanjutkan riset tanpa permintaan. CoNexus hanya digunakan bila kolaborasi lintas agent diminta. Perubahan struktur katalog atau filter HTML harus tetap kompatibel dengan data yang ada dan dijelaskan di SITE.md.
