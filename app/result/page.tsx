"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Ear, Eye, Hand, Lightbulb, RotateCcw, type LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tips, type Style } from "@/lib/quiz-content"
import type { Skor } from "@/lib/scoring"
import { CATATAN_GAGAL_SIMPAN } from "@/lib/submissions"

const STORAGE_RESULT_KEY = "belajarpas:result"
const STORAGE_ANSWERS_KEY = "belajarpas:answers"

const STYLE_LABEL: Record<Style, string> = {
  visual: "Visual",
  auditori: "Auditori",
  kinestetik: "Kinestetik",
}

const STYLE_ICON: Record<Style, LucideIcon> = {
  visual: Eye,
  auditori: Ear,
  kinestetik: Hand,
}

interface ResultPayload {
  nama: string
  hasil: Style
  skor: Skor
  gagalSimpan: boolean
}

function isValidPayload(value: unknown): value is ResultPayload {
  if (!value || typeof value !== "object") return false
  const v = value as Record<string, unknown>
  return (
    typeof v.nama === "string" &&
    typeof v.hasil === "string" &&
    v.hasil !== null &&
    v.hasil in STYLE_LABEL &&
    typeof v.skor === "object" &&
    v.skor !== null &&
    typeof v.gagalSimpan === "boolean"
  )
}

export default function ResultPage() {
  const router = useRouter()
  // Lazy init: baca payload dari sessionStorage sekali saat mount (client-only).
  const [result] = React.useState<ResultPayload | null>(() => {
    if (typeof window === "undefined") return null
    try {
      const raw = sessionStorage.getItem(STORAGE_RESULT_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (isValidPayload(parsed)) return parsed
      }
    } catch {
      // payload tidak valid
    }
    return null
  })

  // Guard US-A4: tanpa sesi hasil, kembali ke /quiz (client-side karena
  // data hanya ada di sessionStorage).
  React.useEffect(() => {
    if (result === null) {
      router.replace("/quiz")
    }
  }, [result, router])

  function handleUlangi() {
    try {
      sessionStorage.removeItem(STORAGE_RESULT_KEY)
      sessionStorage.removeItem(STORAGE_ANSWERS_KEY)
    } catch {
      // abaikan
    }
    router.push("/quiz")
  }

  // Guard: jangan render hasil sebelum pengecekan sesi selesai (US-A4).
  if (!result) {
    return (
      <main className="mx-auto flex min-h-svh w-full max-w-2xl items-center justify-center px-4 py-10">
        <p className="text-muted-foreground">Memuat hasil…</p>
      </main>
    )
  }

  const tips = Tips[result.hasil]

  return (
    <main className="animate-fade-up mx-auto flex min-h-svh w-full max-w-2xl flex-col justify-center px-4 py-10">
      <Card>
        <CardHeader>
          <CardDescription>Halo, {result.nama}!</CardDescription>
          <CardTitle className="text-2xl md:text-3xl">
            Gaya belajar dominanmu:{" "}
            <span className="inline-flex items-center gap-2 text-primary">
              {(() => {
                const Icon = STYLE_ICON[result.hasil]
                return <Icon aria-hidden="true" className="size-7 md:size-8" />
              })()}
              {STYLE_LABEL[result.hasil]}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div>
            <h2 className="text-lg font-semibold">Skor kamu</h2>
            <dl className="mt-3 grid grid-cols-3 gap-3 text-center">
              {(["visual", "auditori", "kinestetik"] as const).map((style) => {
                const Icon = STYLE_ICON[style]
                return (
                  <div key={style} className="rounded-lg border p-3">
                    <dt className="flex flex-col items-center gap-1 text-xs text-muted-foreground">
                      <Icon aria-hidden="true" className="size-4" />
                      {STYLE_LABEL[style]}
                    </dt>
                    <dd className="mt-1 text-2xl font-bold">
                      {result.skor[style]}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>

          <Separator />

          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Lightbulb aria-hidden="true" className="size-5 text-primary" />
              Tips belajar untukmu
            </h2>
            <ul className="mt-3 flex flex-col gap-3">
              {tips.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 rounded-lg border bg-muted/40 p-4 text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {result.gagalSimpan ? (
            <p
              role="status"
              className="rounded-lg border border-amber-500/50 bg-amber-500/10 p-4 text-sm text-amber-700 dark:text-amber-400"
            >
              {CATATAN_GAGAL_SIMPAN}
            </p>
          ) : null}

          <Button
            size="lg"
            variant="outline"
            onClick={handleUlangi}
            className="min-h-11 w-full sm:w-auto"
          >
            <RotateCcw aria-hidden="true" />
            Ulangi Kuis
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
