import { FileText, Mail } from "lucide-react"
import Link from "next/link"
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "@/components/BrandIcons"
import { CopyrightYear } from "@/components/CopyrightYear"
import { ExternalLink } from "@/components/ExternalLink"
import { profile } from "@/data/portfolio"
import { isResumeAvailable } from "@/lib/assets"

export function Footer() {
  const resumeAvailable = isResumeAvailable()

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-medium">{profile.name}</p>
          <p className="text-sm text-muted">{profile.role}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-1">
            <li>
              <ExternalLink
                href={profile.linkedin}
                aria-label="LinkedIn"
                showArrow={false}
                className="inline-flex size-11 items-center justify-center text-muted hover:text-text"
              >
                <LinkedInIcon className="size-[1.125rem]" />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink
                href={profile.github}
                aria-label="GitHub"
                showArrow={false}
                className="inline-flex size-11 items-center justify-center text-muted hover:text-text"
              >
                <GitHubIcon className="size-[1.125rem]" />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink
                href={profile.leetcode}
                aria-label="LeetCode"
                showArrow={false}
                className="inline-flex size-11 items-center justify-center text-muted hover:text-text"
              >
                <LeetCodeIcon className="size-[1.125rem]" />
              </ExternalLink>
            </li>
            <li>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="inline-flex size-11 items-center justify-center text-muted hover:text-text"
              >
                <Mail aria-hidden="true" className="size-[1.125rem]" />
              </a>
            </li>
            {resumeAvailable ? (
              <li>
                <Link
                  href="/resume"
                  aria-label="Resume"
                  className="inline-flex size-11 items-center justify-center text-muted hover:text-text"
                >
                  <FileText aria-hidden="true" className="size-[1.125rem]" />
                </Link>
              </li>
            ) : null}
          </ul>
        </nav>
        <p className="font-mono text-xs text-muted">
          © <CopyrightYear /> {profile.name}
        </p>
      </div>
    </footer>
  )
}
