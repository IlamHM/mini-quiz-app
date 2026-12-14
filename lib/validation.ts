/**
 * BelajarPas — validator form identitas (SA §7). Diletakkan di lib/ agar
 * bisa dipakai ulang oleh FE. Pure function, tanpa dependency React/Firebase.
 */

/** Regex format-check sederhana (BR-5 — tanpa cek duplikat, locked). */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Nama valid: setelah trim, panjang > 0. */
export function isNamaValid(nama: string): boolean {
  return typeof nama === "string" && nama.trim().length > 0;
}

/** Email valid: lolos format-check EMAIL_REGEX (BR-5). */
export function isEmailValid(email: string): boolean {
  return typeof email === "string" && EMAIL_REGEX.test(email);
}
