# Prosedur Pengelolaan Ide

Panduan operasional untuk pemilik, pengelola manusia, dan agent lintas platform. Baca [AGENTS.md](AGENTS.md) dan [RESEARCH-GUIDELINES.md](RESEARCH-GUIDELINES.md) sebelum menulis.

## 1. Catat Ide Baru

Periksa `catalog.json` dan berkas `ideas/` untuk mendeteksi kemiripan. Gunakan ID berurutan yang belum dipakai, mulai `S1-0001`. Jangan menggunakan kembali ID yang pernah dipakai. Nama berkas mengikuti pola:

```text
ideas/S1-0001-judul-singkat.md
```

Slug huruf kecil ASCII, angka dan tanda hubung; pertahankan path tetap setelah diterbitkan jika memungkinkan. Tanggal memakai YYYY-MM-DD dalam zona Asia/Jakarta. Gunakan format [templates/IDEA.md](templates/IDEA.md), lalu isi entri JSON pada indeks berikut. Semua contoh hanya format, bukan ide terdaftar.

## 2. Kontrak Katalog

`catalog.json` adalah indeks yang menghubungkan Markdown dengan katalog HTML; uraian ilmiah lengkap tetap berada pada berkas Markdown. Skema versi 1:

```json
{
  "schema_version": 1,
  "ideas": [
    {
      "id": "S1-0001",
      "title": "Judul Sementara",
      "slug": "judul-singkat",
      "path": "ideas/S1-0001-judul-singkat.md",
      "primary_field": "graf",
      "fields": ["graf", "optimasi"],
      "summary": "Satu atau dua kalimat yang menggambarkan pertanyaan inti.",
      "object": "Objek yang diteliti.",
      "importance": "Mengapa masalah tersebut penting.",
      "potential": "Potensi temuan, bukan hasil yang telah terbukti.",
      "applications": ["Penerapan 1", "Penerapan 2", "Penerapan 3", "Penerapan 4"],
      "contribution": "Kontribusi konkret yang diharapkan.",
      "exploration": ["Cabang eksplorasi 1", "Cabang eksplorasi 2", "Cabang eksplorasi 3"],
      "related": ["S1-0002"],
      "difficulty": "menengah",
      "status": "draft",
      "data": "sintetis",
      "tags": ["lintasan", "sensitivitas"],
      "created": "YYYY-MM-DD",
      "updated": "YYYY-MM-DD"
    }
  ]
}
```

Semua field contoh di atas wajib untuk ide baru dan ide yang direvisi ke struktur template terbaru. Entri lama yang belum direvisi boleh tanpa `contribution`, `exploration`, dan `related`; validator memeriksanya dengan heading lama. Begitu `contribution` diisi, entri dianggap memakai struktur terbaru: `exploration` (minimal dua butir) wajib, dan Markdown wajib memuat heading Sekilas, Masalah Penelitian, Kontribusi yang Diharapkan, dan Arah Eksplorasi. `summary` sebaiknya menyatakan masalahnya. `applications` berisi label singkat minimal empat bidang penerapan yang sama dengan bagian Contoh Penerapan; Markdown semua ide wajib memuat bagian itu dengan minimal empat butir. `related` opsional dan hanya berisi ID yang ada. Nilai yang diterima:

| Kunci | Nilai |
| --- | --- |
| `primary_field` | `graf`, `kombinatorika`, `optimasi`, `fuzzy` |
| `fields` | Array kategori unik, termasuk primary_field; kategori utama diletakkan pertama. |
| `difficulty` | `dasar`, `menengah`, `lanjut` (metadata kalibrasi internal saja; jangan tampilkan sebagai label, filter, atau urutan pada situs publik) |
| `status` | `draft`, `ready`, `archived` |
| `data` | `tidak-diperlukan`, `sintetis`, `terbuka`, `perlu-izin`, `belum-dipastikan` |
| `tags` | Kata kunci yang relevan, unik; array boleh kosong. |

Tulis ringkasan dan empat bidang uraian singkat untuk dibaca langsung pada HTML, menggunakan teks biasa. Jangan masukkan HTML atau markup matematika yang harus dirender agar dapat dimengerti; detail notasi berada di Markdown. Gunakan ringkasan yang konsisten dengan isi Markdown. Data status dan kategori bukan penilaian kebaruan.

Semua ekspresi matematika di Markdown maupun JSON ditulis sebagai LaTeX `$...$`; lihat aturan lengkap di AGENTS.md. Dalam JSON, garis miring terbalik ditulis ganda (`"$\\mathbb{Z}_{pq}$"`).

## 3. Revisi, Arsip, dan Katalog

- Jika masukan baru memperdalam ide yang ada, revisi berkas dan satu entri JSON dengan ID sama. Perbarui tanggal `updated` dan riwayat revisi dengan redaksi akademik netral, tanpa menyebut agent/AI atau alur kerja internal. Bagian Riwayat Revisi diperlukan oleh validator tetapi disembunyikan di pembaca publik.
- Masukan yang benar-benar berbeda memakai ID baru. Hubungkan ide yang relevan pada bagian catatan.
- Arsipkan ide dengan status `archived` dan catat alasannya pada Markdown; jangan menghapus atau mengganti ID secara diam-diam.
- `ideas/README.md` berfungsi sebagai pintu masuk, bukan daftar manual kedua. Jangan menduplikasi seluruh daftar pada README. Katalog HTML dibangkitkan di browser dari dua sumber JSON: `catalog.json` untuk ide dan `history/catalog.json` untuk penelitian terdahulu. Jangan duplikasi data di antara keduanya.
- Untuk setiap commit, jalankan `python scripts/validate_catalog.py` dari root. Script memeriksa bentuk katalog, ID, metadata, tanggal, kecocokan berkas, serta heading wajib; tidak membuktikan kebenaran ilmiah.
- Jika validator tidak dapat dijalankan, lakukan pemeriksaan manual dan jelaskan keterbatasan. Jangan menghapus materi pemilik tanpa persetujuan.

## 4. Penyimpanan dan Pelaporan

Baca HEAD terbaru sebelum menyimpan; jika berubah, gabungkan perubahan dengan hati-hati dan pilih ID yang masih kosong. Commit Markdown dan JSON bersama; verifikasi keduanya di branch yang dituju. Bila penulisan tidak atomik, periksa keberhasilan setiap langkah dan laporkan bila katalog sementara belum konsisten.

Pesan commit yang disarankan: `Add S1-0001: judul ringkas` atau `Revise S1-0001: uraian revisi`.

Setelah tersimpan, laporkan ID, judul, status, kategori utama, link berkas, dan pertanyaan terbuka yang penting. Jangan mengklaim kelayakan akhir, novelty, atau publikasi telah terverifikasi hanya karena entri berhasil disimpan.

## 5. Pengembangan Penelitian Terdahulu

Bila ide berawal dari skripsi yang sudah dikerjakan, baca [HISTORY-GUIDELINES.md](HISTORY-GUIDELINES.md) dan catat arah pada `history/catalog.json`. Arah harus mayor tetapi terjangkau dan saling berbeda jenis (lihat bagian Mutu Arah Pengembangan di HISTORY-GUIDELINES.md; contoh `RB-20942` dengan empat arah). Nomor arah dan lencana jumlah dibuat otomatis oleh situs, jadi jangan ditulis di data. Jika arah dipromosikan menjadi ide S1 lengkap, gunakan prosedur di atas lalu isi `idea_id` pada arah terkait. Simpan kedua perubahan dalam commit yang sama bila memungkinkan. Catat perubahannya pada `riwayat.json` menurut AGENTS.md bagian 11. Jalankan juga `python scripts/validate_history.py` dan `python scripts/validate_timeline.py`.

## 6. Etika Kontribusi Publik

Ide dapat dibaca siapa pun. Arahkan pilihan skripsi kepada pembimbing masing-masing. Pengguna luar boleh menyampaikan usulan melalui mekanisme yang disediakan pemilik; tidak semua usulan otomatis masuk katalog. Jangan mengunggah data privat atau material yang izin distribusinya belum jelas. Tidak ada persetujuan judul, alokasi mahasiswa, atau lisensi dataset tersirat oleh keberadaan suatu ide.
