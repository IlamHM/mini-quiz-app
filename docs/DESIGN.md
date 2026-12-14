# DESIGN — BelajarPas

Keputusan desain untuk landing page (`/`) dan konvensi UI proyek.

## 1. Urutan Section Landing Page (3B)

Urutan mengikuti alur pengunjung dari pertama membuka halaman sampai menekan tombol ke kuis:

1. **Headline** — janji utama dalam satu kalimat: kenali gaya belajarmu dalam 8 soal.
2. **Masalah** — banyak siswa/mahasiswa belajar dengan cara yang tidak cocok dengan gaya mereka.
3. **Manfaat** — hasil visual/auditori/kinestetik + tips praktis yang langsung bisa dipakai.
4. **Cara kerja** — tiga langkah: jawab 8 soal → isi nama & email → lihat hasil + tips.
5. **CTA** — tombol jelas menuju `/quiz`, diulang di akhir halaman.

Rasional: pengunjung pertama-tama butuh tahu "ini apa" (headline), lalu "kenapa peduli" (masalah → manfaat), lalu "bagaimana" (cara kerja), baru diminta bertindak (CTA). CTA tidak muncul sebelum nilai produk dipahami.

## 2. Mobile (≤480px)

- Layout satu kolom penuh; tidak ada grid multi-kolom di breakpoint kecil.
- Tidak boleh ada horizontal scroll — semua konten fluid, gambar/teks membungkus.
- Target sentuh CTA dan kontrol ≥44px tinggi minimum.
- Padding halaman cukup agar teks tidak menempel di tepi layar.

## 3. Design System (shadcn + Tailwind v4)

- Komponen dari preset shadcn (radix-rhea) yang sudah terpasang di `components/ui/` — jangan menambah komponen di luar preset.
- Token tema oklch di `app/globals.css`; dukungan dark/light via `next-themes`.
- Ikon Lucide saja; utilitas `cn()` dari `@/lib/utils` untuk kelas kondisional.
- Font: Instrument Sans (`--font-sans`) + Geist Mono (`--font-mono`) via `next/font/google`.

## 3.1 Palet Warna — "Playful Learning"

Palet playful-energik untuk audiens SMA/mahasiswa: violet sebagai warna utama, coral sebagai aksen hangat, kuning lembut sebagai secondary. Token oklch di `app/globals.css` (nilai hex di bawah aproksimasi untuk referensi).

| Token | Light | Dark | Catatan kontras |
| --- | --- | --- | --- |
| `--background` | `#FAF7F1` (krem hangat) | `#231E2E` | — |
| `--foreground` | `#37304A` | `#F3F0F7` | ~11:1 di light (AAA), ~12:1 di dark |
| `--primary` | `#6D28D9` (violet) | `#A78BFA` | foreground putih di light ~5,7:1 (AA) |
| `--primary-foreground` | `#FCFAFF` | `#2A2340` | — |
| `--secondary` | `#F5E58C` (kuning lembut) | `#322A44` | secondary-foreground gelap ~7:1 di light |
| `--secondary-foreground` | `#4A3E22` | `#EFE3A8` | — |
| `--muted` | `#F0EDF5` | `#282234` | — |
| `--muted-foreground` | `#6B6284` | `#B4ACC4` | ~4,8:1 di light (AA), ~7:1 di dark |
| `--accent` | `#FBE5DB` (coral pucat) | `#38252E` | — |
| `--accent-foreground` | `#71341F` | `#EBCDBE` | ~6:1 di light (AA) |
| `--ring` | `#6D28D9` | `#A78BFA` | fokus terlihat di semua surface |
| `--chart-1..5` | violet `#6D28D9`, coral `#E2603C`, teal `#3AA8B8`, kuning `#DEC22E`, pink `#D84F8A` | varian terang | hanya untuk chart |

Aturan: teks body selalu `--foreground`/`--muted-foreground` di atas `--background`/`--card`; jangan menaruh teks di atas `--primary` selain `--primary-foreground`.

## 3.2 Motion

- **Smooth scroll**: Lenis (`components/lenis-provider.tsx`), app-wide, durasi 0,9s easing kubik; dilewati saat `prefers-reduced-motion`.
- **Entrance reveal**: `<Reveal/>` (`components/reveal.tsx`) — IntersectionObserver + transisi opacity/translateY 0,5s, stagger 80–100ms antar-item. Hanya transform & opacity.
- **Transisi antar-step halaman**: kelas `animate-fade-up` (keyframes `fade-up` 0,4s) pada `<main>` kuis & hasil.
- Semua animasi nonaktif total saat `prefers-reduced-motion: reduce`.

## 3.3 Ikon (Lucide)

Semua ikon dari `lucide-react` (sudah terpasang, tidak ada dependensi baru). Konsisten stroke default Lucide, dekoratif → `aria-hidden="true"`, warna mengikuti token (teks inherit / `text-primary`).

| Lokasi | Ikon |
| --- | --- |
| Landing · Masalah | `BookOpen` (sulit mengingat), `Users` (kelompok tak cocok), `BatteryLow` (cepat lelah) |
| Landing · Manfaat | `Eye` (kenali gaya), `Lightbulb` (tips praktis), `Gift` (gratis tanpa daftar) |
| Landing · Cara kerja | `ListChecks` (jawab 8 soal), `Mail` (nama & email), `Trophy` (hasil + tips) |
| Landing · Pratinjau kuis | `Sparkles` (catatan "8 soal") |
| CTA | `ArrowRight` pada tombol ke `/quiz` |
| Kuis (`/quiz`) | `ClipboardList` (progres soal), `CheckCircle2` (soal terjawab), `Loader2` spin saat submit (nonaktif saat reduced-motion), `ArrowRight` di CTA |
| Hasil (`/result`) | `Eye`/`Ear`/`Hand` per gaya (visual/auditori/kinestetik) di judul hasil & skor, `Lightbulb` di heading tips, `RotateCcw` di tombol ulangi |

## 3.4 Pratinjau Kuis di Landing

Section "Seperti Apa Soalnya?" ditempatkan setelah Cara Kerja dan sebelum CTA akhir — pengunjung sudah paham nilai & alur, lalu melihat bukti nyata pengalaman kuis sebelum diminta bertindak.

- Konten memakai soal asli: `QUESTIONS[0]` dari `lib/quiz-content.ts` (teks soal + 3 opsi) — tidak ada copy tiruan.
- Statis (bukan radio interaktif): opsi dirender sebagai list dengan bullet lingkaran dekoratif + hover `bg-muted/50`, meniru gaya jawaban kuis tanpa menjanjikan interaksi di landing.
- Motion konsisten: `Reveal` stagger 100ms, `hover:shadow-md` pada card; semua nonaktif saat `prefers-reduced-motion`.
- CTA "Coba Sekarang" di bawah pratinjau mengarah ke `/quiz`.

## 3.5 Ilustrasi

Aset ilustrasi di `public/`: `undraw_illustrations.svg` (13KB, undraw.co — dua orang belajar/mengisi dokumen, aksen ungu `#6C63FF` yang senada dengan `--primary` violet).

| Aset | Penempatan | Alasan |
| --- | --- | --- |
| `undraw_illustrations.svg` | Hero (`/`), kolom kanan di desktop, di bawah teks+CTA di mobile | Mengisi area hero yang sebelumnya kosong; temanya (belajar bareng, dokumen/checklist) selaras dengan janji produk "kenali gaya belajar lewat 8 soal". |

Keputusan implementasi:

- Satu aset saja tersedia, jadi hanya dipakai di hero — tidak dipaksakan ke section lain agar tetap bermakna.
- **Backdrop container**: ilustrasi punya elemen gelap (`#090814`/`#2F2E41`) dan kertas putih; diberi container `rounded-2xl border bg-card shadow-sm` supaya tetap terbaca di tema light maupun dark tanpa mengubah aset.
- `next/image` dengan `width/height` 960×888 (rasio asli) — tidak ada layout shift; `priority` karena di atas fold. Ukuran dibatasi `max-w-sm` (mobile) / `md:max-w-md` agar tidak mendorong CTA terlalu jauh ke bawah di layar kecil.
- Dekoratif → `alt=""` (konten visual mengulang makna headline; deskripsi ilustrasi tidak menambah informasi untuk screen reader).
- Reveal konsisten: kolom ilustrasi pakai `delay={200}`, selaras dengan stagger hero.

## 4. Copy

Seluruh copy berbahasa Indonesia, nada santai tapi jelas, ditujukan ke siswa SMA dan mahasiswa. Hindari jargon teknis; istilah gaya belajar ditulis konsisten: visual, auditori, kinestetik.

## 5. Aksesibilitas

- Urutan heading hierarkis (`h1` sekali per halaman, lalu `h2` per section) — jangan melompat level.
- Kontrol semantik: tombol memakai `<button>`, navigasi memakai `<a>`; pilihan jawaban kuis memakai radio group.
- Kontras warna mengikuti token tema; indikator fokus terlihat.
- Pesan error validasi (kuis dan form) terhubung ke kontrol terkait, tidak hanya warna.
