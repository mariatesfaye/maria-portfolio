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
  if (company.startsWith("Qemer")) return "Qemer Technologies"
  return company
}

function shortChapterLabel(title: string) {
  const cut = title.split(" and ")[0]?.split(",")[0]?.split(" — ")[0]?.trim()
  return cut || title
}

function ExperienceStory({ entry }: { entry: ExperienceEntryData }) {
  const { chapters, highlights } = chaptersFromEntry(entry)
  const [activeId, setActiveId] = useState(chapters[0]?.title ?? "")
  const panelId = useId()
  const active = chapters.find((item) => item.title === activeId) ?? chapters[0]

  const meta = [
    entry.dates,
    entry.employmentType,
    entry.location,
  ].filter(Boolean)

  return (
    <article className="experience-feature">
      <header className="max-w-3xl">
        {meta.length > 0 ? (
          <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-accent uppercase">
            {meta.join(" · ")}
          </p>
        ) : null}
        <h3 className="experience-company mt-3 text-[1.85rem] font-medium tracking-tight text-balance leading-[1.08] sm:text-4xl lg:text-[2.35rem]">
          {companyLabel(entry.company)}
        </h3>
        <p className="mt-2 text-base text-muted sm:text-lg">{entry.role}</p>
        <p className="mt-6 max-w-[54ch] text-[1.02rem] leading-8 text-pretty text-muted sm:text-[1.05rem] sm:leading-9">
          {entry.introduction}
        </p>
        {entry.links?.length ? (
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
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
      </header>

      {chapters.length > 0 && active ? (
        <div className="mt-12 sm:mt-14">
          <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase">
            Work chapters
          </p>
          <div
            role="tablist"
            aria-label={`${entry.company} work chapters`}
            className="experience-chapters mt-5 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {chapters.map((chapter, index) => {
              const selected = chapter.title === active.title
              return (
                <button
                  key={chapter.title}
                  type="button"
                  role="tab"
                  id={`${panelId}-tab-${index}`}
                  aria-selected={selected}
                  aria-controls={`${panelId}-panel`}
                  className={cn(
                    "experience-chapter shrink-0 px-3 py-2 text-left transition-colors",
                    selected
                      ? "bg-text text-bg"
                      : "text-muted hover:bg-bg-elevated hover:text-text",
                  )}
                  onClick={() => setActiveId(chapter.title)}
                >
                  <span className="font-mono text-[0.6rem] tracking-[0.12em] opacity-70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-0.5 block max-w-[12.5rem] text-xs font-normal leading-4 tracking-tight sm:max-w-[13.5rem] sm:text-[0.8125rem] sm:leading-5">
                    {shortChapterLabel(chapter.title)}
                  </span>
                </button>
              )
            })}
          </div>

          <div
            key={active.title}
            role="tabpanel"
            id={`${panelId}-panel`}
            aria-labelledby={`${panelId}-tab-${chapters.findIndex((item) => item.title === active.title)}`}
            className="experience-chapter-panel mt-8 max-w-[62ch]"
          >
            <h4 className="text-lg font-medium tracking-tight sm:text-xl">{active.title}</h4>
            {active.summary && active.summary !== active.title ? (
              <p className="mt-3 text-[0.98rem] leading-7 text-muted sm:text-base sm:leading-8">
                {active.summary}
              </p>
            ) : null}
            {active.details?.length ? (
              <ul className="experience-points mt-5 space-y-2.5">
                {active.details.map((detail) => (
                  <li key={detail} className="text-sm leading-6 text-muted sm:text-[0.98rem]">
                    {detail}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      ) : null}

      {highlights.map((item) => (
        <aside key={item.title} className="experience-highlight mt-12 max-w-[54ch]">
          <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-accent uppercase">
            {item.distinctLabel ?? "Highlight"}
          </p>
          <h4 className="mt-3 text-lg font-medium tracking-tight sm:text-xl">{item.title}</h4>
          <p className="mt-3 text-[0.98rem] leading-7 text-muted">{item.summary}</p>
          {item.details?.length ? (
            <ul className="experience-points mt-5 space-y-2.5">
              {item.details.map((detail) => (
                <li key={detail} className="text-sm leading-6 text-muted">
                  {detail}
                </li>
              ))}
            </ul>
          ) : null}
        </aside>
      ))}

      {entry.technologies?.length ? (
        <div className="mt-12">
          {entry.technologyLabel ? (
            <p className="mb-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
              {entry.technologyLabel}
            </p>
          ) : null}
          <TechTags items={entry.technologies} />
        </div>
      ) : null}
    </article>
  )
}

export function ExperienceSection() {
  return (
    <section id={sectionIds.experience} aria-labelledby="experience-heading" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading index="01" title="Experience" headingId="experience-heading" />
        </Reveal>

        <ol className="mt-4 space-y-20 sm:mt-6 sm:space-y-24 lg:space-y-28">
          {experience.map((entry, index) => (
            <li key={entry.id}>
              <Reveal delayMs={index * 60}>
                <ExperienceStory entry={entry} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
