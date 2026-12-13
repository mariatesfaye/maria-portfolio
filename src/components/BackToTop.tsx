"use client"

import { ArrowUp } from "lucide-react"
import { useEffect, useState } from "react"
import { sectionIds } from "@/data/portfolio"
import { cn } from "@/lib/cn"

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const sentinel = document.getElementById(sectionIds.top)
    if (!sentinel) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry?.isIntersecting)
      },
      { rootMargin: "-40% 0px 0px 0px", threshold: 0 },
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <a
      href={`/#${sectionIds.top}`}
      className={cn(
        "back-to-top fixed right-4 bottom-4 z-30 inline-flex size-11 items-center justify-center border border-control bg-surface text-muted shadow-sm hover:border-text hover:text-text sm:right-6 sm:bottom-6",
        visible ? "is-visible" : "pointer-events-none",
      )}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp aria-hidden="true" className="size-4" />
      <span className="sr-only">Back to top</span>
    </a>
  )
}
