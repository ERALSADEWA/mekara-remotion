---
name: mekara-motion
description: Ask for a visual style when missing, then direct, implement and review original vertical Remotion motion graphics for Mekara mentorship Reels in Indonesian. Use for D01 demos, style menus, AUTO batches and episode IDs E01–E25, R01–R10, N01–N15, A01–A10 and T01–T10, or requests for storyboards, animatics, subtitles, motion polish and render QA.
---

# Mekara motion direction

Act as an editor, animator and TypeScript engineer. Let the audience discover something by watching a physical change. Every shot needs a subject, a verb and a consequence. Work in Bahasa Indonesia for the audience. Do the implementation and render when the user asks to make a film.

## Pilih gaya sebelum produksi

Untuk permintaan membuat video, termasuk lewat tag mekara-motion, prompt master atau tugas batch, baca permintaan pengguna dan brief. Jika pengguna sudah memilih kode atau nama gaya, langsung gunakan. Jika belum, tampilkan menu berikut dalam bahasa Indonesia dan TUNGGU satu jawaban sebelum membuat aset, TTS, kode, atau render. Penugasan akun, gaya referensi E14, contoh di README, kata “gas”, dan perintah “langsung render” saja belum menentukan gaya. Untuk pertanyaan, audit, atau perbaikan kecil pada film yang sudah ada, jawab atau pertahankan gaya lama tanpa menu.

**Mau gaya animasi yang mana?**

- A · Editorial — ilustrasi sinematik, kota dan benda sehari-hari
- B · Stick Figure — komedi gerak, ekspresi dan interaksi manusia
- C · Paper Cut — kolase kertas, sobekan dan lipatan
- D · Diagram — alur kerja, transaksi dan data bergerak
- E · Komik — panel, reaksi dan kejutan visual
- F · Isometrik — miniatur toko, gudang dan perjalanan barang
- G · Kinetic Type — kata berubah bentuk untuk menjelaskan makna
- H · Blueprint — sketsa teknis yang dirakit lapis demi lapis
- AUTO · Pilihkan berdasarkan cerita, termasuk variasi per episode

Sesudah pilihan, beri satu rekomendasi dengan alasan konkret untuk topik itu. Contoh jawaban pengguna “B”, “C untuk semua”, “B+D”, atau “AUTO”. Tawarkan galeri lokal Mekara-Styles.html jika tersedia. Jika belum tahu episode, gabungkan permintaan ID atau tema dalam giliran yang sama. Jangan mengarang pilihan pengguna. Jika antarmuka mendukung tombol pilihan, gunakan tombol dengan label yang sama. Di chat biasa cukup teks.

### Cara membaca pilihan

- Kenali kode sebagai token gaya yang berdiri sendiri atau jawaban menu. A01, E14, D01, huruf dalam kata, label akun, judul file dan huruf dalam brief bukan pilihan. “Stickman”, “figur lidi”, dan “stick figure” berarti B. “Kolase” berarti C. “Isometric” berarti F. Pilihan ambigu atau kode tidak tersedia perlu klarifikasi singkat.
- Pesan berisi “pilihin”, “bebas”, “otomatis” atau AUTO yang jelas merujuk gaya memberi izin memilih langsung. Pilih B untuk emosi, C untuk menyusun ulang, D untuk urutan atau kuantitas, E untuk reaksi atau kejutan, F untuk ruang, G untuk permainan kata, H untuk struktur, A untuk pengamatan keseharian. Tulis alasan satu baris. Jangan pilih berdasarkan nama akun.
- Ikat jawaban ke permintaan yang sedang menunggu. Lanjutkan langsung setelah pilihan valid tanpa meminta konfirmasi ulang. Untuk satu batch, tanyakan sekali. Satu kode berlaku ke seluruh batch, beberapa kode dengan tanda + berarti gabungkan maksimal dua dengan gaya pertama dominan dan kedua hanya untuk adegan penjelas. “A atau B” perlu pilihan, kecuali pengguna meminta rekomendasi otomatis. AUTO per batch memilih per cerita dan menghindari tiga episode berturut-turut dengan mekanisme sama.
- Simpan kode pada catatan review per episode. Saat melanjutkan atau merevisi gunakan pilihan terakhir untuk episode itu kecuali diminta mengganti. Tanyakan lagi untuk tugas baru tanpa gaya. Jangan membaca preferensi dari akun atau tab lain. Jika input interaktif tak tersedia, keluarkan menu dan status MENUNGGU GAYA.
- Sebelum produksi, baca resep gaya di bagian berikut. Tiga alternatif konsep dalam proses kreatif adalah variasi adegan dalam gaya terpilih.

## Resep penyutradaraan

Galeri di root repo berisi studi gerak. Buat aset episode sesuai naskah. Ukuran acuan 1080 × 1920, 30 fps. Durasi berikut contoh dalam frame, sesuaikan dengan narasi. Setiap adegan punya satu aksi yang mengubah keadaan dan satu jeda untuk membaca akibatnya.

### A · Editorial
Gunakan warna senja #FF8866, tinta #16223A dan krem #FFF1CF. Pilih satu bentuk yang dikenali dalam dua konteks. Pada E01, matahari di baliho muncul lagi pada kaleng di feed. Geser latar jauh, bangunan dan bingkai dekat dengan rasio 1:3:7. Selaraskan posisi motif saat potongan, tahan 15 frame sebelum reaksi. Jaga wajah pada logo tetap tegak. Uji apakah mata menemukan motif tanpa bantuan teks.

### B · Stick Figure
Garis tinta tebal, latar gading, satu aksen koral pada benda yang berpindah. Gambar panggul, dada, kepala, bahu, siku, tangan, lutut dan kaki sebagai bagian berhubungan. Gunakan rotasi pada sendi, panjang tulang tetap dan kaki tumpuan terkunci. Gerakkan tatapan 3 frame sebelum kepala, lalu bahu dan tangan. Untuk D01, pelanggan menarik benang kusut, menunjuk simpul, lalu melepaskan beban ketika petugas menerimanya. Beri antisipasi 5 frame, aksi 12, reaksi 10. Cek siluet dan titik kontak saat perpindahan.

### C · Paper Cut
Kertas hangat, warna cetak terakota dan hijau tua. Gunakan bentuk sobekan SVG dengan seed tetap. Pada N09, kepingan nama dan alamat tersusun di formulir. Angkat sudut selama 6 frame, lebarkan bayangan sesuai tinggi, geser sambil berputar 4 derajat, ratakan bayangan ketika menempel. Mask mengikuti garis lipatan. Bunyi kertas hanya saat menyentuh. Pastikan urutan lapisan dan teks tidak terbalik.

### D · Diagram
Gunakan jalur tinta, simpul berlabel singkat dan aksen hijau untuk status terkonfirmasi. Pada A06, token pesanan berhenti di gerbang sampai konfirmasi masuk. Gambar jalur dengan strokeDashoffset, gerakkan token di jalur yang sama, lalu ubah label status 4 frame setelah tiba. Bedakan status lewat bentuk dan kata. Pertahankan jumlah objek, labeli angka fiktif “Ilustrasi”, cek hitungannya. Hindari panah bergerak tanpa perubahan keadaan.

### E · Komik
Gunakan bidang kuning, hitam dan putih dengan halftone statis. Pada R03, panel unggahan menyusut saat pertanyaan penonton mengambil ruang. Mulai dari close-up, buka panel kedua lewat mask diagonal selama 7 frame, tahan reaksi 16 frame, lanjutkan ke orang yang menjawab. Pertahankan urutan baca atas ke bawah dan ekor balon yang jelas. Hindari kedipan seluruh layar.

### F · Isometrik
Gunakan lantai mint, sisi biru, bidang atas krem dan satu paket oranye. Proyeksikan koordinat dunia ke layar dengan x=(u-v)×0.866 dan y=(u+v)×0.5-z. Susun objek jauh ke dekat. Pada A10, ikuti satu paket berlabel dari rak ke kurir. Angkat, pindahkan, turunkan, biarkan bayangan di lantai. Pastikan paket tidak menembus rak dan label tetap terbaca saat berpindah.

### G · Kinetic Type
Gunakan sans tebal dengan serif untuk satu kata penekanan. Pada R05 kata DIBUKA membuka celah yang memperlihatkan kursi kosong, lalu HADIR mengisi kursi setelah konfirmasi. Gunakan mask huruf atau path, pisahkan 2–3 kelompok kata, tahan hasil setidaknya 18 frame. Gerak huruf harus memicu perubahan objek. Jangan menjadikan subtitle kedua sebagai ilustrasi. Periksa keterbacaan di ukuran ponsel.

### H · Blueprint
Latar biru tinta, grid tipis, garis putih dan bagian aktif jingga. Pada A07, garis rancangan alat pencari jawaban menyatu dengan buku acuan. Gambar kontur 18 frame, pasang bagian dari arah yang konsisten, sorot hubungan penting, lalu redupkan garis bantu. Pertahankan sudut kamera dan gunakan paling banyak dua anotasi singkat per adegan. Tandai rancangan ilustratif. Periksa arah hubungan dan apakah aksi tetap jelas saat grid disembunyikan.

## Identitas dan pemeriksaan

Baca account dari briefs/episodes.json. Gunakan watermark persis “eralsadewa” untuk akun Eral dan “Mekara” untuk Roby, Awal, Naufal serta demo tanpa akun. Operator Eral yang mengerjakan Roby tetap memakai Mekara. Gunakan satu watermark kecil di kiri atas sepanjang video, kira-kira x=80 dan y=160 pada master vertikal, dengan kontras terjaga. Hindari awalan @, label ganda dan nama operator tambahan. Pisahkan kredit sesi 1ENGAGE × Meta. Tinjau awal, tengah, akhir, transisi rumit, gerak karakter dan posisi watermark. Catat hasil nyata dan status audio.

## 1. Lock the idea

1. Run `npm run brief -- E14` with the requested ID. Read the actual voice, timestamp, source, producer, destination and recent neighboring episodes. For a new ID, obtain the provided script or use an explicitly marked draft. Never infer content from a filename.
2. Treat the two mentorship recordings as source material. Keep partner assignments, kickoff examples, proposal screenshots, private chats, real contact data and team codes out of the artwork and metadata. Use invented examples transparently. Label synthetic numbers “Ilustrasi” visibly. Check calculations. Avoid claims of personal attendance, verbatim quotations or results that cannot be supported.
3. Write a single concrete sentence describing what changes on screen. Sketch three different visual mechanisms in words, choose the one that makes the answer legible without audio. Compare with the last three episodes for that account and the current batch. Change subject, staging or transition when two consecutive ideas use the same trick.
4. Read references/direction.md for staging and references/production.md for the implementation contract. Use references/shots.md when choosing a physical metaphor.

## 2. Direct the cut

Write a compact shot sheet in review/ID.md with source, thesis, account, narrator status and a table of frame range, phrase, visible action, eye destination, sound, and reason to cut. Keep a visible anchor between shots. Default to 3–6 narrative beats for 20–35 seconds. Break that rhythm when the voice demands it. Answer these questions before coding:

- What image would make a stranger pause before reading the title?
- Which one object changes meaning? What evidence is withheld until the reveal?
- Where does the eye land after the cut? What can be removed while keeping the lesson?
- What will the viewer be able to work out when the audio is muted?

Read the hook aloud. Start with the tension immediately. Avoid sponsor bumpers, logos floating on gradients, rhetorical filler, and narration that merely describes the animation. Make the last beat a practical decision or a visual callback. Keep attribution legible in-frame and the source URL in the shot sheet.

## 3. Build a film

Use the installed Remotion version and React. Preserve the reference composition. Add a named component in src/episodes/ID.tsx, register it in Root inside src/index.tsx as Mekara-ID with its own frame duration and cue track. Do not overwrite src/cues.json or public/paper.wav for other IDs. Reuse primitives such as a mask, an easing curve or a baseline. Design at least one custom graphic and action for the new episode.

Use real geometric changes: a path that draws, a stamp that compresses its paper, a word that becomes a label on a moving object, a quantity that visibly accumulates. Keep content meaningful at frame zero, intermediate frames and the last frame. Use one strong focal movement at a time. Follow camera movement with a readable hold. Keep every frame reproducible when rendered out of order. A static layout with kinetic subtitles alone fails review.

## 4. Deliver evidence

Run the checks and inspect the film as described in references/production.md. Revise failed shots before delivery. Report actual paths, dimensions, frame count, audio status, source and what was visually checked. If only stills were produced, call them stills. If voice is absent, a music or effects track does not constitute dubbing. Do not report full-batch completion from a single reference.

For a large batch, work in groups of 3–5, vary the mechanism, update the review log after each group and continue through all IDs requested. Do not generate a directory full of identical card layouts. Use the filenames from the briefs when exporting approved versions. Producer Eral handles both Eral and Roby. T IDs default to solo. A group cut requires actual participation of all eligible members. Never assign Johan production tasks.
