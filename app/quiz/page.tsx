"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "cn"
import { ArrowLeft, ArrowRight, ClipboardList, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { QUESTIONS, type Style } from "@/lib/quiz-content"
import { hitungHasil } from "@/lib/scoring"
import { isEmailValid, isNamaValid } from "@/lib/validation"
import { simpanSubmission } from "@/lib/submissions"

const STORAGE_RESULT_KEY = "belajarpas:result"
const STORAGE_ANSWERS_KEY = "belajarpas:answers"

const MSG_BELOM_LENGKAP =
  "Masih ada soal yang belum dijawab. Jawabanmu tidak hilang — silakan lengkapi soal yang ditandai."
const MSG_NAMA_WAJIB = "Nama wajib diisi."
const MSG_EMAIL_INVALID = "Format email tidak valid. Contoh: nama@email.com"

type Step = "answering" | "identity" | "submitting"

export default function QuizPage() {
  const router = useRouter()
  const [step, setStep] = React.useState<Step>("answering")
  // Nice-to-have: pulihkan jawaban tersimpan saat refresh (lazy init).
  const [answers, setAnswers] = React.useState<Record<string, Style>>(() => {
    if (typeof window === "undefined") return {}
    try {
      const raw = sessionStorage.getItem(STORAGE_ANSWERS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, Style>
        if (parsed && typeof parsed === "object") return parsed
      }
    } catch {
      // abaikan — storage mungkin tidak tersedia
    }
    return {}
  })
  const [unanswered, setUnanswered] = React.useState<string[]>([])
  // Indeks soal aktif untuk navigasi per-soal (step-based).
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [nama, setNama] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [namaError, setNamaError] = React.useState("")
  const [emailError, setEmailError] = React.useState("")
  const [submitError, setSubmitError] = React.useState("")

  function updateAnswers(next: Record<string, Style>) {
    setAnswers(next)
    try {
      sessionStorage.setItem(STORAGE_ANSWERS_KEY, JSON.stringify(next))
    } catch {
      // abaikan
    }
  }

  function handleAnswer(questionId: string, style: Style) {
    const next = { ...answers, [questionId]: style }
    updateAnswers(next)
    setUnanswered((prev) => prev.filter((id) => id !== questionId))
  }

  function handleSubmitQuiz(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const missing = QUESTIONS.filter((q) => !answers[q.id]).map((q) => q.id)
    if (missing.length > 0) {
      setUnanswered(missing)
      // Fokuskan ke soal pertama yang belum dijawab.
      setCurrentIndex(QUESTIONS.findIndex((q) => q.id === missing[0]))
      return
    }
    setUnanswered([])
    setStep("identity")
  }

  async function handleSubmitIdentity(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNamaError("")
    setEmailError("")
    setSubmitError("")

    const trimmedNama = nama.trim()
    let valid = true
    if (!isNamaValid(trimmedNama)) {
      setNamaError(MSG_NAMA_WAJIB)
      valid = false
    }
    if (!isEmailValid(email)) {
      setEmailError(MSG_EMAIL_INVALID)
      valid = false
    }
    if (!valid) return

    setStep("submitting")
    try {
      const jawaban = QUESTIONS.map((q) => answers[q.id])
      const { hasil, skor } = hitungHasil(jawaban)
      const simpan = await simpanSubmission({
        nama: trimmedNama,
        email,
        hasil,
        skor,
      })
      const payload = {
        nama: trimmedNama,
        hasil,
        skor,
        gagalSimpan: !simpan.tersimpan,
      }
      sessionStorage.setItem(STORAGE_RESULT_KEY, JSON.stringify(payload))
      sessionStorage.removeItem(STORAGE_ANSWERS_KEY)
      router.push("/result")
    } catch {
      setSubmitError("Terjadi kesalahan. Silakan coba lagi.")
      setStep("identity")
    }
  }

  if (step === "identity" || step === "submitting") {
    return (
      <main className="animate-fade-up mx-auto flex min-h-svh w-full max-w-2xl flex-col justify-center px-4 py-10">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Satu langkah lagi</CardTitle>
            <CardDescription>
              Isi nama dan email untuk melihat hasil kuis gaya belajarmu.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmitIdentity}
              noValidate
              className="flex flex-col gap-5"
            >
              <div className="flex flex-col gap-2">
                <Label htmlFor="nama">Nama</Label>
                <Input
                  id="nama"
                  name="nama"
                  autoComplete="name"
                  value={nama}
                  onChange={(event) => setNama(event.target.value)}
                  aria-invalid={namaError ? true : undefined}
                  aria-describedby={namaError ? "nama-error" : undefined}
                  className="min-h-11"
                />
                {namaError ? (
                  <p
                    id="nama-error"
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {namaError}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={emailError ? true : undefined}
                  aria-describedby={emailError ? "email-error" : undefined}
                  className="min-h-11"
                />
                {emailError ? (
                  <p
                    id="email-error"
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {emailError}
                  </p>
                ) : null}
              </div>
              {submitError ? (
                <p role="alert" className="text-sm text-destructive">
                  {submitError}
                </p>
              ) : null}
              <Button
                type="submit"
                size="lg"
                disabled={step === "submitting"}
                className="min-h-11 w-full sm:w-auto"
              >
                {step === "submitting" ? (
                  <>
                    <Loader2
                      aria-hidden="true"
                      className="size-4 animate-spin motion-reduce:animate-none"
                    />
                    Memproses…
                  </>
                ) : (
                  <>
                    Lihat Hasil <ArrowRight aria-hidden="true" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    )
  }

  const answeredCount = Object.keys(answers).length
  const current = QUESTIONS[currentIndex]
  const isLast = currentIndex === QUESTIONS.length - 1
  const isUnanswered = unanswered.includes(current.id)

  function goTo(index: number) {
    // Lompatan nomor tidak pernah menghapus jawaban yang sudah tersimpan.
    setCurrentIndex(index)
  }

  return (
    <main className="animate-fade-up mx-auto flex min-h-svh w-full max-w-5xl flex-col px-4 py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Kuis Gaya Belajar
        </h1>
        <p
          className="mt-2 flex items-center gap-2 text-muted-foreground"
          aria-live="polite"
        >
          <ClipboardList aria-hidden="true" className="size-4 shrink-0" />
          {answeredCount} dari {QUESTIONS.length} soal terjawab
        </p>
      </header>

      {unanswered.length > 0 ? (
        <p
          role="alert"
          className="mb-6 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive"
        >
          {MSG_BELOM_LENGKAP}
        </p>
      ) : null}

      <form
        onSubmit={handleSubmitQuiz}
        noValidate
        className="flex flex-col gap-6 md:grid md:grid-cols-[auto_1fr] md:items-start md:gap-10"
      >
        <nav
          aria-label="Navigasi soal"
          className="md:sticky md:top-24 md:w-44"
        >
          <ol className="flex gap-2 overflow-x-auto pb-1 md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
            {QUESTIONS.map((q, index) => {
              const answered = Boolean(answers[q.id])
              const isCurrent = index === currentIndex
              const markedMissing = unanswered.includes(q.id)
              return (
                <li key={q.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => goTo(index)}
                    aria-current={isCurrent ? "step" : undefined}
                    aria-label={`Soal ${index + 1}${
                      answered ? ", sudah dijawab" : ", belum dijawab"
                    }`}
                    className={cn(
                      "flex size-11 items-center justify-center rounded-lg border text-sm font-medium transition-colors",
                      isCurrent
                        ? "border-primary bg-primary text-primary-foreground"
                        : answered
                          ? "border-primary/40 bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted/50",
                      markedMissing && !isCurrent
                        ? "border-destructive ring-1 ring-destructive/30"
                        : null
                    )}
                  >
                    {index + 1}
                  </button>
                </li>
              )
            })}
          </ol>
          <p className="mt-3 hidden text-xs text-muted-foreground md:block">
            Klik nomor untuk berpindah soal. Jawabanmu tersimpan otomatis.
          </p>
        </nav>

        <div className="flex flex-col gap-6">
          <fieldset
            key={current.id}
            aria-invalid={isUnanswered ? true : undefined}
            className={cn(
              "rounded-lg border p-4 md:p-6",
              isUnanswered && "border-destructive ring-1 ring-destructive/30"
            )}
          >
            <legend className="px-1 text-base font-medium md:text-lg">
              <span className="mr-2 text-muted-foreground">
                {currentIndex + 1}.
              </span>
              {current.text}
            </legend>
            <RadioGroup
              value={
                current.options.find((o) => o.style === answers[current.id])
                  ?.id ?? ""
              }
              onValueChange={(optionId) => {
                const option = current.options.find((o) => o.id === optionId)
                if (option) handleAnswer(current.id, option.style)
              }}
              className="mt-3"
            >
              {current.options.map((option) => (
                <Label
                  key={option.id}
                  htmlFor={option.id}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border p-3 font-normal transition-colors hover:bg-muted/50 has-checked:border-primary has-checked:bg-primary/10"
                >
                  <RadioGroupItem value={option.id} id={option.id} />
                  <span className="text-sm leading-snug">{option.label}</span>
                </Label>
              ))}
            </RadioGroup>
          </fieldset>

          <div className="flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => goTo(currentIndex - 1)}
              disabled={currentIndex === 0}
              className="min-h-11"
            >
              <ArrowLeft aria-hidden="true" /> Sebelumnya
            </Button>
            {isLast ? (
              <Button type="submit" size="lg" className="min-h-11">
                Lanjut <ArrowRight aria-hidden="true" />
              </Button>
            ) : (
              <Button
                type="button"
                size="lg"
                onClick={() => goTo(currentIndex + 1)}
                className="min-h-11"
              >
                Berikutnya <ArrowRight aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </form>
    </main>
  )
}
