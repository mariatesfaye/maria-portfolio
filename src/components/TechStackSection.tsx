import { Reveal } from "@/components/Reveal"
import { SectionHeading } from "@/components/SectionHeading"
import { TechIcon } from "@/components/TechIcons"
import { sectionIds, techStack } from "@/data/portfolio"
import { cn } from "@/lib/cn"

export function TechStackSection() {
  return (
    <section
      id={sectionIds.tech}
      aria-labelledby="tech-heading"
      className="section-band scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            index="03"
            title="Tech stack"
            headingId="tech-heading"
            kicker="Tools I reach for across interfaces, services, and day-to-day shipping."
          />
        </Reveal>

        <div className="grid gap-12 sm:gap-14 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-16">
          {techStack.map((group, groupIndex) => (
            <Reveal key={group.id} delayMs={groupIndex * 70}>
              <section
                id={`${sectionIds.tech}-${group.id}`}
                className="scroll-mt-28"
                aria-labelledby={`tech-${group.id}`}
              >
                <div className="flex items-baseline justify-between gap-3 border-b border-border/25 pb-3">
                  <h3
                    id={`tech-${group.id}`}
                    className="text-lg font-medium tracking-tight sm:text-xl"
                  >
                    {group.title}
                  </h3>
                  <span className="font-mono text-[0.65rem] tracking-[0.14em] text-accent">
                    {String(groupIndex + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-6 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4">
                  {group.items.map((item, itemIndex) => (
                    <li key={item.id}>
                      <div
                        className={cn(
                          "tech-icon-card group",
                          groupIndex < 2 && itemIndex < 3 && "tech-icon-lead",
                        )}
                        style={{ transitionDelay: `${itemIndex * 35}ms` }}
                        title={item.name}
                        aria-label={item.name}
                      >
                        <span
                          className="tech-icon-glyph"
                          style={{ ["--tech-color" as string]: item.color }}
                        >
                          <TechIcon id={item.id} />
                        </span>
                        <span className="mt-2 text-center text-[0.7rem] leading-4 text-muted group-hover:text-text sm:text-xs">
                          {item.name}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
