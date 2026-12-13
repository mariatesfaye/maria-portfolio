import { cn } from "@/lib/cn"

export function TechTags({
  items,
  className,
}: {
  items: readonly string[]
  className?: string
}) {
  return (
    <p className={cn("font-mono text-xs leading-6 text-muted", className)}>
      <span className="sr-only">Technologies: </span>
      {items.join(" · ")}
    </p>
  )
}
