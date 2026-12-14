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

## 4. Copy

Seluruh copy berbahasa Indonesia, nada santai tapi jelas, ditujukan ke siswa SMA dan mahasiswa. Hindari jargon teknis; istilah gaya belajar ditulis konsisten: visual, auditori, kinestetik.

## 5. Aksesibilitas

- Urutan heading hierarkis (`h1` sekali per halaman, lalu `h2` per section) — jangan melompat level.
- Kontrol semantik: tombol memakai `<button>`, navigasi memakai `<a>`; pilihan jawaban kuis memakai radio group.
- Kontras warna mengikuti token tema; indikator fokus terlihat.
- Pesan error validasi (kuis dan form) terhubung ke kontrol terkait, tidak hanya warna.
