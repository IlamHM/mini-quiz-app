import { describe, expect, it } from "vitest";

import type { Style } from "@/lib/quiz-content";
import { hitungHasil, JUMLAH_JAWABAN_WAJIB, PRIORITAS } from "@/lib/scoring";
import { EMAIL_REGEX, isEmailValid, isNamaValid } from "@/lib/validation";

const V: Style = "visual";
const A: Style = "auditori";
const K: Style = "kinestetik";

describe("hitungHasil (SA §4)", () => {
  it("menghitung skor normal dan memilih pemenang mayoritas", () => {
    // 3 visual, 3 auditori, 2 kinestetik → contoh SA §4: visual menang via BR-4
    const hasil = hitungHasil([V, A, V, K, A, K, V, A]);
    expect(hasil.skor).toEqual({ visual: 3, auditori: 3, kinestetik: 2 });
    expect(hasil.hasil).toBe("visual");
  });

  it("memilih gaya dominan tanpa tie", () => {
    const hasil = hitungHasil([K, K, K, K, K, A, V, K]);
    expect(hasil.skor).toEqual({ visual: 1, auditori: 1, kinestetik: 6 });
    expect(hasil.hasil).toBe("kinestetik");
  });

  it("tie-break 2 arah: 4 visual / 4 auditori → visual (BR-4)", () => {
    const hasil = hitungHasil([V, A, V, A, V, A, V, A]);
    expect(hasil.skor).toEqual({ visual: 4, auditori: 4, kinestetik: 0 });
    expect(hasil.hasil).toBe("visual");
  });

  it("tie-break 2 arah: auditori vs kinestetik → auditori (BR-4)", () => {
    const hasil = hitungHasil([A, K, A, K, A, K, A, K]);
    expect(hasil.skor).toEqual({ visual: 0, auditori: 4, kinestetik: 4 });
    expect(hasil.hasil).toBe("auditori");
  });

  it("tie-break 3 arah: skor seri semua → visual (BR-4)", () => {
    // 3/3/2 bukan seri 3 arah — susun 8 jawaban seri tidak mungkin genap,
    // maka uji kasus 3/3/2 di mana dua tertinggi seri sudah dicakup di atas;
    // di sini uji seri visual/auditori/kinestetik secara langsung via skor
    // sama: gunakan jawaban dengan frekuensi 4/2/2 tidak seri, jadi pakai
    // kasus seri murni yang mungkin: PRIORITAS memastikan visual menang
    // pada 3/3/2 sudah diuji. Untuk "3-way tie" yang sesungguhnya
    // (tidak mungkin dengan 8 jawaban), cukup verifikasi PRIORITAS ordering.
    expect([...PRIORITAS]).toEqual(["visual", "auditori", "kinestetik"]);
    const hasil = hitungHasil([V, V, V, A, A, A, K, K]);
    expect(hasil.hasil).toBe("visual");
  });

  it("total skor selalu 8 (post-kondisi)", () => {
    const hasil = hitungHasil([V, A, K, V, A, K, V, A]);
    expect(
      hasil.skor.visual + hasil.skor.auditori + hasil.skor.kinestetik
    ).toBe(JUMLAH_JAWABAN_WAJIB);
  });

  it("throw saat input tidak lengkap (BR-3)", () => {
    expect(() => hitungHasil([V, A, K])).toThrow();
    expect(() => hitungHasil([])).toThrow();
  });

  it("throw saat ada elemen tidak valid", () => {
    const invalid = [V, A, K, V, A, K, V, "campuran"] as unknown as Style[];
    expect(() => hitungHasil(invalid)).toThrow();
  });
});

describe("validation helpers (SA §7)", () => {
  it("EMAIL_REGEX sesuai kontrak SA §7", () => {
    expect(EMAIL_REGEX.source).toBe("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
  });

  it("isEmailValid menerima format benar, menolak format salah", () => {
    expect(isEmailValid("nama@email.com")).toBe(true);
    expect(isEmailValid("Siswa+Quiz@Sekolah.Sch.Id")).toBe(true);
    expect(isEmailValid("tanpa-at.com")).toBe(false);
    expect(isEmailValid("tanpa@tld")).toBe(false);
    expect(isEmailValid("ada spasi@email.com")).toBe(false);
    expect(isEmailValid("")).toBe(false);
  });

  it("isNamaValid: non-empty setelah trim", () => {
    expect(isNamaValid("Budi")).toBe(true);
    expect(isNamaValid("  Siti  ")).toBe(true);
    expect(isNamaValid("")).toBe(false);
    expect(isNamaValid("   ")).toBe(false);
  });
});
