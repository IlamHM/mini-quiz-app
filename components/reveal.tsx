"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  /** Jeda antar-elemen dalam ms, untuk stagger ringan di list/grid. */
  delay?: number
}

/**
 * Entrance reveal ringan via IntersectionObserver + CSS transition
 * (transform & opacity saja — aman 60fps, tanpa layout thrash).
 * Otomatis nonaktif saat prefers-reduced-motion (lihat globals.css).
 */
export function Reveal({
  children,
  delay = 0,
  className,
  style,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={cn("reveal", className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </div>
  )
}
