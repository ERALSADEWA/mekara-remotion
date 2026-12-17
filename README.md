# Mekara Motion

Paket kerja Gemini untuk membuat Reels mentorship dengan React, TypeScript dan Remotion. Ada 70 brief solo, satu contoh film 24 detik beserta efek suara asli, dan panduan menyutradarai episode lain. Repo ini terbuka untuk umum. Jaga rekaman pribadi dan data akun di luar repo.

![Sepuluh cuplikan E14](review/contact.png)

## Pilih gaya animasi

Unduh [Mekara-Styles.html](Mekara-Styles.html) lewat Download raw file, lalu buka di browser untuk melihat delapan studi gerak dan menyalin prompt. Jika repo sudah ada di komputer, buka langsung file HTML di root proyek.

| Kode | Gaya | Contoh |
|---|---|---|
| A | Editorial | Baliho di jalan muncul lagi di ponsel |
| B | Stick Figure | Pelanggan menyerahkan simpul masalah |
| C | Paper Cut | Potongan informasi menyatu |
| D | Diagram | Token menunggu konfirmasi |
| E | Komik | Pertanyaan mengambil alih panel |
| F | Isometrik | Paket berpindah ke kurir |
| G | Kinetic Type | Kata membuka ruang untuk bukti |
| H | Blueprint | Bagian mesin dirakit |

Buka repo di Gemini dan gunakan [mekara-motion](.gemini/skills/mekara-motion/SKILL.md). Jika skill belum terdeteksi, minta Gemini membaca GEMINI.md dan SKILL.md secara langsung.

- “Gunakan mekara-motion untuk E01” menampilkan menu dan menunggu pilihan.
- “Buat N09 gaya C” langsung memakai kolase.
- “Buat A06 dengan B+D” memakai karakter sebagai pemeran utama dan diagram sebagai penjelas.
- “Buat R01–R03 AUTO” memilih gaya per cerita.

Menu mengikuti instruksi percakapan. Dukungan tombol bergantung pada aplikasi. Watermark akun Eral memakai **eralsadewa** dan akun lain memakai **Mekara**.

## Mulai

Buka folder repo ini sebagai workspace. Gemini CLI membaca skill di `.gemini/skills/mekara-motion/SKILL.md`. Untuk antarmuka Gemini lain yang disebut Neon, dukungan pemuatan otomatis belum diuji. Jika perlu masukkan GEMINI.md, SKILL.md, ketiga referensi dan brief episode ke konteks. Setelah mengekstrak ZIP, pastikan folder tersembunyi .gemini ikut terbawa.

Node 22+ dan npm. Untuk pemeriksaan video sediakan ffmpeg dan ffprobe.

    npm ci
    npm run brief -- N09
    npm run check
    npm run studio
    npm run render
    node scripts/inspect.mjs out/E14.mp4 review/contact.png

Render default menghasilkan out/E14.mp4. Untuk membuat ulang efeknya jalankan node scripts/audio.mjs. Skrip render memerlukan Chromium lokal atau unduhan browser saat awal. E14 memakai subtitle lengkap dan bunyi ketukan, belum memiliki voice-over. Sesuaikan timing setelah merekam narasi.

## Prompt produksi Gemini

Salin blok ini ke Gemini setelah membuka repo sebagai workspace. Ganti E01 di baris pertama untuk memilih episode lain. Contoh gagasan bus hanya berlaku untuk E01.

```text
EPISODE = E01
GAYA = belum dipilih
Jika gaya belum dipilih, tampilkan menu A–H dan AUTO dari GEMINI.md lalu tunggu jawabanku. Setelah pilihan jelas, lanjutkan seluruh langkah di bawah.

Sutradarai dan bangun satu Reel mentorship berbahasa Indonesia sampai MP4 lokal. Kerjakan langsung di repo. Gunakan ID di atas untuk semua pengganti ID di bawah.

1. Baca GEMINI.md, .gemini/skills/mekara-motion/SKILL.md dan ketiga file references di sebelahnya. Jalankan npm run brief -- ID. Cocokkan narasi, akun, sumber dan penanda waktu dengan briefs/episodes.json. Pertahankan narasi asli. Jangan memasukkan materi kasus bisnis, kick-off, angka atau ucapan mentor tambahan. Tandai sumber yang belum bisa kamu verifikasi.

2. Tinjau review/contact.png dan review/E14.md untuk mempelajari tempo dan keterbacaan. Cari tiga cara berbeda untuk memperlihatkan satu ide utama tanpa suara. Pilih yang paling mudah dipahami di layar ponsel. Catat pilihan dan alasannya di review/ID.md beserta urutan adegan, rentang frame, narasi, fokus mata dan bunyi. Lanjutkan langsung ke implementasi.

3. Buka dengan aksi yang sudah terbaca di frame pertama. Pertahankan satu benda atau bentuk dari awal sampai akhir. Ubah maknanya lewat gerakan. Untuk E01 misalnya, sebuah baliho melintas di balik jendela bus. Tiang jendela menyapu layar dan mengungkap ponsel. Bentuk khas di baliho muncul persis di posisi jempol yang berhenti menggulir. Beri jeda agar penonton mengenalinya sebelum narasi menjelaskan. Episode lain perlu mekanisme visualnya sendiri.

4. Buat ilustrasi orisinal dengan React dan SVG. Atur gerak berdasarkan frame Remotion. Bedakan gerak dekat dan jauh, beri bobot pada objek, dan hentikan gerak sekunder saat informasi penting muncul. Hindari deretan kartu, zoom terus-menerus, efek neon acak dan teks sebagai satu-satunya animasi. Jaga takarir maksimal dua baris dan jauhkan dari kontrol Reels. Sinkronkan dengan rekaman jika ada. Jika belum ada, buat animatic bertakarir dengan efek suara yang sesuai aksi dan nyatakan bahwa dubbing belum tersedia.

5. Buat src/episodes/ID.tsx beserta cue sendiri. Daftarkan Mekara-ID di src/index.tsx, 1080 × 1920, 30 fps. Pertahankan E14 dan pekerjaan lain. Jika episode sudah ada, buat revisi terpisah. Sesuaikan perintah render dengan nama revisinya. Tambahkan uji untuk timing dan kesesuaian takarir episode baru. Pasang dependensi dengan npm ci bila perlu.

6. Jalankan pemeriksaan dan render komposisi yang benar. npm run render khusus E14.
   npm run check
   npx remotion render src/index.tsx Mekara-ID out/ID.mp4 --concurrency=2
   node scripts/inspect.mjs out/ID.mp4 out/ID-review.png

7. Buka gambar hasil pemeriksaan. Tinjau juga frame sebelum dan sesudah transisi tersulit. Apakah momen utama tetap jelas saat dibisukan? Apakah mata masih tahu harus melihat ke mana setelah potongan? Periksa teks terpotong, salah akun, jeda baca dan sinkronisasi. Perbaiki bagian gagal lalu render dan periksa ulang. Jika alat tidak tersedia, sebutkan apa yang belum diuji.

Serahkan lokasi MP4, gambar tinjauan dan catatan adegan, durasi aktual, status audio, serta hasil pemeriksaan. Jangan mengunggah, menjadwalkan atau mengirim apa pun.
```

## Peta repo

- GEMINI.md memandu agen. SKILL.md mengatur langkah kerja. references/ memuat arahan artistik, teknis dan inspirasi shot.
- briefs/episodes.json berisi teks, sumber, timecode, pemilik produksi dan nama ekspor. E01–25 dan R01–10 ditangani Eral. N01–15 oleh Naufal. A01–10 oleh Awal. T01–05 dan T06–10 adalah versi solo Awal dan Naufal.
- src/index.tsx dan src/cues.json menyusun E14. review/E14.md menjelaskan keputusan di setiap potongan. public/paper.wav dibuat oleh scripts/audio.mjs.
- Gunakan pratinjau visual untuk menilai cerita. Pemeriksaan otomatis tidak membuktikan kualitas artistik. Jangan gunakan data use case dan kick-off. Posting dan pelaporan dilakukan terpisah.

Format skill mengikuti [panduan Gemini CLI](https://geminicli.com/docs/cli/tutorials/skills-getting-started/). Periksa ketentuan [Remotion](https://www.remotion.dev/license) sebelum penggunaan sesuai konteks tim.
