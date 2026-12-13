"use client"

import { ExternalLink as ExternalIcon } from "lucide-react"
import Image from "next/image"
import { useId, useState } from "react"
import { GitHubIcon } from "@/components/BrandIcons"
import { ExternalLink } from "@/components/ExternalLink"
import { Reveal } from "@/components/Reveal"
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
}: {
  project: Project
  imageAvailable: boolean
  delayMs?: number
  index?: number
}) {
  const panelId = useId()
  const [open, setOpen] = useState(false)
  const hasDecisions = project.decisions.length > 0

  return (
    <Reveal delayMs={delayMs}>
      <article className="project-card group flex h-full flex-col">
        {typeof index === "number" ? (
          <p className="mb-3 font-mono text-[0.6875rem] tracking-[0.16em] text-muted">
            {String(index).padStart(2, "0")}
          </p>
        ) : null}
        <figure
          className={cn(
            "project-shot relative overflow-hidden bg-bg-elevated ring-1 ring-border/25",
            open && "is-open",
          )}
        >
          <div className="relative aspect-[16/10]">
            {imageAvailable ? (
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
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
                  {project.decisions.map((decision, index) => (
                    <li key={decision} className="flex gap-3 text-sm leading-6 text-white/92">
                      <span className="font-mono text-[0.65rem] tracking-wide text-white/45">
                        0{index + 1}
                      </span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </figure>

        <div className="mt-5 flex flex-1 flex-col">
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
            {project.category}
            {project.deployed ? (
              <>
                <span aria-hidden="true"> · </span>
                Deployed
              </>
            ) : null}
          </p>
          <h3 className="mt-2 text-2xl font-medium tracking-tight transition-colors duration-300 group-hover:text-accent">
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-6 text-pretty text-muted sm:text-[0.98rem] sm:leading-7">
            {project.purpose}
          </p>

          <p className="mt-4 font-mono text-[0.6875rem] leading-5 tracking-wide text-muted">
            {project.technologies.slice(0, 5).join(" · ")}
          </p>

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
