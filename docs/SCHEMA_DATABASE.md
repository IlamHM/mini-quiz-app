# SCHEMA_DATABASE — BelajarPas

Backend: **Firebase Emulator Suite (Firestore) saja, local-only.** Tidak ada database produksi dan tidak ada SQL. Semua dokumen hidup di emulator (`:8080`) selama sesi pengembangan.

## Collection: `submissions`

Menyimpan satu dokumen per pengisian kuis. Retake membuat dokumen baru (tidak menimpa dokumen lama).

| Field | Type | Aturan | Catatan |
|---|---|---|---|
| `nama` | string | di-trim, wajib | Nama tampilan di halaman hasil |
| `email` | string | lowercase, dicek format saja | Tidak diverifikasi kepemilikannya |
| `hasil` | string | salah satu: `"visual"`, `"auditori"`, `"kinestetik"` | Gaya belajar dominan |
| `skor` | map | `{ visual: number, auditori: number, kinestetik: number }`, total = 8 | Hasil `hitungHasil` dari `lib/scoring.ts` |
| `createdAt` | Timestamp | `serverTimestamp()` | Jangan pakai waktu client |

**Penulisan:** dari client lewat `simpanSubmission` (`lib/submissions.ts`) setelah anonymous sign-in ke Auth emulator. Jika emulator mati, penyimpanan gagal dan halaman hasil menampilkan catatan — tidak ada retry antrian.

**Pembacaan:** tidak ada halaman yang membaca koleksi ini; data hanya arsip lokal. Verifikasi manual lewat Emulator UI (`:4000`).

**Security rules (`firestore.rules`):** baseline default-deny; karena data bersifat local-only, tidak ada kebutuhan rules produksi. Jika nanti koleksi diekspos, tulis rules eksplisit per koleksi dan uji dengan Emulator Suite.

**Indexes (`firestore.indexes.json`):** tidak ada query majemuk saat ini — skeleton kosong. Tambahkan entri hanya jika query baru membutuhkannya.

## Aturan Skema

- Semua input divalidasi di boundary (`lib/validation.ts`) sebelum menyentuh Firestore.
- Total `skor` harus selalu 8 — diuji oleh unit test scoring.
- Field `hasil` konsisten dengan nilai tie-break (visual > auditori > kinestetik).
