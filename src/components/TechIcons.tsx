import Image from "next/image"
import { Container, FlaskConical, Gauge, Terminal } from "lucide-react"
import { cn } from "@/lib/cn"

const brandFiles: Record<string, string> = {
  typescript: "/icons/tech/typescript.svg",
  javascript: "/icons/tech/javascript.svg",
  react: "/icons/tech/react.svg",
  nextjs: "/icons/tech/nextdotjs.svg",
  angular: "/icons/tech/angular.svg",
  tailwind: "/icons/tech/tailwindcss.svg",
  nodejs: "/icons/tech/nodedotjs.svg",
  nestjs: "/icons/tech/nestjs.svg",
  python: "/icons/tech/python.svg",
  fastapi: "/icons/tech/fastapi.svg",
  postgresql: "/icons/tech/postgresql.svg",
  prisma: "/icons/tech/prisma.svg",
  typeorm: "/icons/tech/typeorm.svg",
  git: "/icons/tech/git.svg",
  github: "/icons/tech/github.svg",
  docker: "/icons/tech/docker.svg",
  linux: "/icons/tech/linux.svg",
  pnpm: "/icons/tech/pnpm.svg",
  vitest: "/icons/tech/vitest.svg",
}

const conceptual = {
  harbor: Container,
  testing: FlaskConical,
  benchmarks: Gauge,
  "terminal-agents": Terminal,
} as const

const labelAliases: Record<string, string> = {
  typescript: "typescript",
  javascript: "javascript",
  react: "react",
  "next.js": "nextjs",
  nextjs: "nextjs",
  angular: "angular",
  "tailwind css": "tailwind",
  tailwind: "tailwind",
  "node.js": "nodejs",
  nestjs: "nestjs",
  python: "python",
  fastapi: "fastapi",
  postgresql: "postgresql",
  prisma: "prisma",
  typeorm: "typeorm",
  git: "git",
  github: "github",
  docker: "docker",
  linux: "linux",
  pnpm: "pnpm",
  vitest: "vitest",
  harbor: "harbor",
  "automated testing": "testing",
  "benchmark design": "benchmarks",
  "terminal-agent evaluation": "terminal-agents",
}

export function iconIdForLabel(label: string) {
  return labelAliases[label.trim().toLowerCase()]
}

export function TechIcon({ id, className }: { id: string; className?: string }) {
  const file = brandFiles[id]
  if (file) {
    return (
      <Image
        src={file}
        alt=""
        width={32}
        height={32}
        className={cn("size-8 object-contain", className)}
        unoptimized
      />
    )
  }

  const Icon = conceptual[id as keyof typeof conceptual]
  if (!Icon) return null
  return <Icon aria-hidden="true" className={cn("size-8", className)} />
}
