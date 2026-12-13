import { FileText, Mail } from "lucide-react"
import Link from "next/link"
import { SocialLinks } from "@/components/SocialLinks"
import { CopyEmailButton } from "@/components/CopyEmailButton"
import { Reveal } from "@/components/Reveal"
import { SectionHeading } from "@/components/SectionHeading"
import { contact, profile, sectionIds } from "@/data/portfolio"
import { isResumeAvailable } from "@/lib/assets"

export function ContactSection() {
  const resumeAvailable = isResumeAvailable()

  return (
    <section
      id={sectionIds.contact}
      aria-labelledby="contact-heading"
      className="section-band scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            index="05"
            title={contact.heading}
            headingId="contact-heading"
            className="max-w-[18ch]"
          />
          <p className="max-w-[42ch] text-[1.05rem] leading-8 text-pretty text-muted">
            {contact.body}
          </p>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="contact-actions mt-12 grid gap-10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                Email
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 inline-flex min-h-11 items-center gap-2 text-lg break-all text-accent transition-colors hover:text-accent-hover sm:text-xl"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                {profile.email}
              </a>
              <div className="mt-3">
                <CopyEmailButton />
              </div>
            </div>

            <div>
              <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                Profiles
              </p>
              <SocialLinks className="mt-3" />
            </div>

            {resumeAvailable ? (
              <div>
                <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                  Resume
                </p>
                <Link
                  href="/resume"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-accent underline decoration-1 underline-offset-4 hover:text-accent-hover"
                >
                  <FileText aria-hidden="true" className="size-4" />
                  Read or download
                </Link>
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
