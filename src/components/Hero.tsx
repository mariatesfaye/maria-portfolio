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
    <section aria-labelledby={sectionIds.top} className="hero-section scroll-mt-24">
      <div className="mx-auto w-full max-w-7xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="hero-entrance lg:col-span-8">
            <p className="hero-kicker font-mono text-[0.6875rem] tracking-[0.2em] text-accent uppercase">
              Full-stack software engineer
            </p>
            <h1
              id={sectionIds.top}
              tabIndex={-1}
              className="hero-name focus-target mt-5 scroll-mt-24 text-5xl font-medium tracking-tight text-balance sm:text-6xl lg:text-[5.25rem] lg:leading-[0.95]"
            >
              {profile.name}
            </h1>
            <p className="mt-7 max-w-[54ch] text-[1.08rem] leading-8 text-pretty text-muted sm:text-xl sm:leading-9">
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
              <Link href={`/#${sectionIds.projects}`} className="btn-primary w-full sm:w-auto">
                View selected work
              </Link>
              <Link href={`/#${sectionIds.contact}`} className="btn-ghost w-full sm:w-auto">
                Get in touch
              </Link>
              {resumeAvailable ? (
                <Link href="/resume" className="btn-ghost gap-2 text-accent hover:text-accent-hover">
                  <FileText aria-hidden="true" className="size-4" />
                  Resume
                </Link>
              ) : null}
            </div>

            <SocialLinks className="mt-8" />
          </div>

          <div className="hero-side lg:col-span-4">
            {portrait ? (
              <Image
                src={portrait.src}
                alt={portrait.alt}
                width={160}
                height={160}
                className="mb-8 size-28 object-cover sm:size-32"
              />
            ) : null}
            <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
              Focus areas
            </p>
            <ul className="mt-5 space-y-1">
              {heroFocusAreas.map((area, index) => (
                <li key={area.label}>
                  <Link href={area.href} className="focus-area-card group block py-3">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium tracking-tight transition-colors group-hover:text-accent">
                        {area.label}
                      </span>
                      <span className="font-mono text-[0.65rem] tracking-[0.12em] text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <span className="mt-1.5 block text-xs leading-5 text-muted">{area.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
