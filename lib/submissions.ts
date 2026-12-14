/**
 * BelajarPas — penyimpanan submission ke Firestore Emulator (SA §2.1 / §5.2).
 *
 * - Memakai `firestore` dari `@/lib/firebase.client` (client SDK + emulator
 *   bila env host terisi).
 * - Anonymous sign-in (`signInAnonymously`) dipanggil sekali per sesi — UID
 *   TIDAK disimpan di dokumen (locked SA §5.2).
 * - Kegagalan simpan (emulator mati) ditangkap → kembalikan result
 *   terdiskriminasi `tersimpan: false` agar UI tetap menampilkan hasil +
 *   catatan ramah (locked rule).
 */

import {
  connectAuthEmulator,
  getAuth,
  signInAnonymously,
  type Auth,
} from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

import { getAuthEmulatorTarget, runOnce } from "@/lib/emulator";
import { firebaseApp, firestore } from "@/lib/firebase.client";
import type { Skor } from "@/lib/scoring";
import type { Style } from "@/lib/quiz-content";

/** Catatan ramah saat emulator mati (locked rule SA §5.2) — diekspor untuk FE. */
export const CATATAN_GAGAL_SIMPAN =
  "Hasilmu tetap tampil, tapi gagal tersimpan karena server lokal sedang tidak aktif.";

export interface SubmissionInput {
  nama: string;
  email: string;
  hasil: Style;
  skor: Skor;
}

export type SimpanSubmissionResult =
  | { tersimpan: true; id: string }
  | { tersimpan: false; error: unknown };

let authInstance: Auth | undefined;

function getAuthInstance(): Auth {
  if (!authInstance) {
    authInstance = getAuth(firebaseApp);
    // Local dev only: point Auth at the Emulator Suite, HMR-safe (pola
    // runOnce yang sama seperti Firestore di lib/firebase.client.ts).
    const authEmulatorTarget = getAuthEmulatorTarget();
    if (authEmulatorTarget) {
      runOnce("auth", () =>
        connectAuthEmulator(
          authInstance as Auth,
          `http://${authEmulatorTarget.host}:${authEmulatorTarget.port}`
        )
      );
    }
  }
  return authInstance;
}

let signInPromise: Promise<unknown> | undefined;

/** Anonymous sign-in sekali per sesi (UID tidak dipakai/disimpan). */
function ensureAnonymousSignIn(): Promise<unknown> {
  if (!signInPromise) {
    signInPromise = signInAnonymously(getAuthInstance());
  }
  return signInPromise;
}

/**
 * Simpan submission ke koleksi `submissions`. Email di-lowercase sebelum
 * simpan (BR-5). Tidak pernah throw — kegagalan dikembalikan sebagai
 * `{ tersimpan: false }` supaya hasil kuis tetap tampil (locked rule).
 */
export async function simpanSubmission(
  input: SubmissionInput
): Promise<SimpanSubmissionResult> {
  try {
    await ensureAnonymousSignIn();
    const docRef = await addDoc(collection(firestore, "submissions"), {
      nama: input.nama.trim(),
      email: input.email.toLowerCase(),
      hasil: input.hasil,
      skor: input.skor,
      createdAt: serverTimestamp(),
    });
    return { tersimpan: true, id: docRef.id };
  } catch (error) {
    return { tersimpan: false, error };
  }
}
