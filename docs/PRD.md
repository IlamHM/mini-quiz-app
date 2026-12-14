# PRD — BelajarPas (Kuis Gaya Belajar)

## 1. Overview

**BelajarPas** adalah kuis gaya belajar berbahasa Indonesia: pengguna menjawab 8 pertanyaan, mengisi nama dan email, lalu melihat hasil gaya belajar dominan — **visual**, **auditori**, atau **kinestetik** — beserta skor per gaya dan tips belajar yang dipersonalisasi.

Proyek ini dibangun sebagai tugas praktik (bagian 3A: aplikasi mini; bagian 3B: landing page). Fokusnya adalah perancangan yang jelas dan pengalaman pengguna yang utuh, bukan produk komersial.

## 2. Target Users

| Pengguna | Kebutuhan |
|---|---|
| Siswa SMA | Mengenali cara belajar yang paling cocok, cepat dan tanpa akun |
| Mahasiswa | Refleksi singkat gaya belajar + tips yang bisa langsung dipakai |

## 3. Fitur

1. **Landing page (`/`)** — headline, masalah, manfaat, cara kerja, dan CTA menuju kuis (deliverable 3B).
2. **Kuis 8 soal (`/quiz`)** — setiap jawaban menambah skor ke satu gaya; validasi mewajibkan semua 8 soal terjawab sebelum lanjut (deliverable 3A).
3. **Formulir nama/email** — langkah di route `/quiz` yang sama, diisi sebelum hasil tampil; email hanya dicek formatnya.
4. **Halaman hasil (`/result`)** — nama, gaya dominan, skor per gaya, dan minimal 3 tips. Ada penjaga sessionStorage (`belajarpas:result`); akses tanpa hasil diarahkan kembali ke `/quiz`. Tombol **Ulangi Kuis** memulai entri baru.
5. **Penyimpanan lokal-only** — setiap hasil disimpan sebagai dokumen baru di Firestore Emulator (koleksi `submissions`, anonymous auth). Jika emulator mati, hasil tetap tampil dengan catatan gagal simpan.

## 4. Aturan Bisnis

- Skor dihitung dari 8 jawaban (lihat `lib/scoring.ts`).
- **Tie-break:** jika skor imbang, prioritas visual > auditori > kinestetik.
- Nama di-trim; email di-lowercase dan hanya divalidasi formatnya.
- Retake = dokumen `submissions` baru (tidak menimpa).

## 5. Out of Scope

- Login/akun sungguhan, data produksi, hosting berbayar.
- Fitur sosial (share, leaderboard), analitik, i18n.

## 6. Non-Functional Requirements

| ID | Requirement | Target |
|----|---|---|
| NFR-1 | Typecheck clean | `npm run typecheck` exit 0 |
| NFR-2 | Unit test hijau | `npm test` (42 tests, Vitest) |
| NFR-3 | Local-only data | Semua data di Firebase Emulator Suite; tidak ada backend produksi |
| NFR-4 | Aksesibilitas | Urutan heading benar, kontrol semantik, target sentuh ≥44px di mobile |
| NFR-5 | Mobile ≤480px | Satu kolom, tanpa horizontal scroll |
