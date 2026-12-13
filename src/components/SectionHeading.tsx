import { cn } from "@/lib/cn"

export function SectionHeading({
  index,
  title,
  headingId,
  className,
}: {
  index: string
  title: string
  headingId: string
  className?: string
}) {
  return (
    <div className={cn("mb-10 sm:mb-14", className)}>
      <p className="font-mono text-[0.6875rem] tracking-[0.22em] text-accent uppercase">{index}</p>
      <h2
        id={headingId}
        tabIndex={-1}
        className="focus-target mt-3 scroll-mt-24 text-3xl font-medium tracking-tight text-balance sm:text-5xl sm:leading-[1.1]"
      >
        {title}
      </h2>
    </div>
  )
}
