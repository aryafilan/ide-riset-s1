# Riwayat Bimbingan dan Pengembangan Penelitian

## Fungsi

Riwayat bimbingan menyimpan judul penelitian yang **telah dikerjakan** oleh mahasiswa bimbingan Mohammad Nafie Jauhari dan menjadi titik awal penemuan ide selanjutnya. Riwayat berbeda dari `catalog.json`, yang berisi usulan skripsi S1 yang belum dikerjakan.

Tampilkan judul resmi (sebagaimana tercatat pada sumber), nama penulis, tahun, bidang, ringkasan singkat penelitian berdasarkan abstrak, tautan sumber, serta arah pengembangan jika ada. Jangan menyebut uraian usulan sebagai hasil penelitian yang telah dibuktikan.

## Cakupan Impor Perdana

Sumber: workbook yang disediakan pemilik, *Tesis bimbingan Mohammad Nafie Jauhari 2020–2026.xlsx*, berisi data dari [indeks pembimbing E-Theses UIN Malang](https://etheses.uin-malang.ac.id/view/supervisor/Jauhari=3AMohammad_Nafie=3A=3A.html) yang tercatat diambil pada 19 Desember 2026. Gunakan tautan E-Theses masing-masing penelitian sebagai referensi bibliografis. Workbook asli tidak disalin ke repositori publik. Excel hanya dipakai untuk **impor perdana**; sejak itu GitHub menjadi sumber data utama. Tidak perlu mengedit, mengunggah ulang, atau menyinkronkan workbook saat memperbarui katalog.

- 152 baris indeks utama dan enam entri varian nama ditelaah dari judul serta abstrak yang tersedia.
- Pertahankan karya pada teori graf (termasuk graf aljabar seperti graf dari ring atau grup, yang dikategorikan sebagai `graf`), kombinatorika, fuzzy, dan optimasi algoritmik/penjadwalan. Bidang `aljabar` tidak dipakai lagi; aljabar murni tanpa graf tidak dimasukkan. Topik kriptografi, statistik murni, model diferensial yang tidak terkait, pembelajaran mesin umum, dan topik di luar lingkup tidak dimasukkan.
- Lembar penyaringan dalam workbook dipakai sebagai titik awal, bukan bukti pembimbing I. Tambahkan karya yang jelas berada pada rumpun keahlian walaupun tidak terpilih di lembar awal; judul dengan hubungan yang meragukan ditahan. Tidak menetapkan urutan pembimbing berdasarkan bidang.
- Impor 70 baris relevan dari indeks utama; dua rekaman yang memiliki judul, penulis, tahun, dan abstrak sama (E-Print 71351 dan 71349) digabung dengan kedua URL sumber tetap tersedia. Tiga karya relevan dari varian nama ditambahkan. Hasil impor awal: 72 penelitian unik. Setelah pemilik mengonfirmasi empat karya bukan bimbingannya, keempatnya dikeluarkan dari katalog pada 20 Desember 2026. Jumlah aktual mengikuti JSON, bukan angka impor awal.
- Nama penulis ditampilkan sesuai metadata bibliografis karya publik, termasuk penggabungan kolom nama depan dan keluarga; jika kedua kolom identik, gunakan sekali. Koreksi ejaan yang dikonfirmasi secara eksplisit oleh pemilik boleh diterapkan langsung pada entri yang sama, dengan sumber bibliografis dan ID tetap; catat alasan koreksi di riwayat Git. Tidak mengimpor NIM, kontak, data mahasiswa, atau abstrak lengkap.
- Ringkasan diparafrasekan dari abstrak dalam workbook. Jika bagian hasil terpotong atau notasi ekstraksi hilang, jangan menebak hasil. Halaman sumber per judul belum diperiksa ulang untuk semua entri. Usulan pengembangan belum merupakan bukti kelayakan akhir atau novelty.

## Pengecualian Karya yang Bukan Bimbingan

`history/excluded.json` menyimpan ID eprint karya yang secara eksplisit dikonfirmasi pemilik bukan penelitian bimbingannya, termasuk karya yang pemilik hanya menjadi pembimbing kedua dan tidak ingin ditampilkan. Jangan menambahkan kembali ID atau URL sumber yang dikecualikan, meskipun muncul pada workbook atau indeks pembimbing. Validator menolak entri dengan ID/sumber tersebut. Karya yang keliru dimasukkan harus dihapus dari katalog publik beserta arah pengembangan yang melekat, bukan diberi status Selesai/Arsip; pastikan tidak ada tautan silang yang rusak. Jangan menyimpulkan peran pembimbing hanya dari relevansi bidang. Koreksi pengecualian hanya jika pemilik mengonfirmasi secara eksplisit.

## Penambahan dan Koreksi Setelah Impor Perdana

- Jika ada penelitian mahasiswa baru yang sudah tersedia secara publik, identifikasi tautan sumber E-Theses, judul, nama penulis, tahun, dan abstraknya; periksa duplikasi serta relevansi. Tambahkan satu objek ke `history/catalog.json` dengan ID `RB-<eprint>`, `source_group: "tambahan"`, metadata bibliografis, ringkasan dan `extensions` (boleh kosong). Jika belum ada sumber publik, mintalah informasi/kebijakan publikasi yang diperlukan; jangan unggah data privat.
- Jika ada kesalahan pada entri lama, koreksi hanya entri dengan ID yang sama. Jika ada ide lanjutan, ikuti prosedur di bawah; jika ide benar-benar baru, simpan Markdown di `ideas/` dan sinkronkan `catalog.json`.
- Validasi dan commit perubahan ke GitHub; GitHub Pages membaca kedua katalog JSON secara langsung dan dipublikasikan ulang setelah commit. Tidak perlu mengedit HTML atau Excel untuk penambahan rutin.

## Dua Status Riwayat

Semua penelitian di riwayat merupakan karya yang telah dikerjakan. Status pada tampilan **khusus menunjukkan apakah tersedia arah pengembangan**, bukan status akademik mahasiswa:

| Status tampilan | Aturan |
| --- | --- |
| **Selesai** | Tidak ada arah pengembangan aktif yang tercatat. Daftar pengembangan kosong atau seluruh arah sudah ditutup. |
| **Peluang Lanjutan** | Sedikitnya satu arah pengembangan berstatus `open`. |

Status dihitung langsung dari `extensions` di `history/catalog.json`. Jangan menyimpan atau mengubah label secara manual. Suatu karya berstatus selesai dapat sewaktu-waktu berstatus **Peluang Lanjutan** bila pemilik atau agent menemukan arah yang konkret. Jangan memaksakan arah pengembangan hanya demi memberi semua karya status tersebut. Bila suatu karya memiliki dua arah terbuka atau lebih, situs menambahkan lencana angka pada label dan memberi setiap arah kotak berwarna dengan label **Arah n**; jangan menulis angka atau nomor arah secara manual di data.

## Ketika Muncul Ide Lanjutan

1. Cari penelitian yang relevan berdasarkan judul, penulis, tahun atau ID stabil. Baca ringkasan, arah pengembangan yang sudah ada, dan sumber penelitian jika diperlukan. Jika topik baru tidak benar-benar berangkat dari karya tertentu, tambahkan langsung ke bank ide alih-alih membuat hubungan yang dipaksakan.
2. Catat pertanyaan inti, apa yang akan diubah/dibandingkan/diperluas, target luaran yang realistis bagi S1, dan keterbatasan. Hindari sekadar mengganti data atau indeks secara mekanis tanpa alasan matematis. Beri metadata asal yang benar: `pemilik`, `agent`, atau `abstrak` (saran eksplisit dari abstrak yang tersedia, dikembangkan menjadi usulan). Nilai ini untuk pelacakan internal: di situs kedua asal `pemilik` dan `agent` ditampilkan netral sebagai “Usulan pengembangan”; jangan menyebut agent/AI dalam judul, ringkasan, proposal, atau label publik.
3. Tambahkan entri baru pada array `extensions` penelitian; ID menggunakan pola `RB-<eprint>-P01` dan nomor berikutnya yang belum dipakai. Jika mengembangkan arah lama, revisi entri ber-ID sama. Set `status: "open"` dan tanggal pembaruan. Tampilan otomatis berubah menjadi **Peluang Lanjutan**.
4. Arah pengembangan boleh berupa satu paragraf pada awalnya. Jika pemilik meminta untuk mematangkannya sebagai calon skripsi, buat ide Markdown lengkap dengan ID S1 sesuai AGENTS.md dan masukkan ID tersebut pada `idea_id`. Jangan membuat ide duplikat; gunakan ID yang sudah ada jika benar-benar merupakan arah yang sama. Tautan baru tampil otomatis di halaman riwayat.
5. Jika arah ditutup (telah dikerjakan, ditolak, digabung dengan arah lain, atau ditunda tanpa rencana aktif), ubah `status` menjadi `closed`, tambahkan `closed_reason` dan perbarui tanggal. Jangan menghapus riwayat. Jika penelitian lanjutan sudah terdaftar sebagai skripsi baru di riwayat, catat `result_record_id` bila relevan. Status judul kembali **Selesai** setelah tidak ada arah aktif.
6. Jika pemilik mengusulkan kembali arah yang ditutup, ubah status arah yang sama ke `open`, simpan alasan/perubahan melalui riwayat Git, dan perbarui tanggal. Jangan mengarang keputusan pemilik atau mengklaim seseorang telah mengambil judul.
7. Jalankan validator, baca HEAD aktual, simpan perubahan pada GitHub dan verifikasi situs setelah deployment. Operasi riwayat tidak mengubah isi penelitian yang sudah selesai atau menyatakan bahwa hasil lama benar tanpa telaah.

## Mutu Arah Pengembangan

Arah pengembangan yang baik bersifat **mayor tetapi terjangkau**: mengubah pertanyaan atau struktur model, bukan sekadar mengganti data, kasus, indeks, atau parameter, namun tetap dapat diselesaikan mahasiswa S1 dengan alat yang sudah dikenalnya. Satu karya boleh memiliki hingga sekitar empat arah, dan setiap arah harus berbeda jenisnya, misalnya:

1. **Menafsirkan ulang hasil** yang sebenarnya sudah dihitung menjadi panduan keputusan (contoh: pengali Kuhn-Tucker sebagai harga bayangan sumber daya).
2. **Mengganti asumsi yang tidak realistis** sehingga sifat model berubah (contoh: harga jual yang turun bila produksi bertambah membuat model benar-benar nonlinier).
3. **Menguji jarak antara solusi teoretis dan praktik** (contoh: kerugian akibat membulatkan solusi pecahan menjadi bilangan bulat).
4. **Memasukkan ketidakpastian atau sudut pandang lain** (contoh: rencana produksi dengan skenario permintaan).

Contoh lengkapnya adalah `RB-20942`. Setiap arah tetap memuat `title`, `proposal`, `importance`, dan `minimum_output` yang jelas; `importance` menjelaskan mengapa arah itu mayor, dan `minimum_output` menjaga agar tetap terjangkau.

Bila ada sumber yang dapat dipertimbangkan untuk suatu arah (misalnya teorema yang sudah dikenal dan disebut sebagai bekal, atau artikel yang memuat definisi, metode, dan hasil pembanding), masukkan saja ke field opsional `references`: larik objek `{"title", "url"}`. Situs menampilkannya di bawah Luaran Minimum sebagai bagian **Referensi** yang tertutup secara default; mengeklik tulisan Referensi membuka daftar tautan (tab baru). `title` memuat penulis, tahun, judul, dan nama terbitan; `url` berupa tautan `https`, sebaiknya DOI atau halaman resmi (arXiv, penerbit). Hanya cantumkan sumber yang sudah dibuka dan diperiksa; jangan mengarang DOI. Sumber yang hanya dibaca abstraknya tidak boleh dikutip untuk klaim yang tidak tertulis di abstrak itu. Bila tidak ada sumber, jangan isi field ini.

## Penulisan Matematika

**Semua ekspresi matematika ditulis sebagai LaTeX** `$...$` (atau `$$...$$` untuk rumus terpisah), di mana pun ia muncul: berkas ide, judul, `catalog.json`, dan `history/catalog.json` (ringkasan, objek, metode, hasil, judul resmi, serta usulan pengembangan). Ini mencakup variabel tunggal (`$n$`, `$p$`), indeks dan pangkat (`$\mathbb{Z}_{pq}$`, `$p^2$`), huruf Yunani (`$\rho$`), relasi (`$n \ge 2$`), notasi fungsi atau graf (`$GP(n,1)$`, `$AG(\mathbb{Z}_{2p})$`), dan rumus. Jangan memakai simbol Unicode (², ≥, ρ, ×, −) atau gaya teks seperti `Z_pq` dan `p^2`. Ring bilangan bulat modulo ditulis `$\mathbb{Z}_{n}$`. Nama metode, indeks, atau uji (misalnya F-index, Mann-Whitney U, C-Means, Precision@K) dan angka hasil biasa tetap ditulis sebagai teks. Validator (`scripts/math_check.py`) menolak pola yang dikenali; situs merender LaTeX dengan KaTeX di kartu, ringkasan, dan pembaca. Judul resmi karya terdahulu tetap mengikuti sumber; hanya penulisan notasinya yang diubah ke LaTeX, tanpa mengubah isi.

## Skema Data

`history/catalog.json` adalah sumber utama data riwayat dan dibaca bersama `catalog.json` pada halaman utama `index.html`. Halaman lama `history.html` tetap berfungsi hanya untuk riwayat; struktur:

```json
{
  "schema_version": 1,
  "records": [
    {
      "id": "RB-12345",
      "title": "Judul resmi",
      "author": "Nama penulis publik",
      "year": 2025,
      "primary_field": "graf",
      "fields": ["graf"],
      "summary": "Gagasan penelitian: pertanyaan atau tujuan yang dikerjakan, berdasarkan abstrak.",
      "object": "Objek penelitian: kelas graf, ring/grup, model, atau data yang dikaji.",
      "method": "Metode atau langkah utama yang dipakai.",
      "result": "Hasil yang dilaporkan abstrak (rumus/angka hanya jika jelas); sebutkan bila abstrak terpotong.",
      "tags": ["kata kunci", "lain"],
      "sources": ["https://etheses.uin-malang.ac.id/id/eprint/12345"],
      "source_group": "utama",
      "extensions": [
        {
          "id": "RB-12345-P01",
          "title": "Judul arah pengembangan",
          "proposal": "Pertanyaan dan rencana pengembangan yang konkret.",
          "importance": "Mengapa arah ini penting atau menarik.",
          "minimum_output": "Luaran minimum yang realistis untuk skripsi S1.",
          "references": [
            {"title": "Penulis (tahun). Judul artikel. Nama jurnal.", "url": "https://doi.org/..."}
          ],
          "origin": "agent",
          "status": "open",
          "idea_id": null,
          "created": "2026-12-20",
          "updated": "2026-12-20"
        }
      ],
      "updated": "2026-12-20"
    }
  ]
}
```

ID contoh tidak merupakan karya nyata. Bidang yang didukung: `graf`, `kombinatorika`, `optimasi`, `fuzzy`. `fields` unik, bidang utama di posisi pertama. Sumber diisi dengan tautan bibliografis E-Theses; satu karya dapat memiliki lebih dari satu URL bila ada duplikasi. `source_group` adalah `utama` atau `varian-nama` (asal indeks) atau `tambahan` untuk impor karya baru yang telah dipublikasikan. `id` tetap berdasarkan salah satu ID sumber E-Theses.

Setiap penelitian ditampilkan selengkap kartu ide baru: Gagasan Penelitian (`summary`), Objek Penelitian (`object`), Metode (`method`), Hasil yang Dilaporkan (`result`), dan kata kunci (`tags`). Semua isinya diparafrasekan dari abstrak E-Theses dengan bahasa yang mudah dipahami mahasiswa. Cantumkan rumus atau angka hanya jika tertulis jelas dan konsisten di abstrak; jika abstrak terpotong, notasinya hilang, atau versi bahasanya berbeda, katakan demikian dan jangan menebak. Setiap arah pengembangan memuat `title`, `proposal`, `importance` (Mengapa Penting), dan `minimum_output` (Luaran Minimum).

`extensions` dapat kosong. `idea_id` bernilai null sampai diarahkan ke entri S1 yang ada di katalog. `references` opsional (larik tidak kosong berisi `title` dan `url` `https`); `closed_reason` wajib untuk arah tertutup; `result_record_id` opsional menunjuk penelitian lanjutan dalam riwayat. Gunakan tanggal ISO zona Asia/Jakarta. Jangan mengunggah data sumber nonpublik atau identitas mahasiswa selain nama penulis bibliografis yang memang menjadi bagian karya ilmiah publik.

Setiap perubahan isi pada arah pengembangan juga dicatat pada `riwayat.json` menurut AGENTS.md bagian 11.

Pemeriksaan: `python scripts/validate_history.py`, `python scripts/validate_catalog.py`, dan `python scripts/validate_timeline.py`. Validator memeriksa struktur dan hubungan ID, bukan membuktikan hasil abstrak atau kebaruan ide.
