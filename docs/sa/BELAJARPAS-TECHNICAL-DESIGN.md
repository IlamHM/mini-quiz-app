# BelajarPas — Kuis Gaya Belajar · Desain Teknis (SA)

**Versi 1.0 · 2026-12-14 · Berdasarkan `docs/ba/BELAJARPAS-REQUIREMENTS.md` (locked business rules).**
Stack: Next.js + Firebase Emulator (Firestore + Auth). Target: SMA/mahasiswa. App kecil — desain sengaja ramping.

---

## 1. Arsitektur Overview

### 1.1 Komponen & Halaman

```mermaid
flowchart LR
    subgraph Next.js App
        L["/ (Landing Page)"] -->|CTA| Q["/quiz"]
        Q -->|semua terjawab| F["Form nama/email (di /quiz)"]
        F -->|valid| R["/result"]
        R -->|Ulangi Kuis| Q
    end
    subgraph Client-side
        S["lib/scoring.ts<br/>(pure function)"]
        C["lib/quiz-content.ts<br/>(8 soal + tips statis)"]
        FS["lib/firebase.ts<br/>(client SDK + emulator)"]
    end
    subgraph Firebase Emulator Suite
        FSE["Firestore Emulator :8080"]
        AE["Auth Emulator :9099<br/>(anonymous sign-in)"]
    end
    Q --> C
    Q --> S
    F --> FS --> FSE
    F --> AE
```

### 1.2 State Machine Alur Kuis

```mermaid
stateDiagram-v2
    [*] --> Landing
    Landing --> QuizIdle: klik CTA
    QuizIdle --> Answering: jawab soal (boleh ubah)
    Answering --> Answering: ubah jawaban
    Answering --> ValidationError: submit dgn soal kosong
    ValidationError --> Answering
    Answering --> IdentityForm: 8/8 terjawab
    IdentityForm --> FormError: nama kosong / email invalid
    FormError --> IdentityForm
    IdentityForm --> Result: valid → hitung skor → simpan Firestore
    IdentityForm --> ResultWithWarning: valid tapi emulator mati (BR locked: hasil tetap tampil)
    Result --> QuizIdle: Ulangi Kuis (reset state)
    ResultWithWarning --> QuizIdle
```

State disimpan **in-memory (React state) + sessionStorage** untuk guard `/result` (lihat §6). Tidak perlu state management library.

---

## 2. Desain Data

### 2.1 Firestore Emulator — koleksi `submissions`

Satu koleksi, dokumen flat (junior-friendly, tidak perlu relasi):

| Field | Tipe | Keterangan |
|---|---|---|
| `nama` | string | Trim, non-empty |
| `email` | string | Lowercase, format-check saja (BR-5, tanpa cek duplikat) |
| `hasil` | string | `"visual" \| "auditori" \| "kinestetik"` |
| `skor` | map | `{ visual: number, auditori: number, kinestetik: number }` — total selalu 8 |
| `createdAt` | timestamp | `serverTimestamp()` |

Retake (US-A5) = dokumen baru; tidak ada update/delete. Tanpa security rules kompleks (emulator lokal, BR-6) — cukup rules default allow untuk dev.

### 2.2 Konten kuis statis — `lib/quiz-content.ts`

Struktur (bukan implementasi, hanya kontrak bentuk):

```text
Question { id: string, text: string, options: Option[3] }
Option   { id: string, label: string, style: "visual" | "auditori" | "kinestetik" }
Tips     Record<Style, string[]>  // minimal 3 tips per gaya
```

- 8 soal, tiap soal tepat 3 opsi (satu per gaya), urutan opsi **diacak per soal** di konten agar posisi opsi tidak membocorkan gaya; mapping `style` tetap eksplisit per opsi.
- Urutan soal tetap (asumsi BA).

---

## 3. Konten Kuis (draft, Bahasa Indonesia)

Delapan soal, masing-masing opsi (a=visual, b=auditori, c=kinestetik sebelum diacak):

1. **Saat belajar materi baru, cara yang paling membantumu adalah…**
   - a. Melihat diagram, bagan, atau warna-warni di catatan *(visual)*
   - b. Mendengar penjelasan guru atau rekaman materi *(auditori)*
   - c. Langsung mencoba/praktik sendiri *(kinestetik)*
2. **Kalau menghafal rumus atau istilah, kamu biasanya…**
   - a. Menulis ulang dengan spidol warna dan mind map *(visual)*
   - b. Mengulanginya dengan suara keras sampai hafal *(auditori)*
   - c. Menempelkannya di gerakan/aktivitas, misal sambil jalan *(kinestetik)*
3. **Di kelas, kamu paling fokus ketika…**
   - a. Ada slide dengan gambar dan struktur jelas *(visual)*
   - b. Guru menjelaskan dan ada diskusi tanya-jawab *(auditori)*
   - c. Ada praktikum atau tugas langsung dikerjakan *(kinestetik)*
4. **Saat membaca petunjuk penggunaan sesuatu, kamu lebih suka…**
   - a. Melihat gambar langkah demi langkah *(visual)*
   - b. Mendengar orang lain menjelaskannya *(auditori)*
   - c. Langsung mencoba sambil membaca seperlunya *(kinestetik)*
5. **Kalau catatanmu berantakan, yang kamu lakukan…**
   - a. Merapikan dengan warna, tabel, dan highlight *(visual)*
   - b. Membahasnya dengan teman supaya lebih paham *(auditori)*
   - c. Membuat contoh soal dan mengerjakannya *(kinestetik)*
6. **Menjelang ujian, strategi belajarmu yang paling ampuh…**
   - a. Mengulang lewat rangkuman visual dan flashcard *(visual)*
   - b. Ikut/bikin kelompok belajar dan saling menjelaskan *(auditori)*
   - c. Latihan soal sebanyak mungkin *(kinestetik)*
7. **Kamu paling mudah mengingat…**
   - a. Wajah, tempat, dan tampilan halaman buku *(visual)*
   - b. Nama, lagu, dan apa yang orang katakan *(auditori)*
   - c. Pengalaman dan hal yang pernah kamu lakukan *(kinestetik)*
8. **Kalau belajar online, format favoritmu…**
   - a. Video dengan animasi/infografis jelas *(visual)*
   - b. Podcast atau ceramah audio *(auditori)*
   - c. Simulasi interaktif atau kuis praktik *(kinestetik)*

### Tips per gaya (≥3 per gaya)

**Visual:** (1) Ubah materi jadi mind map/diagram dengan warna berbeda per topik. (2) Gunakan flashcard dan highlight untuk menandai konsep kunci. (3) Saat membaca, bayangkan materi sebagai gambar atau alur, bukan sekadar teks.

**Auditori:** (1) Rekam penjelasan (guru/diri sendiri) dan dengarkan ulang sebelum tidur. (2) Belajar kelompok dan giliran menjelaskan materi dengan suara keras. (3) Ubah hafalan jadi irama atau lagu sederhana.

**Kinestetik:** (1) Belajar dengan sesi singkat (25–30 menit) diselingi gerak/istirahat aktif. (2) Maksimalkan praktikum, eksperimen, dan latihan soal, bukan hanya membaca. (3) Gunakan objek nyata, peran, atau simulasi untuk memahami konsep abstrak.

---

## 4. Kontrak Scoring Logic

Lokasi: **`lib/scoring.ts`** — pure function, tanpa dependency React/Firebase (mudah di-unit-test).

```text
hitungHasil(jawaban: Style[]): { hasil: Style, skor: { visual, auditori, kinestetik } }

Pre-kondisi : jawaban.length === 8, semua elemen valid (BR-3; validasi di UI, fungsi boleh throw jika tidak lengkap)
Proses      : hitung frekuensi per gaya
Tie-break   : jika ada skor tertinggi yang seri, pilih gaya pertama pada urutan tetap
              PRIORITAS = ["visual", "auditori", "kinestetik"]  (BR-4 — locked, jangan diubah)
Post-kondisi: skor.visual + skor.auditori + skor.kinestetik === 8; hasil ∈ PRIORITAS
```

Contoh: `[visual, auditori, visual, kinestetik, auditori, kinestetik, visual, auditori]` → skor 3/3/2 → hasil `visual` (tie-break BR-4).

---

## 5. Integrasi Firebase

### 5.1 Emulator

`firebase.json` (verify terhadap boilerplate — mungkin sudah ada):

```json
{
  "emulators": {
    "auth": { "port": 9099 },
    "firestore": { "port": 8080 },
    "ui": { "enabled": true, "port": 4000 },
    "singleProjectMode": true
  }
}
```

`.env.local` (jangan commit nilai nyata):

```text
NEXT_PUBLIC_FIREBASE_API_KEY=demo-belajarpas
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=demo-belajarpas.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=demo-belajarpas
NEXT_PUBLIC_FIRESTORE_EMULATOR_HOST=127.0.0.1:8080
NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099
```

### 5.2 Pola client SDK — `lib/firebase.ts`

- `initializeApp` sekali (singleton), lalu `connectFirestoreEmulator(db, host, port)` dan `connectAuthEmulator(auth, url)` **hanya jika env emulator host terisi** → file yang sama aman untuk prod nanti.
- **Auth anonymous sign-in** (`signInAnonymously`) dipanggil sekali di awal sesi kuis — tanpa login wall (locked: bukan gerbang login). UID tidak dipakai untuk apa pun selain memenuhi kebutuhan Auth emulator; field UID **tidak** disimpan di dokumen submissions (opsional, boleh ditambah `uid` jika nanti perlu — nice-to-have).
- Penulisan: `addDoc(collection(db, "submissions"), {...})`. Kegagalan (emulator mati) ditangkap di try/catch → tampilkan hasil + catatan ramah: *"Hasilmu tetap tampil, tapi gagal tersimpan karena server lokal sedang tidak aktif."* (locked rule).

---

## 6. Kontrak Halaman & Routing

| Route | Isi | Guard |
|---|---|---|
| `/` | Landing page (US-B1) | — |
| `/quiz` | Kuis 8 soal → (setelah lengkap) form nama/email di route yang sama | — |
| `/result` | Nama, gaya dominan, ≥3 tips, tombol "Ulangi Kuis" | **Wajib sesi hasil**: baca flag+data dari `sessionStorage` (`belajarpas:result`); jika kosong → `redirect("/quiz")` (US-A4) |

Catatan state:
- Jawaban kuis: React state di halaman `/quiz`; disalin ke `sessionStorage` juga agar refresh tidak menghilangkan progres (nice-to-have, bisa ditunda).
- Hasil: ditulis ke `sessionStorage` saat submit sukses (termasuk kasus emulator mati); dibaca oleh `/result`. "Ulangi Kuis" menghapus `belajarpas:result` dan jawaban → state machine kembali ke `QuizIdle`.
- Form nama/email adalah step di dalam `/quiz` (bukan route terpisah) — mengurangi jumlah halaman; sesuai state machine §1.2.

---

## 7. Aturan Validasi

| Field | Aturan | Pesan error (ID) |
|---|---|---|
| Nama | `trim().length > 0` | "Nama wajib diisi." |
| Email | regex sederhana standar: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` (format-check saja, BR-5; lowercase sebelum simpan; tanpa cek duplikat — locked) | "Format email tidak valid. Contoh: nama@email.com" |
| Kuis | 8/8 soal terjawab sebelum submit | "Masih ada soal yang belum dijawab. Jawabanmu tidak hilang — silakan lengkapi soal yang ditandai." |

Soal kosong ditandai visual (mis. border merah); jawaban terisi **tidak** direset (US-A2).

---

## 8. Outline Teknis Landing Page (`/`)

Sections berurutan (US-B1): **Headline** (judul + subjudul singkat) → **Problem** (belajar terasa sulit karena cara tidak cocok) → **Benefits** (3 poin: kenali gaya belajarmu, tips praktis, gratis & tanpa daftar) → **How-it-works** (3 langkah: jawab 8 soal → isi nama & email → lihat hasil + tips) → **CTA** ("Mulai Kuis" → link ke `/quiz`).

Responsif ≤480px: layout satu kolom (flex/grid column), tanpa fixed-width element (no horizontal scroll), tombol CTA min-height ≥44px, font base ≥16px. CTA juga ditempatkan ulang di akhir halaman agar mudah ditekan di mobile.

---

## 9. Checklist Verifikasi

Cara menjalankan:

```powershell
firebase emulators:start   # Firestore :8080, Auth :9099, UI :4000
npm run dev                # Next.js dev server
```

Skrip uji manual (per acceptance criteria):
1. Buka `/` → semua section tampil berurutan; CTA mengarah ke `/quiz`; resize ≤480px → tanpa horizontal scroll.
2. `/quiz` tanpa login → kuis tampil (US-A1). Submit dengan soal kosong → ditolak + soal ditandai + jawaban terisi tetap ada (US-A2).
3. Lengkapi 8 soal → form nama/email tampil. Submit nama kosong / email invalid → pesan error, tidak tersimpan (US-A3).
4. Submit valid → cek Emulator UI (`:4000`) dokumen baru di `submissions` dengan field lengkap → `/result` tampil nama + gaya + ≥3 tips (US-A4).
5. Matikan emulator → submit → hasil tetap tampil + catatan gagal simpan (locked rule).
6. Buka `/result` di tab baru (sessionStorage kosong) → redirect ke `/quiz` (US-A4).
7. "Ulangi Kuis" → jawaban kosong, alur penuh ulang, entri baru di Firestore (US-A5).
8. Tie-break: jawab 4 visual / 4 auditori → hasil harus `visual` (BR-4).

**Test yang diharapkan:** unit test untuk `lib/scoring.ts` adalah yang utama (skor normal, tie-break 2 arah, tie-break 3 arah, throw saat input tidak lengkap). Validasi form (regex email, nama kosong) sebagai unit test sekunder. E2E manual cukup untuk skala app ini.

---

## 10. Asumsi — Wajib Diverifikasi Terhadap Boilerplate

Boilerplate `moyen-boilerplate` belum di-clone; PM/specialist wajib memverifikasi:

1. **Versi Next.js & router** — desain mengasumsikan App Router (`app/page.tsx`, `app/quiz/page.tsx`, `app/result/page.tsx`); jika Pages Router, sesuaikan nama file, kontrak route tetap sama.
2. **`firebase.json` / `.env.local` existing** — boilerplate mungkin sudah membawa konfigurasi emulator; gabungkan port, jangan duplikat.
3. **Versi firebase client SDK** — pola `connectFirestoreEmulator`/`connectAuthEmulator` mengasumsikan SDK v9+ modular.
4. **Lokasi folder `lib/`** — jika boilerplate memakai `src/`, maka `lib/` menjadi `src/lib/`; kontrak fungsi tidak berubah.
5. **Setup testing** — sesuaikan runner unit test yang sudah ada di boilerplate (Jest/Vitest).
6. **Bahasa & styling bawaan** — TypeScript diasumsikan; jika boilerplate JS polos, drop anotasi tipe, kontrak tetap berlaku.

### Over-Engineering Notes (ditunda untuk MVP)
- Caching konten kuis, queue untuk penyimpanan submission, dedup/audit submissions — **tidak diperlukan** untuk app lokal 1 koleksi; tunda.
- Persistensi jawaban ke sessionStorage saat refresh — nice-to-have, boleh ditunda.
