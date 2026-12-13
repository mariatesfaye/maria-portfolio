import { iconIdForLabel, TechIcon } from "@/components/TechIcons"
import { cn } from "@/lib/cn"

export function TechTags({
  items,
  className,
}: {
  items: readonly string[]
  className?: string
}) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="Technologies">
      {items.map((item) => {
        const iconId = iconIdForLabel(item)
        return (
          <li key={item}>
            <span className="tech-chip inline-flex items-center gap-1.5 font-mono text-xs leading-5 text-muted">
              {iconId ? <TechIcon id={iconId} className="size-3.5" /> : null}
              {item}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
