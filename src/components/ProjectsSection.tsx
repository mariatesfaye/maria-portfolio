import { GitHubIcon } from "@/components/BrandIcons"
import { ExternalLink } from "@/components/ExternalLink"
import { ProjectCard } from "@/components/ProjectCard"
import { Reveal } from "@/components/Reveal"
import { SectionHeading } from "@/components/SectionHeading"
import { profile, projects, sectionIds } from "@/data/portfolio"
import { publicFileExists } from "@/lib/assets"

export function ProjectsSection() {
  return (
    <section id={sectionIds.projects} aria-labelledby="projects-heading" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading index="02" title="Selected projects" headingId="projects-heading" />
        </Reveal>

        <div className="grid gap-14 sm:gap-16 md:grid-cols-2 md:gap-x-10 md:gap-y-20">
          {projects.map((project, index) => (
            <div
              key={project.slug}
              className={index % 2 === 1 ? "md:mt-12" : undefined}
            >
              <ProjectCard
                project={project}
                imageAvailable={publicFileExists(project.image.src)}
                delayMs={index * 90}
                index={index + 1}
              />
            </div>
          ))}
        </div>

        <Reveal delayMs={120}>
          <p className="mt-16 flex flex-wrap items-center gap-3 text-sm leading-6 sm:mt-20">
            <span className="text-muted">More of my work is on</span>
            <ExternalLink
              href={profile.github}
              showArrow={false}
              className="min-h-11 gap-2 text-accent underline decoration-1 underline-offset-4 hover:text-accent-hover"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </ExternalLink>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
