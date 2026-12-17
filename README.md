# Mekara Motion

Paket kerja Gemini untuk membuat Reels mentorship dengan React, TypeScript dan Remotion. Ada 70 brief solo, satu contoh film 24 detik beserta efek suara asli, dan panduan menyutradarai episode lain. Materi kampanye internal. Simpan repo tetap privat.

![Sepuluh cuplikan E14](review/contact.png)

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

## Prompt pertama untuk Gemini

> Baca GEMINI.md dan aktifkan mekara-motion. Buat Reel N09 dari brief asli sampai MP4. Gunakan metafora potongan kertas yang salah ketik lalu menyatu jadi formulir yang bisa dikoreksi. Pertahankan narasi Indonesia. Pilih tiga kemungkinan staging lalu bangun yang terjelas tanpa suara. Jangan memakai layout tiket E14. Daftarkan Mekara-N09 terpisah, tulis shot sheet, render, periksa contact sheet dan perbaiki shot yang gagal. Laporkan apakah dubbing tersedia. Jangan unggah apa pun.

## Peta repo

- GEMINI.md memandu agen. SKILL.md mengatur langkah kerja. references/ memuat arahan artistik, teknis dan inspirasi shot.
- briefs/episodes.json berisi teks, sumber, timecode, pemilik produksi dan nama ekspor. E01–25 dan R01–10 ditangani Eral. N01–15 oleh Naufal. A01–10 oleh Awal. T01–05 dan T06–10 adalah versi solo Awal dan Naufal.
- src/index.tsx dan src/cues.json menyusun E14. review/E14.md menjelaskan keputusan di setiap potongan. public/paper.wav dibuat oleh scripts/audio.mjs.
- Gunakan pratinjau visual untuk menilai cerita. Pemeriksaan otomatis tidak membuktikan kualitas artistik. Jangan gunakan data use case dan kick-off. Posting dan pelaporan dilakukan terpisah.

Format skill mengikuti [panduan Gemini CLI](https://geminicli.com/docs/cli/tutorials/skills-getting-started/). Periksa ketentuan [Remotion](https://www.remotion.dev/license) sebelum penggunaan sesuai konteks tim.
