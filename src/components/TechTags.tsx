import { cn } from "@/lib/cn"

export function TechTags({
  items,
  className,
}: {
  items: readonly string[]
  className?: string
}) {
  return (
    <ul className={cn("flex flex-wrap gap-x-1 gap-y-1", className)} aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>
          <span className="tech-chip font-mono text-xs leading-6 text-muted">{item}</span>
        </li>
      ))}
    </ul>
  )
}
