# PROJECT_STATE — BelajarPas

**Last Updated:** 2026-12-14 — finalisasi dokumen proyek (firebase-only)
**Current Branch:** `main`
**Status:** Semua fitur selesai; kuis + landing page + integrasi emulator berfungsi.

## 1. Project Summary

BelajarPas: kuis gaya belajar 8 soal (visual/auditori/kinestetik) berbahasa Indonesia untuk siswa SMA dan mahasiswa. Pengguna menjawab kuis, mengisi nama/email, lalu melihat gaya dominan + tips. Data disimpan local-only di Firebase Emulator Suite. Dibangun sebagai tugas praktik (3A aplikasi mini + 3B landing page).

## 2. Tech Stack (Verified)

| Layer | Technology | Source of truth |
|---|---|---|
| Framework | Next.js 16 (App Router) + React 19 | `package.json` |
| Language | TypeScript (strict) | `tsconfig.json` |
| Styling | Tailwind CSS v4 + shadcn (radix-rhea) | `app/globals.css`, `components.json` |
| Backend | Firebase Emulator Suite (Firestore + Auth anonymous) | `firebase.json`, `lib/firebase.client.ts` |
| Testing | Vitest (42 tests) + Playwright (e2e) | `vitest.config.ts`, `playwright.config.ts` |

## 3. Architecture Snapshot

- Routes: `/` (landing), `/quiz` (8 soal → form nama/email), `/result` (sessionStorage guard + tips).
- `lib/`: `quiz-content`, `scoring` (pure `hitungHasil`), `validation`, `submissions` (anonymous auth + offline fallback), `env`, `emulator`, `firebase.client`.
- Data: koleksi Firestore `submissions` (lihat `docs/SCHEMA_DATABASE.md`).
- Emulator: Firestore `:8080`, Auth `:9099`, UI `:4000`; host di-inline ke bundle client.

## 4. Runbook

```bash
copy .env.example .env.local
npx firebase emulators:start
npm run dev        # localhost:3000
npm test           # unit tests
npm run typecheck
npm run lint
```

## 5. Task Board

- [x] Setup repo dari boilerplate (local-only, identitas lokal)
- [x] Landing page (`/`) sections + CTA
- [x] Konten kuis + scoring + unit tests
- [x] Wiring Firebase emulator (anonymous auth, simpan, fallback offline)
- [x] Halaman kuis + hasil dengan session guard
- [x] Fix inline env publik untuk bundle browser (QA-BP-01/02)
- [x] Dokumentasi runbook
- [x] Finalisasi dokumen proyek firebase-only

## 6. Commit History (fitur)

`6ee876f` chore setup → `efbdcf5` landing → `6e6e3cf` scoring → `fee13be` emulator wiring → `193be4c` quiz flow → `8323be1`/`ce0ab1d` env fixes → `1cd462e` runbook → `450faf0` cleanup working docs → (commit ini) finalisasi docs.

## 7. Known Issues / Tech Debt

| ID | Description | Severity |
|---|---|---|
| — | Tidak ada isu terbuka | — |
