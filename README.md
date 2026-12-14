# BelajarPas

BelajarPas adalah kuis gaya belajar singkat berbahasa Indonesia untuk siswa SMA dan mahasiswa. Pengguna menjawab 8 pertanyaan, mengisi nama dan email, lalu langsung melihat gaya belajar dominannya — **visual**, **auditori**, atau **kinestetik** — lengkap dengan skor per gaya dan tips belajar yang dipersonalisasi. Proyek ini dibangun sebagai tugas praktik: bagian 3A berupa aplikasi kuisnya, bagian 3B berupa landing page-nya.

<!-- TODO: screenshots — simpan di docs/screenshots/ -->
<!-- screenshot: landing page (/) -->
<!-- screenshot: halaman kuis (/quiz) — 8 soal lalu form nama/email -->
<!-- screenshot: halaman hasil (/result) — gaya dominan, skor, tips -->

## Menjalankan Proyek

Semuanya berjalan lokal — datanya disimpan di Firebase Emulator Suite, bukan database produksi.

1. `npm install`
2. Salin `.env.example` menjadi `.env.local` (nilai demonya langsung bisa dipakai)
3. Jalankan emulator: `npx firebase emulators:start` (Firestore :8080, Auth :9099, Emulator UI :4000)
4. Di terminal lain: `npm run dev`, lalu buka http://localhost:3000

Untuk cek kualitas: `npm test` (42 unit test, Vitest), `npm run typecheck`, dan `npm run lint`.

## Stack dan Cara Pengerjaan

Aplikasinya dibangun dengan **Next.js 16 (App Router) + TypeScript + Tailwind**, dengan backend **Firebase Emulator Suite** — Firestore untuk menyimpan hasil dan Auth anonymous. Alurnya sederhana: landing page (`/`) mengarah ke kuis (`/quiz`, 8 soal lalu form nama/email di route yang sama), kemudian hasil tampil di `/result` yang dijaga sessionStorage dan dilengkapi tombol untuk mengulang kuis.

Pengerjaannya memakai workflow AI-assisted: mulai dari dokumen requirements (BA), lanjut ke desain teknis (SA), lalu implementasi per fitur dengan commit atomik, dan ditutup QA berbasis checklist plus verifikasi e2e semi-otomatis dengan **Playwright**. Total waktu pengerjaan sekitar **4–8 jam**, terbagi kasar antara planning/requirements, aplikasi kuis (3A), landing page (3B), dan testing serta perbaikan bug di akhir.

## Refleksi

Bagian yang paling mudah ternyata justru landing page (3B) dari sisi teknis — markup dan styling-nya sederhana. Tapi justru di situ tantangannya bergeser: keputusan copy dan desain (headline, urutan section, CTA) butuh pertimbangan lebih lama dari menulis kodenya. Sebaliknya, aplikasi kuis (3A) adalah bagian tersulit. State machine dua langkah di `/quiz` (soal → form) plus integrasi emulator menyimpan bug halus yang hanya muncul di browser: env Firebase tidak ter-inline ke bundle client, dan host emulator tidak terbaca sehingga submissions gagal tersimpan. Keduanya lolos dari unit test dan baru ketahuan saat QA dengan Playwright — pelajaran bagus soal batas antara test lokal dan perilaku nyata di browser.

Yang belum selesai, jujur saja: visual check di device nyata dengan lebar ≤480px belum dilakukan, pengujian cross-browser masih terbatas di Chromium, dan push ke remote masih menunggu link GitHub. Sisanya, aplikasi sudah jalan utuh secara lokal.
