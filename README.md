# Math & Color

Media belajar anak usia 3–5 tahun yang memadukan berhitung sederhana dan pengenalan warna.

## Struktur proyek

- index.html — halaman permainan.
- css/style.css — tampilan dan tata letak responsif.
- js/main.js — pengendali permainan.
- js/data/levels.js — data 50 level dan tingkat kesulitan.
- js/data/animals.js — katalog dan sketsa hewan.
- js/game/engine.js — soal, pilihan jawaban, dan pemeriksaan jawaban.
- js/game/progress.js — catatan percobaan dan nilai permainan.
- js/ai/parent-report.js — permintaan catatan belajar ke endpoint AI.
- js/ui/render.js — tampilan level, sketsa, dan laporan orang tua.
- api/chat.js — fungsi server Vercel yang menghubungi OpenRouter.

## GitHub, Vercel, dan OpenRouter

Permainan mencatat percobaan jawaban dan memberi 10 poin untuk tiap level yang diselesaikan tanpa mengurangi nilai saat jawaban salah. Catatan AI tersedia untuk orang tua setelah anak menyelesaikan level; AI memberi pengamatan dan saran, bukan diagnosis.

Impor repositori GitHub ke Vercel. Tambahkan OPENROUTER_API_KEY dan OPENROUTER_MODEL (ID model gratis pilihanmu dari OpenRouter) pada Environment Variables Vercel untuk mengaktifkan endpoint /api/chat. Setelah mengubah Environment Variables, lakukan redeploy. Untuk pengembangan lokal, salin .env.example menjadi .env, isi konfigurasi, lalu gunakan Vercel CLI dengan perintah vercel dev.

Jangan menaruh API key di HTML atau JavaScript browser. Jangan commit file .env. Catatan progres permainan disimpan sementara di memori sesi browser dan tidak mencakup nama atau identitas anak.
