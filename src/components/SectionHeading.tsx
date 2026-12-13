import { cn } from "@/lib/cn"

export function SectionHeading({
  index,
  title,
  headingId,
  className,
  kicker,
}: {
  index: string
  title: string
  headingId: string
  className?: string
  kicker?: string
}) {
  return (
    <div className={cn("section-heading mb-12 sm:mb-16", className)}>
      <div className="flex flex-wrap items-end gap-x-4 gap-y-1 sm:gap-x-6">
        <p className="section-index font-mono text-accent/80">{index}</p>
        <h2
          id={headingId}
          tabIndex={-1}
          className="focus-target scroll-mt-24 text-4xl font-medium tracking-tight text-balance sm:text-5xl sm:leading-[1.05] lg:text-[3.5rem]"
        >
          {title}
        </h2>
      </div>
      {kicker ? (
        <p className="mt-5 max-w-[54ch] text-base leading-7 text-muted sm:text-lg sm:leading-8">{kicker}</p>
      ) : null}
    </div>
  )
}
