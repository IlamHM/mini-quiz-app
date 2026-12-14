"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

/**
 * Toggle tema terang/gelap — ikon saja, default mengikuti preferensi sistem.
 * Kedua ikon selalu dirender dan ditukar lewat class `.dark` di <html>,
 * sehingga markup SSR dan client identik (tanpa flash / mismatch hidrasi).
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Ganti tema"
      title="Ganti tema"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="size-11"
    >
      <Sun
        aria-hidden="true"
        className="size-5 scale-100 transition-transform dark:scale-0"
      />
      <Moon
        aria-hidden="true"
        className="absolute size-5 scale-0 transition-transform dark:scale-100"
      />
    </Button>
  )
}
