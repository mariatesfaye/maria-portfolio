import Link from "next/link"
import { Reveal } from "@/components/Reveal"
import { SectionHeading } from "@/components/SectionHeading"
import { about, education, sectionIds } from "@/data/portfolio"

export function AboutSection() {
  return (
    <section id={sectionIds.about} aria-labelledby="about-heading" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 lg:items-start">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              index="04"
              title="About"
              headingId="about-heading"
              className="mb-0 lg:sticky lg:top-28"
            />
          </Reveal>
          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="space-y-6 text-[1.08rem] leading-8 text-pretty sm:text-lg sm:leading-9">
              {about.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? "border-l-2 border-accent pl-5 text-[1.12rem] leading-8 sm:text-xl sm:leading-9"
                      : "text-muted"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <aside className="about-education mt-14">
              <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase">
                Education
              </p>
              <p className="mt-3 text-xl font-medium tracking-tight sm:text-2xl">
                {education.degree}
              </p>
              <p className="mt-2 max-w-[46ch] text-sm leading-6 text-muted sm:text-base">
                {education.institution}
              </p>
              <p className="mt-3 font-mono text-[0.6875rem] text-muted">
                {education.dates}
                <span aria-hidden="true"> · </span>
                Graduated {education.graduation}
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
