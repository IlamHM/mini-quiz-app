# BelajarPas — Kuis Gaya Belajar · Requirements (BA) — Bagian 3 Saja

**Versi 1.0 · 2026-12-14 · Draft untuk review.** Produk fiktif, target: siswa SMA & mahasiswa. Hanya requirements bisnis — tanpa desain teknis.

## 1. Ruang Lingkup
- **3A:** Mini app kuis 8 soal → form nama & email → halaman hasil (visual/auditori/kinestetik) + tips singkat.
- **3B:** Rencana landing page terdokumentasi. **3B+:** Landing page benar-benar dibangun dan bisa dibuka.
- Data dummy/lokal via Firebase Emulator (Firestore + Auth) — keputusan user, bukan gerbang login.

## 2. User Stories & Acceptance Criteria

### Epic A — Kuis (3A)

**US-A1 Memulai kuis [MUST]** — Sebagai pengunjung, saya ingin memulai kuis tanpa login, agar langsung mengetahui gaya belajar saya.
- **Given** pengunjung membuka halaman kuis, **When** dimuat, **Then** kuis tampil tanpa login/registrasi; tiap soal punya pilihan jelas, satu jawaban per soal.

**US-A2 Menjawab 8 soal [MUST]** — jawaban tersimpan dan bisa diubah sebelum submit.
- **Given** ada soal belum dijawab, **When** submit, **Then** ditolak, soal kosong ditandai, jawaban terisi tidak hilang.
- **Given** semua terjawab, **When** submit, **Then** lanjut ke form nama/email (hasil belum tampil).

**US-A3 Form nama & email [MUST]** — wajib sebelum hasil.
- Format email invalid atau nama kosong → pesan error, tidak tersimpan.
- Valid → tersimpan ke Firestore emulator (nama, email, hasil, timestamp) → halaman hasil tampil.
- Gagal simpan (emulator mati) → pesan error ramah; hasil tidak hilang.

**US-A4 Halaman hasil [MUST]** — tampil nama, gaya dominan, ≥3 tips sesuai gaya; tombol "Ulangi Kuis"; akses URL hasil tanpa sesi → redirect ke awal kuis.

**US-A5 Retake [SHOULD]** — retake mengosongkan jawaban, mengulang alur penuh, tersimpan sebagai entri baru.

### Epic B — Landing Page (3B/3B+)

**US-B1 Landing page informatif [MUST]** — berurutan: headline → problem → benefits → how-it-works → CTA ke kuis. Mobile (≤480px): tanpa horizontal scroll, CTA mudah ditekan (≥44px).

**US-B2 Rencana terdokumentasi [MUST]** — memuat headline, problem, benefits, how-it-works, CTA, alur pengunjung (landing → CTA → kuis → hasil), satu catatan mobile.

## 3. Business Rules — Scoring
- **BR-1:** 8 soal; tiap opsi memetakan ke satu gaya.
- **BR-2:** Skor = jumlah jawaban per gaya; tertinggi menang.
- **BR-3:** Semua soal wajib terjawab; tak ada skor parsial.
- **BR-4:** Tie-break → prioritas urutan tetap visual > auditori > kinestetik (lihat catatan di bawah).
- **BR-5:** Email divalidasi format saja; tak ada verifikasi nyata.
- **BR-6:** Data lokal saja; tak ada sinkron produksi.

## 4. Out of Scope
Login wall, DB produksi/hosting berbayar, pembayaran, verifikasi/pengiriman email, dashboard admin, multi-bahasa, bagian tugas lain & refleksi, setup boilerplate/clone (specialist lain).

## 5. Assumptions & Open Questions
**Asumsi:** konten soal/tips statis dari tim; tak perlu dedup email; urutan soal tetap.

**Open questions (butuh keputusan user):**
1. **Tie-break skor seri:** (a) urutan tetap visual > auditori > kinestetik, (b) tampilkan hasil "campuran", atau (c) soal penentu? *Rekomendasi BA: (a).*
2. **Validasi email:** cukup format-check atau cek duplikat di Firestore? *Rekomendasi BA: format-check saja.*
3. **Emulator mati saat submit:** hasil tetap tampil dengan catatan gagal simpan, atau blokir? *Rekomendasi BA: tampilkan + catatan.*