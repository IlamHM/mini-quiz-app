import Link from "next/link"
import { Geist, Geist_Mono, Instrument_Sans } from "next/font/google"

import "./globals.css"
import { LenisProvider } from "@/components/lenis-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils";

const instrumentSans = Instrument_Sans({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", instrumentSans.variable)}
    >
      <body>
        <ThemeProvider>
          <LenisProvider>
            <TooltipProvider delayDuration={200}>
              <div className="flex min-h-svh flex-col">
                <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
                  <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
                    <Link
                      href="/"
                      className="rounded-sm text-base font-bold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      BelajarPas
                    </Link>
                    <ThemeToggle />
                  </div>
                </header>
                <div className="flex-1">{children}</div>
              </div>
            </TooltipProvider>
          </LenisProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
