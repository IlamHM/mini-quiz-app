# ARCHITECTURE — BelajarPas

Aplikasi Next.js 16 (App Router) + TypeScript strict + Tailwind v4 + shadcn. Backend **Firebase Emulator Suite saja** (local-only; tidak ada database produksi, tidak ada SQL).

## 1. Routes

| Route | Tipe | Peran |
|---|---|---|
| `/` | Landing page | Headline → problem → benefits → how-it-works → CTA ke `/quiz` |
| `/quiz` | Client page | State machine dua langkah: (1) 8 soal dengan validasi lengkap, (2) form nama/email di route yang sama |
| `/result` | Client page | Menampilkan nama + gaya dominan + skor + ≥3 tips; dijaga sessionStorage `belajarpas:result` — jika kosong, redirect ke `/quiz`. Menampilkan catatan jika simpan ke emulator gagal. Tombol "Ulangi Kuis" memulai entri baru. |

## 2. Modul `lib/`

| Modul | Isi |
|---|---|
| `lib/quiz-content.ts` | 8 soal + tips per gaya (sumber konten tunggal) |
| `lib/scoring.ts` | `hitungHasil` — pure function; total skor = 8; tie-break visual > auditori > kinestetik |
| `lib/validation.ts` | Validasi jawaban kuis lengkap dan format nama/email |
| `lib/submissions.ts` | `simpanSubmission` — anonymous sign-in + simpan dokumen ke Firestore; fallback offline (hasil tetap tampil, catat kegagalan) |
| `lib/env.ts` | Validasi env `NEXT_PUBLIC_FIREBASE_*` saat boot (Zod) |
| `lib/emulator.ts` | Helper koneksi emulator (env-guarded) |
| `lib/firebase.client.ts` | Inisialisasi client SDK; guard `getApps()` agar tidak double-init; host emulator di-inline ke bundle client |

## 3. Firebase Emulator Wiring

- **Firestore:** `:8080`, **Auth:** `:9099` (anonymous sign-in), **Emulator UI:** `:4000`. Konfigurasi di `firebase.json`.
- Semua data bersifat lokal — emulator harus berjalan sebelum `npm run dev` (`npx firebase emulators:start`).
- Host emulator diekspos ke bundle browser lewat env publik yang di-inline saat build (QA-BP-01/02).
- Auth hanya anonymous; tidak ada kredensial pengguna sungguhan.

## 4. Alur Data (state machine)

```mermaid
flowchart LR
  A[/ / landing /] --> B[/quiz: jawab 8 soal/]
  B -->|validasi lengkap| C[/quiz: form nama+email/]
  C --> D[simpanSubmission → Firestore emulator]
  D --> E[tulis sessionStorage belajarpas:result]
  E --> F[/result/]
  F -->|sessionStorage kosong| B
  F -->|Ulangi Kuis| B
```

## 5. Kontrak Scoring

- Input: 8 jawaban, masing-masing memetakan ke satu gaya.
- Output: `{ hasil: "visual" | "auditori" | "kinestetik", skor: { visual, auditori, kinestetik } }` dengan total 8.
- `hitungHasil` murni (pure) — mudah diuji; 42 unit test Vitest menutup scoring, validasi, dan konten.

## 6. Aturan Arsitektur

- Server Components by default; `"use client"` hanya di `/quiz` dan `/result` (interaktivitas + sessionStorage).
- Data hanya ditulis dari client ke emulator lokal — tidak ada server action atau route handler DB.
- Timestamp memakai `serverTimestamp()`, bukan waktu client.
- Import alias `@/*` → repo root; package manager npm dengan lockfile committed.
