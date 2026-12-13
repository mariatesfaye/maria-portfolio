import { Mail } from "lucide-react"
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "@/components/BrandIcons"
import { ExternalLink } from "@/components/ExternalLink"
import { profile } from "@/data/portfolio"
import { cn } from "@/lib/cn"

const socials = [
  { label: "GitHub", href: profile.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
  { label: "LeetCode", href: profile.leetcode, Icon: LeetCodeIcon },
] as const

export function SocialLinks({
  className,
  includeEmail = false,
}: {
  className?: string
  includeEmail?: boolean
}) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-1", className)}>
      {socials.map(({ label, href, Icon }) => (
        <li key={href}>
          <ExternalLink
            href={href}
            aria-label={label}
            showArrow={false}
            className="icon-control inline-flex size-11 items-center justify-center text-muted hover:text-text"
          >
            <Icon className="size-[1.125rem]" />
          </ExternalLink>
        </li>
      ))}
      {includeEmail ? (
        <li>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="icon-control inline-flex size-11 items-center justify-center text-muted hover:text-text"
          >
            <Mail aria-hidden="true" className="size-[1.125rem]" />
          </a>
        </li>
      ) : null}
    </ul>
  )
}
