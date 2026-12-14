import Link from "next/link"
import { ArrowRight } from "lucide-react"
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
  "Sudah membaca materi berulang kali, tapi tetap sulit mengingat.",
  "Ikut kelompok belajar, tapi justru merasa tidak cocok dengan caranya.",
  "Cepat lelah saat belajar dibandingkan dengan hasil yang didapat.",
]

const benefits = [
  {
    title: "Kenali gaya belajarmu",
    description:
      "Temukan apakah kamu dominan visual, auditori, atau kinestetik lewat kuis 8 soal yang singkat.",
  },
  {
    title: "Dapatkan tips praktis",
    description:
      "Langsung terima tips belajar yang sesuai dengan gaya belajarmu — bisa dipraktikkan hari ini juga.",
  },
  {
    title: "Gratis & tanpa daftar",
    description:
      "Tidak perlu membuat akun. Cukup isi nama dan email di akhir untuk melihat hasilnya.",
  },
]

const steps = [
  {
    number: "1",
    title: "Jawab 8 soal",
    description:
      "Delapan pertanyaan singkat tentang kebiasaan belajarmu sehari-hari. Tidak ada jawaban salah.",
  },
  {
    number: "2",
    title: "Isi nama & email",
    description:
      "Cukup nama dan email — tanpa registrasi, tanpa kata sandi, tanpa verifikasi.",
  },
  {
    number: "3",
    title: "Lihat hasil + tips",
    description:
      "Ketahui gaya belajar dominanmu beserta tips praktis yang paling cocok untukmu.",
  },
]

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col">
      <main className="flex-1">
        {/* Headline */}
        <section className="mx-auto w-full max-w-6xl px-4 py-16 text-center md:py-24">
          <Reveal>
            <Badge variant="secondary" className="mb-4">
              Kuis Gaya Belajar Gratis
            </Badge>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mx-auto max-w-3xl text-balance text-4xl font-bold tracking-tight md:text-6xl">
              Temukan Gaya Belajarmu, Belajar Jadi Lebih Mudah
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mx-auto mt-4 max-w-2xl text-balance text-muted-foreground">
              Kuis singkat 8 soal untuk mengenali apakah kamu tipe visual,
              auditori, atau kinestetik — plus tips belajar yang cocok untukmu.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-8 flex items-center justify-center">
              <Button size="lg" className="min-h-11 w-full sm:w-auto" asChild>
                <Link href="/quiz">
                  Mulai Kuis <ArrowRight />
                </Link>
              </Button>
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
              <li key={problem}>
                <Reveal delay={index * 80}>
                  <div className="flex items-start gap-3 rounded-lg border bg-muted/40 p-4">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
                    />
                    <span>{problem}</span>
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
                    <span className="flex size-9 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground">
                      {step.number}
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
                  Mulai Kuis <ArrowRight />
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
