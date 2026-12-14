# BelajarPas

Kuis gaya belajar singkat berbahasa Indonesia untuk siswa SMA dan mahasiswa. Jawab 8 pertanyaan, isi nama dan email, lalu langsung lihat gaya belajar dominanmu — **visual**, **auditori**, atau **kinestetik** — lengkap dengan skor per gaya dan tips belajar yang dipersonalisasi.

🔗 **[Demo Langsung](https://mini-quiz-app-nine.vercel.app/)** — versi live berjalan di Vercel dengan Firebase produksi.

## Tangkapan Layar

| Landing Page | Kuis | Hasil |
| :---: | :---: | :---: |
| <img src="public/screenshots/landing.png" alt="Landing page BelajarPas" width="300"> | <img src="public/screenshots/quiz.png" alt="Halaman kuis 8 soal" width="300"> | <img src="public/screenshots/result.png" alt="Halaman hasil kuis" width="300"> |
| Hero, masalah, manfaat, cara kerja, contoh soal, CTA. | Satu soal per layar, navigasi nomor 1–8, lalu form nama & email. | Gaya dominan, skor per gaya, tips belajar. |

## Fitur

- Kuis 8 soal gaya belajar (visual / auditori / kinestetik), satu soal per layar dengan navigasi nomor; progres tersimpan di sessionStorage.
- Hasil terpersonalisasi: gaya dominan, skor per gaya, dan tips belajar sesuai gaya.
- Landing page lengkap dengan contoh soal asli dan CTA ke kuis.
- Mode terang & gelap — toggle di header, default mengikuti preferensi sistem.
- Hasil tersimpan ke Firestore (Firebase Emulator) dengan Auth anonymous — tanpa akun.
- Responsif untuk layar kecil, tap target ≥44px, dan dukungan `prefers-reduced-motion`.

## Tech Stack

| Komponen | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 |
| Backend lokal | Firebase Emulator Suite (Firestore + Auth anonymous) |
| UI | shadcn/ui, lucide-react, Lenis (smooth scroll) |
| Testing | Vitest (42 unit test) + Playwright (e2e) |
| Tema | next-themes (light/dark, default system) |

## Menjalankan Secara Lokal

Semuanya berjalan lokal — data disimpan di Firebase Emulator, bukan database produksi (versi live di atas memakai Firebase produksi).

1. `npm install`
2. Salin `.env.example` menjadi `.env.local` dan isi variabel client Firebase (untuk dev lokal cukup nilai dummy + host emulator):
   `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID`, plus `NEXT_PUBLIC_FIRESTORE_EMULATOR_HOST=127.0.0.1:8080` dan `NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099`.
3. Jalankan emulator: `npm run emulators` (Firestore :8080, Auth :9099, Emulator UI :4000)
4. Di terminal lain: `npm run dev`, lalu buka http://localhost:3000

Cek kualitas: `npm test` (unit), `npm run test:e2e` (Playwright), `npm run typecheck`, `npm run lint`.

## Struktur Proyek

| Path | Isi |
| --- | --- |
| `app/page.tsx` | Landing page (hero, masalah, manfaat, cara kerja, contoh soal, CTA) |
| `app/quiz/page.tsx` | Kuis 8 soal step-based dengan navigasi nomor + form nama/email |
| `app/result/page.tsx` | Hasil: gaya dominan, skor, tips; dijaga guard sessionStorage |
| `lib/quiz-content.ts` | Soal, skor, dan tips per gaya belajar |
| `lib/firebase.ts` | Koneksi Firebase Emulator (Firestore + Auth anonymous) |
| `components/` | Komponen UI (theme toggle, reveal, dsb.) |
| `public/screenshots/` | Tangkapan layar aplikasi |

## Catatan Pengembangan

- **Waktu:** total ±4–8 jam — kasarnya terbagi antara perencanaan, aplikasi kuis, landing page, dan testing/perbaikan bug di akhir.
- **Workflow:** AI-assisted — mulai dari dokumen requirements, desain teknis, implementasi per fitur dengan commit atomik, lalu QA berbasis checklist plus verifikasi e2e semi-otomatis dengan Playwright.
- **Paling mudah:** landing page dari sisi teknis — markup dan styling sederhana. Tantangannya justru di keputusan copy dan desain (headline, urutan section, CTA) yang butuh pertimbangan lebih lama dari menulis kodenya.
- **Paling sulit:** aplikasi kuis — state multi-langkah di `/quiz` (navigasi per-soal → form) plus integrasi emulator menyimpan bug halus yang hanya muncul di browser: env Firebase tidak ter-inline ke bundle client, dan host emulator tidak terbaca sehingga hasil gagal tersimpan. Keduanya lolos dari unit test dan baru ketahuan saat QA e2e dengan Playwright.

## Keterbatasan

- Data hasil hanya tersimpan di Firebase Emulator lokal (belum ke database produksi). `firestore.rules` untuk koleksi `submissions` bersifat allow-all — **khusus dev/emulator, jangan dipakai di produksi** sebelum diganti dengan rules yang proper.
- Visual check di perangkat nyata dengan lebar ≤480px belum dilakukan.
- Pengujian lintas browser baru di Chromium.
