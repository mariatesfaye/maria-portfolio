"use client"

import { useEffect, useState, type ReactNode } from "react"
import { cn } from "@/lib/cn"

export function HeaderChrome({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const sentinel = document.getElementById("top")
    if (!sentinel) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry?.isIntersecting)
      },
      { rootMargin: "-56px 0px 0px 0px", threshold: 0 },
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        "site-header sticky top-0 z-40 border-b bg-bg/80 backdrop-blur-md",
        scrolled ? "border-control/80" : "border-transparent",
      )}
    >
      {children}
    </header>
  )
}
