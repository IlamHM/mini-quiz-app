/**
 * BelajarPas — konten kuis statis (SA §2.2 / §3).
 *
 * Kontrak bentuk:
 *   Question { id, text, options: Option[3] }
 *   Option   { id, label, style }
 *   Tips     Record<Style, string[]>  // minimal 3 tips per gaya
 *
 * Setiap soal punya tepat 3 opsi — satu per gaya — dengan urutan opsi
 * diacak per soal agar posisi tidak membocorkan gaya; mapping `style`
 * tetap eksplisit per opsi. Urutan soal tetap (asumsi BA).
 */

export type Style = "visual" | "auditori" | "kinestetik";

export interface Option {
  id: string;
  label: string;
  style: Style;
}

export interface Question {
  id: string;
  text: string;
  options: [Option, Option, Option];
}

export const JUMLAH_SOAL = 8;

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    text: "Saat belajar materi baru, cara yang paling membantumu adalah…",
    options: [
      {
        id: "q1-a",
        label: "Melihat diagram, bagan, atau warna-warni di catatan",
        style: "visual",
      },
      {
        id: "q1-c",
        label: "Langsung mencoba/praktik sendiri",
        style: "kinestetik",
      },
      {
        id: "q1-b",
        label: "Mendengar penjelasan guru atau rekaman materi",
        style: "auditori",
      },
    ],
  },
  {
    id: "q2",
    text: "Kalau menghafal rumus atau istilah, kamu biasanya…",
    options: [
      {
        id: "q2-b",
        label: "Mengulanginya dengan suara keras sampai hafal",
        style: "auditori",
      },
      {
        id: "q2-a",
        label: "Menulis ulang dengan spidol warna dan mind map",
        style: "visual",
      },
      {
        id: "q2-c",
        label: "Menempelkannya di gerakan/aktivitas, misal sambil jalan",
        style: "kinestetik",
      },
    ],
  },
  {
    id: "q3",
    text: "Di kelas, kamu paling fokus ketika…",
    options: [
      {
        id: "q3-c",
        label: "Ada praktikum atau tugas langsung dikerjakan",
        style: "kinestetik",
      },
      {
        id: "q3-a",
        label: "Ada slide dengan gambar dan struktur jelas",
        style: "visual",
      },
      {
        id: "q3-b",
        label: "Guru menjelaskan dan ada diskusi tanya-jawab",
        style: "auditori",
      },
    ],
  },
  {
    id: "q4",
    text: "Saat membaca petunjuk penggunaan sesuatu, kamu lebih suka…",
    options: [
      {
        id: "q4-b",
        label: "Mendengar orang lain menjelaskannya",
        style: "auditori",
      },
      {
        id: "q4-c",
        label: "Langsung mencoba sambil membaca seperlunya",
        style: "kinestetik",
      },
      {
        id: "q4-a",
        label: "Melihat gambar langkah demi langkah",
        style: "visual",
      },
    ],
  },
  {
    id: "q5",
    text: "Kalau catatanmu berantakan, yang kamu lakukan…",
    options: [
      {
        id: "q5-a",
        label: "Merapikan dengan warna, tabel, dan highlight",
        style: "visual",
      },
      {
        id: "q5-b",
        label: "Membahasnya dengan teman supaya lebih paham",
        style: "auditori",
      },
      {
        id: "q5-c",
        label: "Membuat contoh soal dan mengerjakannya",
        style: "kinestetik",
      },
    ],
  },
  {
    id: "q6",
    text: "Menjelang ujian, strategi belajarmu yang paling ampuh…",
    options: [
      {
        id: "q6-c",
        label: "Latihan soal sebanyak mungkin",
        style: "kinestetik",
      },
      {
        id: "q6-b",
        label: "Ikut/bikin kelompok belajar dan saling menjelaskan",
        style: "auditori",
      },
      {
        id: "q6-a",
        label: "Mengulang lewat rangkuman visual dan flashcard",
        style: "visual",
      },
    ],
  },
  {
    id: "q7",
    text: "Kamu paling mudah mengingat…",
    options: [
      {
        id: "q7-b",
        label: "Nama, lagu, dan apa yang orang katakan",
        style: "auditori",
      },
      {
        id: "q7-a",
        label: "Wajah, tempat, dan tampilan halaman buku",
        style: "visual",
      },
      {
        id: "q7-c",
        label: "Pengalaman dan hal yang pernah kamu lakukan",
        style: "kinestetik",
      },
    ],
  },
  {
    id: "q8",
    text: "Kalau belajar online, format favoritmu…",
    options: [
      {
        id: "q8-c",
        label: "Simulasi interaktif atau kuis praktik",
        style: "kinestetik",
      },
      {
        id: "q8-a",
        label: "Video dengan animasi/infografis jelas",
        style: "visual",
      },
      {
        id: "q8-b",
        label: "Podcast atau ceramah audio",
        style: "auditori",
      },
    ],
  },
];

/** Tips per gaya — SA §3, minimal 3 per gaya. */
export const Tips: Record<Style, string[]> = {
  visual: [
    "Ubah materi jadi mind map/diagram dengan warna berbeda per topik.",
    "Gunakan flashcard dan highlight untuk menandai konsep kunci.",
    "Saat membaca, bayangkan materi sebagai gambar atau alur, bukan sekadar teks.",
  ],
  auditori: [
    "Rekam penjelasan (guru/diri sendiri) dan dengarkan ulang sebelum tidur.",
    "Belajar kelompok dan giliran menjelaskan materi dengan suara keras.",
    "Ubah hafalan jadi irama atau lagu sederhana.",
  ],
  kinestetik: [
    "Belajar dengan sesi singkat (25–30 menit) diselingi gerak/istirahat aktif.",
    "Maksimalkan praktikum, eksperimen, dan latihan soal, bukan hanya membaca.",
    "Gunakan objek nyata, peran, atau simulasi untuk memahami konsep abstrak.",
  ],
};
