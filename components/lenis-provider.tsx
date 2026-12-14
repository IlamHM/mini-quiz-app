"use client"

import * as React from "react"
import Lenis from "lenis"

/**
 * Smooth scroll ringan via Lenis, aktif di seluruh app.
 * Dilewati otomatis saat pengguna memilih reduced motion.
 * Lenis tetap memakai native scroll anchor/focus, jadi aksesibilitas aman.
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced) return

    const lenis = new Lenis({
      // Durasi singkat agar terasa "ringan", bukan parallax berat.
      duration: 0.9,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    })

    let frameId = 0
    function raf(time: number) {
      lenis.raf(time)
      frameId = requestAnimationFrame(raf)
    }
    frameId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
