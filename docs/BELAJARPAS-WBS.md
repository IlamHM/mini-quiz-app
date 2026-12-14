# BelajarPas — PM WBS & Tracking (Bagian 3)

**Versi 1.0 · 2026-12-14 · PM: Sinta**
Sumber kebenaran: `docs/ba/BELAJARPAS-REQUIREMENTS.md` + `docs/sa/BELAJARPAS-TECHNICAL-DESIGN.md`.

## Locked Decisions (jangan diubah)
- Next.js + Firebase Emulator (Firestore :8080, Auth :9099 anonymous, no login wall)
- Clone https://github.com/IlamHM/moyen-boilerplate → `E:\Pribadi\LKP\`; hapus git remote; hapus `docs/guides`, `docs/rules`, `.github/agents` dari boilerplate; PERTAHANKAN `docs/ba`, `docs/sa`, `docs/pm` (dokumen proyek kita)
- Landing page `/` benar-benar dibangun (3B+)
- Commit lokal saja; TANPA remote/push; git identity lokal placeholder: `BelajarPas Dev <dev@belajarpas.local>`; tanpa co-author trailers
- Tie-break visual > auditori > kinestetik; email format-check only; emulator mati → hasil tetap tampil + catatan ramah
- **Commit per fitur (atomic, one feature per commit)** agar mudah di-review

## WBS (ordered, dependencies)

| # | Task | Assignee | Depends | Estimate | Buffer | Assumptions |
|---|---|---|---|---|---|---|
| T1 | Clone boilerplate ke `E:\Pribadi\LKP`, hapus remote, hapus folder docs/guides+docs/rules+.github/agents, set local git identity, verifikasi asumsi SA §10 (Next version, router, firebase config, test runner, TS/JS, src/) → **commit 1: chore repo setup & cleanup** | Backend Developer | — | 0.5d | +0.5d | Repo publik bisa di-clone; struktur tidak radikal menyimpang |
| T2 | Quiz content + scoring: `lib/quiz-content.ts` (8 soal + tips), `lib/scoring.ts` + unit test (normal, tie-break 2 & 3 arah, throw input tidak lengkap) → **commit 2: feat quiz content & scoring + tests** | Backend Developer | T1 | 0.5d | +0.25d | Runner test sesuai boilerplate |
| T3 | Firebase wiring: `lib/firebase.ts` (singleton, emulator connect by env, anonymous sign-in, addDoc + try/catch fallback), firebase.json, .env.example → **commit 3: feat firebase emulator wiring** | Backend Developer | T1 | 0.5d | +0.25d | SDK v9+ modular |
| T4 | Halaman `/quiz` (8 soal, validasi lengkap, tandai soal kosong tanpa reset jawaban, step form nama/email + validasi) dan `/result` (sessionStorage guard → redirect /quiz, nama+gaya+≥3 tips, tombol Ulangi Kuis), mobile ≤480px → **commit 4: feat quiz flow pages** | Frontend Developer | T2,T3 | 1d | +0.5d | App Router sesuai verifikasi T1 |
| T5 | Landing page `/` (headline→problem→benefits→how-it-works→CTA, responsif ≤480px, CTA ≥44px) → **commit 5: feat landing page** | Frontend Developer | T1 | 0.5d | +0.25d | Bisa paralel dengan T2/T3 |
| T6 | QA verify: jalankan emulator + dev server, checklist SA §9 (8 skenario) + unit test pass | QA Engineer | T2–T5 | 0.5d | +0.5d | Emulator jalan di mesin lokal |
| T7 | Docs tidy: README cara menjalankan (`firebase emulators:start` + `npm run dev`) → **commit 6: docs run instructions** | Backend Developer | T6 | 0.25d | +0.25d | — |

**Critical path:** T1 → T2/T3 → T4 → T6 → T7. (T5 paralel setelah T1.)
**Total estimate:** ~3.75d + ~2.25d buffer.

**Commit plan (atomic per feature, urutan):**
1. `chore: setup repo from boilerplate (remove remote, cleanup guides/rules/agents, local identity)`
2. `feat: quiz content and scoring logic with unit tests`
3. `feat: firebase emulator wiring (anonymous auth, firestore save, offline fallback)`
4. `feat: quiz flow pages (/quiz + /result with session guard)`
5. `feat: landing page (/) sections and CTA`
6. `docs: how to run (emulators + dev server)`

## Risk Register

| Risk | Prob | Impact | Mitigation |
|---|---|---|---|
| Clone gagal / repo tidak ada | Low | High | STOP, laporkan blocker ke user |
| Boilerplate Pages Router / JS polos / beda runner test | Med | Med | SA §10 antisipasi; specialist adaptasi kontrak, laporkan deviasi ke PM |
| Firebase emulator tidak terinstall/port bentrok | Med | Med | Cek `firebase --version`; pakai port default; eskalasi jika gagal |
| Deletion salah sasaran (menghapus docs proyek kita) | Low | High | Hanya hapus `docs/guides`, `docs/rules`, `.github/agents` — eksplisit di T1 |
| Remote ter-push tidak sengaja | Low | High | Hapus remote di T1 sebelum commit; verifikasi `git remote -v` kosong |
| Commit tercampur antar fitur | Med | Low | Urutan implementasi mengikuti commit plan; 1 fitur = 1 commit |

## Status Tracking

| Task | Status | Notes |
|---|---|---|
| T1 | in-progress | Delegated ke Backend Developer |
| T2 | todo | |
| T3 | todo | |
| T4 | todo | |
| T5 | todo | |
| T6 | todo | |
| T7 | todo | |
