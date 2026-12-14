import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BatteryLow,
  BookOpen,
  Eye,
  Gift,
  Lightbulb,
  ListChecks,
  Mail,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react"
import { QUESTIONS } from "@/lib/quiz-content"
import { Reveal } from "@/components/reveal"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const problems = [
  {
    icon: BookOpen,
    text: "Sudah membaca materi berulang kali, tapi tetap sulit mengingat.",
  },
  {
    icon: Users,
    text: "Ikut kelompok belajar, tapi justru merasa tidak cocok dengan caranya.",
  },
  {
    icon: BatteryLow,
    text: "Cepat lelah saat belajar dibandingkan dengan hasil yang didapat.",
  },
]

const benefits: {
  icon: LucideIcon
  title: string
  description: string
}[] = [
  {
    icon: Eye,
    title: "Kenali gaya belajarmu",
    description:
      "Temukan apakah kamu dominan visual, auditori, atau kinestetik lewat kuis 8 soal yang singkat.",
  },
  {
    icon: Lightbulb,
    title: "Dapatkan tips praktis",
    description:
      "Langsung terima tips belajar yang sesuai dengan gaya belajarmu — bisa dipraktikkan hari ini juga.",
  },
  {
    icon: Gift,
    title: "Gratis & tanpa daftar",
    description:
      "Tidak perlu membuat akun. Cukup isi nama dan email di akhir untuk melihat hasilnya.",
  },
]

const steps: {
  icon: LucideIcon
  number: string
  title: string
  description: string
}[] = [
  {
    icon: ListChecks,
    number: "1",
    title: "Jawab 8 soal",
    description:
      "Delapan pertanyaan singkat tentang kebiasaan belajarmu sehari-hari. Tidak ada jawaban salah.",
  },
  {
    icon: Mail,
    number: "2",
    title: "Isi nama & email",
    description:
      "Cukup nama dan email — tanpa registrasi, tanpa kata sandi, tanpa verifikasi.",
  },
  {
    icon: Trophy,
    number: "3",
    title: "Lihat hasil + tips",
    description:
      "Ketahui gaya belajar dominanmu beserta tips praktis yang paling cocok untukmu.",
  },
]

// Pratinjau kuis memakai soal asli dari lib/quiz-content.ts agar tidak
// pernah berbohong soal produk.
const PREVIEW_QUESTION = QUESTIONS[0]

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col">
      <main className="flex-1">
        {/* Headline */}
        <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="text-center md:text-left">
            <Reveal>
              <Badge variant="secondary" className="mb-4">
                Kuis Gaya Belajar Gratis
              </Badge>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl">
                Temukan Gaya Belajarmu, Belajar Jadi Lebih Mudah
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-xl text-balance text-muted-foreground md:max-w-none">
                Kuis singkat 8 soal untuk mengenali apakah kamu tipe visual,
                auditori, atau kinestetik — plus tips belajar yang cocok
                untukmu.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-8 flex items-center justify-center md:justify-start">
                <Button size="lg" className="min-h-11 w-full sm:w-auto" asChild>
                  <Link href="/quiz">
                    Mulai Kuis <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <div className="mx-auto w-full max-w-sm rounded-2xl border bg-card p-6 shadow-sm md:max-w-md">
              <Image
                src="/images/undraw_illustrations.svg"
                alt=""
                width={960}
                height={888}
                priority
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        </section>

        <Separator />

        {/* Problem */}
        <section className="mx-auto w-full max-w-6xl px-4 py-16">
          <Reveal>
            <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
              Kenapa Belajar Terasa Sulit?
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Sering kali bukan karena kamu kurang pintar — tapi karena cara
              belajarmu belum cocok dengan gaya belajarmu.
            </p>
          </Reveal>
          <ul className="mx-auto mt-8 flex max-w-2xl flex-col gap-3">
            {problems.map((problem, index) => (
              <li key={problem.text}>
                <Reveal delay={index * 80}>
                  <div className="flex items-start gap-3 rounded-lg border bg-muted/40 p-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <problem.icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="pt-1.5">{problem.text}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* Benefits */}
        <section className="border-t bg-muted/30">
          <div className="mx-auto w-full max-w-6xl px-4 py-16">
            <Reveal>
              <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
                Apa yang Kamu Dapatkan
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {benefits.map((benefit, index) => (
                <Reveal key={benefit.title} delay={index * 100}>
                  <Card className="transition-shadow duration-300 hover:shadow-md">
                    <CardHeader>
                      <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                        <benefit.icon aria-hidden="true" className="size-4" />
                      </span>
                      <CardTitle>{benefit.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {benefit.description}
                      </p>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto w-full max-w-6xl px-4 py-16">
          <Reveal>
            <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
              Cara Kerjanya
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 100}>
                <Card className="transition-shadow duration-300 hover:shadow-md">
                  <CardHeader>
                    <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <step.icon aria-hidden="true" className="size-4" />
                    </span>
                    <CardTitle>{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Pratinjau kuis */}
        <section className="border-t bg-muted/30">
          <div className="mx-auto w-full max-w-6xl px-4 py-16">
            <Reveal>
              <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
                Seperti Apa Soalnya?
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
                Contoh soal asli dari kuisnya. Pilih jawaban yang paling
                menggambarkan dirimu — tidak ada jawaban salah.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <Card className="mx-auto mt-8 max-w-2xl transition-shadow duration-300 hover:shadow-md">
                <CardHeader>
                  <CardTitle className="text-base font-medium">
                    <span className="mr-2 text-muted-foreground">1.</span>
                    {PREVIEW_QUESTION.text}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {PREVIEW_QUESTION.options.map((option) => (
                      <li
                        key={option.id}
                        className="flex min-h-11 items-center gap-3 rounded-lg border p-3 text-sm leading-snug transition-colors hover:bg-muted/50"
                      >
                        <span
                          aria-hidden="true"
                          className="size-4 shrink-0 rounded-full border border-primary"
                        />
                        <span>{option.label}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <Sparkles
                      aria-hidden="true"
                      className="size-4 shrink-0 text-primary"
                    />
                    Ini salah satu dari 8 soal — sisanya sama singkatnya.
                  </p>
                </CardContent>
              </Card>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-8 flex items-center justify-center">
                <Button size="lg" className="min-h-11 w-full sm:w-auto" asChild>
                  <Link href="/quiz">
                    Coba Sekarang <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA akhir */}
        <section className="border-t bg-muted/30">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-16 text-center md:py-24">
            <Reveal>
              <h2 className="max-w-xl text-balance text-2xl font-bold tracking-tight md:text-3xl">
                Siap Tahu Gaya Belajarmu?
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-4 max-w-md text-muted-foreground">
                Hanya butuh beberapa menit. Gratis, tanpa daftar.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <Button
                size="lg"
                className="mt-8 min-h-11 w-full sm:w-auto"
                asChild
              >
                <Link href="/quiz">
                  Mulai Kuis <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} BelajarPas. Kuis gaya belajar gratis.</p>
        </div>
      </footer>
    </div>
  )
}
