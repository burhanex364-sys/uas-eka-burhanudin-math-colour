# Math & Color

Math & Color adalah aplikasi pembelajaran interaktif
untuk anak usia 4–5 tahun yang menggabungkan
latihan berhitung sederhana dan aktivitas mewarnai.

## Fitur Aplikasi

- Pilihan kategori buah dan sayur.
- Pilihan objek pembelajaran.
- Soal penjumlahan yang dibuat menggunakan AI.
- Hasil penjumlahan maksimal 5.
- Sketsa objek untuk aktivitas mewarnai.
- Instruksi mewarnai sederhana.

## Teknologi

- HTML
- CSS
- JavaScript
- Vercel Serverless Functions
- OpenRouter AI API

## Struktur Proyek

- index.html
- api/chat.js
- README.md

## Integrasi AI

Aplikasi menggunakan OpenRouter API melalui
endpoint `/api/chat`.

API Key dan model disimpan pada Environment
Variables di Vercel:

- OPENROUTER_API_KEY
- OPENROUTER_MODEL

API Key tidak disimpan di sisi browser.

## Deployment

Aplikasi dijalankan menggunakan Vercel.