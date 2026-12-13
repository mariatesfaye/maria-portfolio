import { FileText, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { SocialLinks } from "@/components/SocialLinks"
import { heroFocusAreas, profile, sectionIds } from "@/data/portfolio"
import { isResumeAvailable, publicFileExists } from "@/lib/assets"

export function Hero() {
  const resumeAvailable = isResumeAvailable()
  const portrait =
    profile.portrait && publicFileExists(profile.portrait.src) ? profile.portrait : null

  return (
    <section aria-labelledby={sectionIds.top} className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-5 pt-20 pb-20 sm:px-8 sm:pt-32 sm:pb-28">
        <div className={portrait ? "grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_auto]" : undefined}>
          <div className="hero-entrance max-w-3xl">
            <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-accent uppercase">
              Full-stack software engineer
            </p>
            <h1
              id={sectionIds.top}
              tabIndex={-1}
              className="focus-target mt-4 scroll-mt-24 text-5xl font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl"
            >
              {profile.name}
            </h1>
            <p className="mt-6 max-w-[48ch] text-[1.1rem] leading-8 text-pretty text-muted sm:text-xl sm:leading-9">
              {profile.introduction}
            </p>

            <p className="mt-6 inline-flex max-w-[68ch] items-start gap-2 font-mono text-xs leading-5 text-muted">
              <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              <span>
                {profile.location}
                <span aria-hidden="true"> · </span>
                {profile.availability}
              </span>
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href={`/#${sectionIds.projects}`}
                className="inline-flex min-h-11 w-full items-center justify-center bg-text px-5 text-sm text-bg transition-transform duration-300 hover:bg-text/90 hover:-translate-y-0.5 sm:w-auto"
              >
                View selected work
              </Link>
              <Link
                href={`/#${sectionIds.contact}`}
                className="inline-flex min-h-11 w-full items-center justify-center px-2 text-sm underline decoration-1 underline-offset-4 hover:text-muted sm:w-auto"
              >
                Get in touch
              </Link>
              {resumeAvailable ? (
                <Link
                  href="/resume"
                  className="inline-flex min-h-11 items-center gap-2 px-2 text-sm text-accent underline decoration-1 underline-offset-4 hover:text-accent-hover"
                >
                  <FileText aria-hidden="true" className="size-4" />
                  Resume
                </Link>
              ) : null}
            </div>

            <SocialLinks className="mt-8" />

            <div className="mt-12">
              <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">Focus areas</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-5">
                {heroFocusAreas.map((area, index) => (
                  <li key={area.label}>
                    <Link
                      href={area.href}
                      className="focus-area-card group block h-full border-b border-border/30 pb-3 transition-[border-color,transform] hover:border-accent"
                    >
                      <span className="font-mono text-[0.65rem] tracking-[0.12em] text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-2 block text-sm font-medium tracking-tight transition-colors group-hover:text-accent">
                        {area.label}
                      </span>
                      <span className="mt-1.5 block text-xs leading-5 text-muted">{area.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {portrait ? (
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={160}
              height={160}
              className="size-36 object-cover sm:size-40"
            />
          ) : null}
        </div>
      </div>
    </section>
  )
}
