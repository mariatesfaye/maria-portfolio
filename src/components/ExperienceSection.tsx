"use client"

import { useId, useState } from "react"
import { ExternalLink } from "@/components/ExternalLink"
import { Reveal } from "@/components/Reveal"
import { SectionHeading } from "@/components/SectionHeading"
import { TechTags } from "@/components/TechTags"
import {
  experience,
  sectionIds,
  type EngineeringExample,
  type ExperienceEntry as ExperienceEntryData,
} from "@/data/portfolio"
import { cn } from "@/lib/cn"

type Chapter = {
  title: string
  summary: string
  details?: readonly string[]
}

function chaptersFromEntry(entry: ExperienceEntryData): {
  chapters: Chapter[]
  highlights: readonly EngineeringExample[]
} {
  const contributionChapters =
    entry.contributions?.filter((item) => !item.distinct).map((item) => ({
      title: item.title,
      summary: item.summary,
      details: item.details,
    })) ?? []

  if (contributionChapters.length > 0) {
    return {
      chapters: contributionChapters,
      highlights: entry.contributions?.filter((item) => item.distinct) ?? [],
    }
  }

  const bulletChapters =
    entry.bullets?.map((bullet) => {
      const splitAt = bullet.indexOf(":")
      if (splitAt === -1) {
        return { title: bullet, summary: bullet }
      }
      return {
        title: bullet.slice(0, splitAt).trim(),
        summary: bullet.slice(splitAt + 1).trim(),
      }
    }) ?? []

  return { chapters: bulletChapters, highlights: [] }
}

function companyLabel(company: string) {
  if (company.startsWith("Perago")) return "Perago Systems"
  if (company.startsWith("Qemer")) return "Qemer Software Technologies"
  return company
}

function shortChapterLabel(title: string) {
  const cut = title.split(" and ")[0]?.split(",")[0]?.split(" — ")[0]?.trim()
  return cut || title
}

function ExperienceStory({
  entry,
  index,
}: {
  entry: ExperienceEntryData
  index: number
}) {
  const { chapters, highlights } = chaptersFromEntry(entry)
  const [activeId, setActiveId] = useState(chapters[0]?.title ?? "")
  const panelId = useId()
  const active = chapters.find((item) => item.title === activeId) ?? chapters[0]
  const featured = entry.emphasis === "primary"

  return (
    <article className={cn("experience-story", featured && "experience-story-featured")}>
      <header className="grid gap-8 md:grid-cols-12 md:items-start md:gap-10 lg:gap-14">
        <div className="md:col-span-5">
          <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-accent uppercase">
            Company {String(index + 1).padStart(2, "0")}
          </p>
          <h3
            className={cn(
              "experience-company mt-3 font-medium tracking-tight text-balance leading-[1.05]",
              featured ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl",
            )}
          >
            {companyLabel(entry.company)}
          </h3>
          <p className="mt-3 text-lg text-muted sm:text-xl">{entry.role}</p>
          <p className="mt-4 font-mono text-xs leading-5 text-muted">
            {entry.dates}
            {entry.employmentType ? (
              <>
                <span aria-hidden="true"> · </span>
                {entry.employmentType}
              </>
            ) : null}
            {entry.location ? (
              <>
                <span className="mt-1 block">{entry.location}</span>
              </>
            ) : null}
          </p>
        </div>

        <div className="md:col-span-7">
          <p className="text-[1.08rem] leading-8 text-pretty text-muted sm:text-xl sm:leading-9">
            {entry.introduction}
          </p>
          {entry.links?.length ? (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {entry.links.map((link) => (
                <li key={link.href}>
                  <ExternalLink
                    href={link.href}
                    className="min-h-11 text-sm text-accent underline decoration-1 underline-offset-4 hover:text-accent-hover"
                  >
                    {link.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          ) : null}
          {entry.technologies?.length ? (
            <div className="mt-6">
              <p className="mb-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                {entry.technologyLabel ?? "Expertise"}
              </p>
              <TechTags items={entry.technologies} />
            </div>
          ) : null}
        </div>
      </header>

      {chapters.length > 0 && active ? (
        <div className="experience-narrative mt-12 grid gap-8 border-t border-border/25 pt-10 md:grid-cols-12 md:gap-10 lg:mt-16 lg:gap-14 lg:pt-12">
          <div className="md:col-span-4">
            <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase">
              Work chapters
            </p>
            <div
              role="tablist"
              aria-label={`${entry.company} work chapters`}
              className="experience-chapters mt-5 flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {chapters.map((chapter, chapterIndex) => {
                const selected = chapter.title === active.title
                return (
                  <button
                    key={chapter.title}
                    type="button"
                    role="tab"
                    id={`${panelId}-tab-${chapterIndex}`}
                    aria-selected={selected}
                    aria-controls={`${panelId}-panel`}
                    className={cn(
                      "experience-chapter shrink-0 px-3 py-2.5 text-left md:w-full md:px-4",
                      selected
                        ? "is-selected bg-text text-bg md:bg-transparent md:text-text"
                        : "text-muted hover:text-text",
                    )}
                    onClick={() => setActiveId(chapter.title)}
                  >
                    <span className="font-mono text-[0.6rem] tracking-[0.12em] opacity-70">
                      {String(chapterIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium tracking-tight">
                      {shortChapterLabel(chapter.title)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            key={active.title}
            role="tabpanel"
            id={`${panelId}-panel`}
            aria-labelledby={`${panelId}-tab-${chapters.findIndex((item) => item.title === active.title)}`}
            className="experience-chapter-panel md:col-span-8"
          >
            <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-accent">
              {String(chapters.findIndex((item) => item.title === active.title) + 1).padStart(2, "0")}
              <span aria-hidden="true"> / </span>
              {String(chapters.length).padStart(2, "0")}
            </p>
            <h4 className="mt-3 text-2xl font-medium tracking-tight text-balance sm:text-4xl sm:leading-[1.1]">
              {active.title}
            </h4>
            {active.summary && active.summary !== active.title ? (
              <p className="mt-5 text-[1.05rem] leading-8 text-pretty text-muted sm:text-lg sm:leading-9">
                {active.summary}
              </p>
            ) : null}
            {active.details?.length ? (
              <ul
                className={cn(
                  "experience-points mt-8 gap-5",
                  active.details.length > 1 ? "grid sm:grid-cols-2" : "grid",
                )}
              >
                {active.details.map((detail) => (
                  <li key={detail} className="text-[0.98rem] leading-7 text-muted sm:text-base sm:leading-8">
                    {detail}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      ) : null}

      {highlights.map((item) => (
        <aside key={item.title} className="experience-highlight mt-12 grid gap-6 md:mt-16 md:grid-cols-12 md:gap-10 lg:gap-14">
          <div className="md:col-span-4">
            <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-accent uppercase">
              {item.distinctLabel ?? "Highlight"}
            </p>
            <h4 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{item.title}</h4>
          </div>
          <div className="md:col-span-8">
            <p className="text-[1.05rem] leading-8 text-pretty text-muted sm:text-lg sm:leading-9">{item.summary}</p>
            {item.details?.length ? (
              <ul
                className={cn(
                  "experience-points mt-6 gap-5",
                  item.details.length > 1 ? "grid sm:grid-cols-2" : "grid",
                )}
              >
                {item.details.map((detail) => (
                  <li key={detail} className="text-[0.98rem] leading-7 text-muted sm:text-base sm:leading-8">
                    {detail}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </aside>
      ))}
    </article>
  )
}

export function ExperienceSection() {
  return (
    <section
      id={sectionIds.experience}
      aria-labelledby="experience-heading"
      className="section-band scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            index="01"
            title="Experience"
            headingId="experience-heading"
            kicker="Production systems, AI benchmark work, and the internships that shaped my career"
          />
        </Reveal>

        <ol className="space-y-20 sm:space-y-24 lg:space-y-32">
          {experience.map((entry, index) => (
            <li key={entry.id}>
              <Reveal delayMs={index * 70}>
                <ExperienceStory entry={entry} index={index} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
