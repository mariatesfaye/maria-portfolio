"use client"

import { ExternalLink as ExternalIcon } from "lucide-react"
import Image from "next/image"
import { useId, useState } from "react"
import { GitHubIcon } from "@/components/BrandIcons"
import { ExternalLink } from "@/components/ExternalLink"
import { Reveal } from "@/components/Reveal"
import { TechTags } from "@/components/TechTags"
import type { Project } from "@/data/portfolio"
import { cn } from "@/lib/cn"

function ProjectLinkIcon({ label, href }: { label: string; href: string }) {
  const isGitHub = /github\.com/i.test(href) || /source/i.test(label)
  if (isGitHub) return <GitHubIcon className="size-4" />
  return <ExternalIcon aria-hidden="true" className="size-4" />
}

export function ProjectCard({
  project,
  imageAvailable,
  delayMs = 0,
  index,
  featured = false,
  imageRight = false,
  copyFirst = false,
}: {
  project: Project
  imageAvailable: boolean
  delayMs?: number
  index?: number
  featured?: boolean
  imageRight?: boolean
  copyFirst?: boolean
}) {
  const panelId = useId()
  const [open, setOpen] = useState(false)
  const hasDecisions = project.decisions.length > 0

  return (
    <Reveal delayMs={delayMs}>
      <article
        className={cn(
          "project-card group",
          featured
            ? "grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
            : cn("flex h-full flex-col", copyFirst && "flex-col-reverse"),
        )}
      >
        <figure
          className={cn(
            "project-shot relative overflow-hidden bg-bg-elevated",
            featured && "lg:col-span-7",
            featured && imageRight && "lg:order-2",
            open && "is-open",
          )}
        >
          <div className={cn("relative", featured ? "aspect-[16/10] lg:aspect-[16/11]" : "aspect-[16/10]")}>
            {imageAvailable ? (
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes={featured ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
                <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase">
                  Temporary placeholder
                </p>
                <p className="text-sm">{project.name}</p>
              </div>
            )}

            {hasDecisions ? (
              <div id={panelId} className="project-decisions-panel" aria-hidden={!open}>
                <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-[#8fd4bf] uppercase">
                  Engineering decisions
                </p>
                <ul className="mt-3 space-y-2.5">
                  {project.decisions.map((decision, decisionIndex) => (
                    <li key={decision} className="flex gap-3 text-sm leading-6 text-white/92">
                      <span className="font-mono text-[0.65rem] tracking-wide text-white/45">
                        {String(decisionIndex + 1).padStart(2, "0")}
                      </span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </figure>

        <div
          className={cn(
            featured ? "lg:col-span-5 lg:pb-2" : cn("flex flex-1 flex-col", copyFirst ? "mb-5" : "mt-5"),
          )}
        >
          {typeof index === "number" ? (
            <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted">
              {String(index).padStart(2, "0")}
              {project.deployed ? (
                <>
                  <span aria-hidden="true"> · </span>
                  Deployed
                </>
              ) : null}
            </p>
          ) : null}
          <p className="mt-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
            {project.category}
          </p>
          <h3
            className={cn(
              "mt-2 font-medium tracking-tight transition-colors duration-300 group-hover:text-accent",
              featured ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl",
            )}
          >
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-6 text-pretty text-muted sm:text-[0.98rem] sm:leading-7">
            {project.purpose}
          </p>

          <TechTags items={project.technologies.slice(0, 5)} className="mt-4" />

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {project.links.map((link) => (
                <li key={link.href}>
                  <ExternalLink
                    href={link.href}
                    showArrow={false}
                    className="min-h-11 gap-2 text-sm text-accent underline decoration-1 underline-offset-4 hover:text-accent-hover"
                  >
                    <ProjectLinkIcon label={link.label} href={link.href} />
                    {link.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>

            {hasDecisions ? (
              <button
                type="button"
                className="inline-flex min-h-11 items-center text-sm text-muted underline decoration-1 underline-offset-4 hover:text-text"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((value) => !value)}
              >
                {open ? "Hide decisions" : "Engineering decisions"}
              </button>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  )
}
