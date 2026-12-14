/**
 * BelajarPas — scoring logic (SA §4). Pure function, tanpa dependency
 * React/Firebase agar mudah di-unit-test.
 *
 * Kontrak:
 *   hitungHasil(jawaban: Style[]): { hasil, skor }
 *   Pre-kondisi : jawaban.length === 8, semua elemen valid — throw jika tidak.
 *   Tie-break   : urutan tetap PRIORITAS = ["visual","auditori","kinestetik"]
 *                 (BR-4 — locked, jangan diubah).
 *   Post-kondisi: total skor === 8; hasil ∈ PRIORITAS.
 */

import type { Style } from "@/lib/quiz-content";

export const PRIORITAS: readonly Style[] = [
  "visual",
  "auditori",
  "kinestetik",
] as const;

export const JUMLAH_JAWABAN_WAJIB = 8;

export interface Skor {
  visual: number;
  auditori: number;
  kinestetik: number;
}

export interface HasilScoring {
  hasil: Style;
  skor: Skor;
}

const VALID_STYLES: ReadonlySet<string> = new Set(PRIORITAS);

/**
 * Hitung gaya belajar dominan dari 8 jawaban.
 * Throw `Error` jika jumlah jawaban bukan 8 atau ada elemen tidak valid (BR-3).
 */
export function hitungHasil(jawaban: Style[]): HasilScoring {
  if (!Array.isArray(jawaban) || jawaban.length !== JUMLAH_JAWABAN_WAJIB) {
    throw new Error(
      `hitungHasil: jawaban harus berisi tepat ${JUMLAH_JAWABAN_WAJIB} elemen (BR-3), ` +
        `diterima ${Array.isArray(jawaban) ? jawaban.length : "non-array"}`
    );
  }

  const skor: Skor = { visual: 0, auditori: 0, kinestetik: 0 };

  for (const item of jawaban) {
    if (typeof item !== "string" || !VALID_STYLES.has(item)) {
      throw new Error(
        `hitungHasil: jawaban tidak valid "${String(item)}" — harus salah satu dari ${PRIORITAS.join(", ")}`
      );
    }
    skor[item] += 1;
  }

  // BR-4: pada seri, gaya pertama dalam PRIORITAS menang.
  const hasil: Style = PRIORITAS.reduce((pemenang, gaya) =>
    skor[gaya] > skor[pemenang] ? gaya : pemenang
  );

  return { hasil, skor };
}
