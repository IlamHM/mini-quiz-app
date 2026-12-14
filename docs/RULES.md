# RULES — BelajarPas

Aturan kerja untuk proyek ini. Ringkas, mengikat, dan hanya yang relevan dengan BelajarPas.

## 1. Stack & Batasan

- Next.js 16 (App Router) + TypeScript strict + Tailwind v4 + shadcn (preset radix-rhea).
- Backend **Firebase Emulator Suite saja** (Firestore `:8080`, Auth `:9099` anonymous, UI `:4000`). **Dilarang menambah database lain** (SQL atau produksi) — proyek ini local-only by design.
- Import alias `@/*` → repo root. Package manager **npm**; `package-lock.json` committed, jangan tambah lockfile lain.

## 2. Validasi & Data

- Semua input divalidasi di boundary lewat `lib/validation.ts` sebelum dipakai/ditulis.
- Nama di-trim; email di-lowercase dan dicek format saja.
- Skor dari `hitungHasil` (`lib/scoring.ts`): total selalu 8; tie-break visual > auditori > kinestetik.
- Timestamp Firestore memakai `serverTimestamp()`.
- Halaman `/result` wajib menjaga sessionStorage `belajarpas:result` (redirect ke `/quiz` jika kosong).

## 3. Kualitas (gate sebelum commit)

- `npm test` — 42 unit test Vitest harus hijau.
- `npm run typecheck` — exit 0.
- `npm run lint` — tanpa error baru.
- Tidak ada typing longgar (`any`) tanpa alasan tertulis.

## 4. Konvensi Commit

- Commit atomik: satu tujuan per commit, lokal saja (jangan push, jangan remote).
- Format: `type: subject` (mis. `feat: ...`, `fix: ...`, `chore: ...`, `docs: ...`).
- Tanpa trailer atribusi/co-author.

## 5. Dokumentasi

- Dokumen proyek tinggal di `docs/`: PRD, ARCHITECTURE, DESIGN, SCHEMA_DATABASE, RULES, PROJECT_STATE.
- Update `docs/PROJECT_STATE.md` bila ada perubahan status/arsitektur yang berarti.
- Jangan menghidupkan kembali working docs sementara yang sudah dihapus — substansinya sudah digabung ke dokumen inti.
