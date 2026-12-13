export type Portrait = {
  src: string
  alt: string
}

export type Profile = {
  name: string
  role: string
  location: string
  availability: string
  introduction: string
  email: string
  github: string
  linkedin: string
  leetcode: string
  /**
   * Optional. Set this only when a real photo exists, for example
   * `{ src: "/images/portrait.jpg", alt: "Portrait of Maria Tesfaye" }`.
   * It renders only when the field is set and the file is in public/.
   */
  portrait?: Portrait
}

export type NavItem = {
  label: string
  href: string
  id: string
}

export type EngineeringExample = {
  title: string
  summary: string
  /** Expandable detail bullets under the contribution summary. */
  details?: readonly string[]
  /** Label for the expandable details. Defaults to "Technical contributions". */
  detailsLabel?: string
  /** Rendered apart from the numbered platform examples. */
  distinct?: boolean
  /** Eyebrow label for distinct contributions. Defaults to "Frontend migration". */
  distinctLabel?: string
}

export type ExperienceLink = {
  label: string
  href: string
}

export type ExperienceEntry = {
  id: string
  role: string
  company: string
  location?: string
  employmentType?: string
  dates?: string
  introduction: string
  bullets?: readonly string[]
  linksLabel?: string
  links?: readonly ExperienceLink[]
  contributions?: readonly EngineeringExample[]
  technologies?: readonly string[]
  technologyLabel?: string
  emphasis: "primary" | "standard" | "compact"
}

export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  slug: string
  name: string
  category: string
  purpose: string
  capabilities: readonly string[]
  technologies: readonly string[]
  links: readonly ProjectLink[]
  image: {
    src: string
    alt: string
  }
  deployed?: boolean
  /** Shown on project image hover / toggle. Ground these in the project, not in guessed outcomes. */
  decisions: readonly string[]
}

export type ResumeConfig = {
  path: string
  downloadName: string
  /** Shown as a small monospace label only when set, for example "October 2026". */
  updated?: string
}

export type Education = {
  degree: string
  institution: string
  dates: string
  graduation: string
}

export const sectionIds = {
  top: "top",
  experience: "experience",
  projects: "projects",
  tech: "tech",
  about: "about",
  contact: "contact",
} as const

export type HeroFocusArea = {
  label: string
  href: string
  description: string
}

export type TechStackItem = {
  id: string
  name: string
  /** Brand accent used on hover. */
  color: string
}

export type TechStackGroup = {
  id: string
  title: string
  items: readonly TechStackItem[]
}

export const siteDescription =
  "Maria Tesfaye is a full-stack software engineer in Addis Ababa. She contributes to production multi-tenant e-government procurement systems, builds full-stack applications, and evaluates AI coding agents."

export const profile: Profile = {
  name: "Maria Tesfaye",
  role: "Full-Stack Software Engineer",
  location: "Addis Ababa, Ethiopia",
  availability: "Open to remote, hybrid, and on-site opportunities",
  introduction:
    "I build and maintain production web applications across frontend interfaces, backend APIs, and data workflows, from multi-tenant e-government procurement systems to full-stack products and AI coding-agent evaluation.",
  email: "mariatesfaye67@gmail.com",
  github: "https://github.com/mariatesfaye",
  linkedin: "https://www.linkedin.com/in/maria-tesfaye/",
  leetcode: "https://leetcode.com/u/mariaa25/",
  // TODO(Maria): optional portrait. Uncomment and add the file when you have a photo you want on the site.
  // portrait: { src: "/images/portrait.jpg", alt: "Portrait of Maria Tesfaye" },
}

export const heroFocusAreas: readonly HeroFocusArea[] = [
  {
    label: "Frontend Engineering",
    href: `/#${sectionIds.tech}-frontend`,
    description: "Interfaces, state, and complex business workflows",
  },
  {
    label: "Full-Stack Engineering",
    href: `/#${sectionIds.tech}-backend`,
    description: "APIs, data models, and end-to-end product work",
  },
  {
    label: "AI & Evaluation",
    href: `/#${sectionIds.tech}-ai`,
    description: "Benchmarks, agents, and reproducible verification",
  },
] as const

export const techStack: readonly TechStackGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    items: [
      { id: "typescript", name: "TypeScript", color: "#3178C6" },
      { id: "javascript", name: "JavaScript", color: "#F7DF1E" },
      { id: "react", name: "React", color: "#61DAFB" },
      { id: "nextjs", name: "Next.js", color: "#000000" },
      { id: "angular", name: "Angular", color: "#DD0031" },
      { id: "tailwind", name: "Tailwind CSS", color: "#06B6D4" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Full-Stack",
    items: [
      { id: "nodejs", name: "Node.js", color: "#5FA04E" },
      { id: "nestjs", name: "NestJS", color: "#E0234E" },
      { id: "python", name: "Python", color: "#3776AB" },
      { id: "fastapi", name: "FastAPI", color: "#009688" },
      { id: "postgresql", name: "PostgreSQL", color: "#4169E1" },
      { id: "prisma", name: "Prisma", color: "#2D3748" },
      { id: "typeorm", name: "TypeORM", color: "#FE0902" },
    ],
  },
  {
    id: "ai",
    title: "AI & Evaluation",
    items: [
      { id: "harbor", name: "Harbor", color: "#0E5C4B" },
      { id: "testing", name: "Automated testing", color: "#8B5CF6" },
      { id: "benchmarks", name: "Benchmark design", color: "#F59E0B" },
      { id: "terminal-agents", name: "Terminal-agent evaluation", color: "#64748B" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Infrastructure",
    items: [
      { id: "git", name: "Git", color: "#F05032" },
      { id: "github", name: "GitHub", color: "#181717" },
      { id: "docker", name: "Docker", color: "#2496ED" },
      { id: "linux", name: "Linux", color: "#FCC624" },
      { id: "pnpm", name: "pnpm", color: "#F69220" },
      { id: "vitest", name: "Vitest", color: "#6E9F18" },
    ],
  },
] as const

export const navigation: readonly NavItem[] = [
  { label: "Experience", href: `/#${sectionIds.experience}`, id: sectionIds.experience },
  { label: "Projects", href: `/#${sectionIds.projects}`, id: sectionIds.projects },
  { label: "Tech", href: `/#${sectionIds.tech}`, id: sectionIds.tech },
  { label: "About", href: `/#${sectionIds.about}`, id: sectionIds.about },
  { label: "Contact", href: `/#${sectionIds.contact}`, id: sectionIds.contact },
]

export const about = [
  "The part of engineering I keep coming back to is a workflow that has to be right: who may act, which state is allowed next, and whether the document matches the record. My own projects are where I practice that judgment on a smaller scale.",
  "It’s also what draws me to evaluation work: designing tasks and tests that check whether a solution is actually correct, not just one that looks correct.",
] as const

export const contact = {
  heading: "Let's build something useful.",
  body: "I'm interested in roles where I can contribute across the stack and keep growing as a software engineer.",
}

export const experience: readonly ExperienceEntry[] = [
  {
    id: "perago",
    role: "Software Engineer",
    company: "Perago Systems",
    location: "Addis Ababa, Ethiopia",
    dates: "March 2024 – Present",
    introduction:
      "I worked on MEGP and SEGP, multi-tenant electronic government procurement platforms for Malawi and Sierra Leone. My work covered frontend features, backend APIs, and interconnected procurement workflows used by suppliers and government procurement teams.",
    linksLabel: "Platform links",
    links: [
      { label: "Supplier Portal", href: "https://megp.dev.peragosystems.com/" },
      { label: "Back Office", href: "https://megp-bo.dev.peragosystems.com/planning/dashboard" },
    ],
    contributions: [
      {
        title: "Supplier portal and procurement workflows",
        summary:
          "Built supplier-facing features across the procurement lifecycle, from bid submission to contract signing and delivery.",
        details: [
          "Implemented frontend features and backend APIs for bid submission, withdrawal, clarification responses, and related document workflows.",
          "Connected supplier actions with downstream processes, including purchase orders and delivery documentation.",
        ],
      },
      {
        title: "Contract execution and business workflows",
        summary:
          "Developed features for contract execution and related procurement processes, including claims, inspections, and goods receipt.",
        details: [
          "Implemented functionality for contract preparation, payment adjustments, claims review, and purchase-order approvals.",
          "Worked across frontend interfaces and backend logic to support connected contract and procurement workflows.",
        ],
      },
      {
        title: "Tendering and administrative review",
        summary:
          "Developed tendering and administrative features covering amendments, evaluation, awards, and appeals.",
        details: [
          "Implemented workflows for tender amendments, document attachments, evaluation, and award processes.",
          "Worked on administrative appeals, permission handling, and feature configuration.",
        ],
      },
      {
        title: "Planning and tenant configuration",
        summary: "Built and maintained procurement planning features and tenant-specific functionality.",
        details: [
          "Worked on requisitions, vendor recommendations, and RFQ workflows.",
          "Implemented technical team configuration, call-off amounts, and tenant-specific procurement settings.",
        ],
      },
      {
        title: "Mentorship",
        summary: "Helped onboard an intern and supported their development within the MEGP codebase.",
        detailsLabel: "Contributions",
        details: [
          "Introduced the intern to the application architecture, business logic, and procurement workflows.",
          "Helped assign development tasks and reviewed pull requests, providing implementation feedback.",
        ],
      },
      {
        title: "Angular 20 migration",
        summary:
          "Migrated the Ethiopian EGP frontend to Angular 20, adopting Signals and standalone components.",
        distinct: true,
        distinctLabel: "Frontend migration — Ethiopian EGP",
        details: [
          "Migrated existing frontend functionality and updated component patterns.",
          "Adopted Signals and standalone components as part of the modernization.",
        ],
      },
    ],
    technologyLabel: "Technologies",
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Angular",
      "Mantine",
      "NestJS",
      "PostgreSQL",
      "TypeORM",
      "Redux Toolkit",
      "RTK Query",
      "RabbitMQ",
      "Monorepo packages",
    ],
    emphasis: "primary",
  },
  {
    id: "afterquery",
    role: "AI Benchmark Engineer",
    company: "AfterQuery",
    employmentType: "Contract",
    dates: "January 2026 – Present",
    introduction:
      "Build software-engineering benchmarks and evaluate AI coding agents through reproducible tasks, automated checks, and multi-step development scenarios.",
    contributions: [
      {
        title: "Pluto — Terminal-Agent Benchmarks",
        summary:
          "Design and validate Harbor/Terminal-Bench-style coding tasks with Dockerized environments, instructions, and automated tests.",
        details: [
          "Define oracle solutions, structured task specs, and executable test suites.",
          "Validate tasks locally before they ship to evaluation runs.",
        ],
      },
      {
        title: "Deterministic Verification",
        summary:
          "Verify benchmark behavior with executable tests, pre/post-solution checks, and reproducible failure cases.",
        details: [
          "Run tasks locally and compare output against expected results.",
          "Capture edge cases and failure modes agents must handle correctly.",
        ],
      },
      {
        title: "Hydra — Multi-Round Evaluations",
        summary:
          "Develop connected software scenarios across many rounds with persistent state and regression checks.",
        details: [
          "Design 10–40 round flows with contract checkpoints and carried-forward application state.",
          "Add regression checks to measure long-horizon agent performance.",
        ],
      },
      {
        title: "Evaluation Quality",
        summary:
          "Test agent implementations and repairs against task constraints, edge cases, and regression risks.",
        details: [
          "Flag incomplete or incorrect solutions against benchmark requirements.",
          "Exercise repairs and edge cases before benchmarks are finalized.",
        ],
      },
    ],
    technologyLabel: "Technical focus",
    technologies: ["Python", "TypeScript", "Docker", "Automated testing", "Benchmark design"],
    emphasis: "standard",
  },
  {
    id: "qemer",
    role: "Software Engineering Intern",
    company: "Qemer Technologies",
    dates: "January 2024 – March 2024",
    introduction: "Frontend development on an enterprise inventory management system.",
    contributions: [
      {
        title: "Reusable components",
        summary: "Built React components shared across inventory and operational screens.",
        details: [
          "Extracted UI patterns reused across inventory and operational views.",
          "Matched component structure to existing app conventions and API contracts.",
        ],
      },
      {
        title: "API integration",
        summary: "Connected REST APIs to the frontend and built data-driven inventory interfaces.",
        details: [
          "Wired API responses into tables, filters, and workflow screens.",
          "Handled loading and error states for operational data.",
        ],
      },
      {
        title: "Forms and flows",
        summary: "Improved validation, layout, and user flows on inventory screens.",
        details: [
          "Tightened form validation and field-level feedback.",
          "Simplified navigation between related inventory tasks.",
        ],
      },
    ],
    technologyLabel: "Technologies",
    technologies: ["React", "JavaScript", "REST APIs"],
    emphasis: "standard",
  },
]

export const projects: readonly Project[] = [
  {
    slug: "mini-erp",
    name: "Mini ERP",
    category: "Personal project · Full-stack business application",
    purpose:
      "A small business system for inventory and invoicing, with API-enforced roles and PostgreSQL as the record of stock and sales.",
    capabilities: [
      "Admin and staff authentication enforced on the NestJS API.",
      "Inventory balances derived from stock movement history.",
      "Draft-to-issued invoicing that updates stock in one transaction.",
    ],
    technologies: ["Next.js", "TypeScript", "NestJS", "Prisma", "PostgreSQL"],
    links: [
      { label: "Live demo", href: "https://erp-system-phi-gules.vercel.app/" },
      { label: "Source code", href: "https://github.com/mariatesfaye/erp-system" },
    ],
    image: {
      src: "/images/projects/mini-erp.png",
      alt: "Mini ERP products page with a create form and the product table.",
    },
    deployed: true,
    decisions: [
      "Stock is stored as a ledger of in and out movements. The available balance is their sum, so history stays inspectable instead of editing a quantity field directly.",
      "Issuing an invoice checks that it is still a draft, checks availability, writes outgoing movements, and marks the invoice issued inside one database transaction. Issued invoices stay unchanged.",
    ],
  },
  {
    slug: "flowboard",
    name: "FlowBoard",
    category: "Personal project · Collaboration and task management",
    purpose:
      "A workspace for organizing projects and tasks, with membership roles and live board updates when someone else makes a change.",
    capabilities: [
      "Workspace membership with owner, member, and viewer roles.",
      "Boards, tasks, labels, comments, and activity history.",
      "Drag-and-drop task ordering synchronized over Socket.IO.",
    ],
    technologies: ["Next.js", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Socket.IO"],
    links: [{ label: "Source code", href: "https://github.com/mariatesfaye/flowboard" }],
    image: {
      src: "/images/projects/flowboard.png",
      alt: "FlowBoard board with Todo, In Progress, and Done columns.",
    },
    decisions: [
      "Boards, tasks, labels, comments, and activity live in PostgreSQL through Prisma. The Next.js app talks to a NestJS REST API for reads and writes.",
      "Socket.IO sends task and comment events to everyone on that board. Dragging a task updates the UI immediately and rolls back if the request fails. The person who made the change ignores their own socket echo.",
    ],
  },
  {
    slug: "docflow-ai",
    name: "DocFlow AI",
    category: "Personal project · AI-assisted document processing",
    purpose:
      "A document workflow that extracts structured fields from PDFs, then lets a person review and correct them before approval or export.",
    capabilities: [
      "PDF text extraction with an OCR fallback.",
      "A labeled demo extractor, plus an optional OpenAI path.",
      "Editable fields with approval, rejection, and export.",
    ],
    technologies: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL"],
    links: [{ label: "Source code", href: "https://github.com/mariatesfaye/docflow-ai" }],
    image: {
      src: "/images/projects/docflow-ai.png",
      alt: "DocFlow AI operations dashboard with document counts and recent invoices.",
    },
    decisions: [
      "Extraction is treated as a draft until review. People edit fields before approval, rejection, or export so an incorrect value is not treated as final.",
      "The default extractor is deterministic and labeled as a demo. The optional OpenAI path is separate; failures are shown instead of being replaced with a successful-looking result.",
      "An evaluation harness scores synthetic fixtures with known answers. It checks that the pipeline can be reproduced. It is not a measure of accuracy on real documents.",
    ],
  },
  {
    slug: "insight",
    name: "Insight",
    category: "Personal project · Business analytics dashboard",
    purpose:
      "A business analytics workspace for exploring revenue, orders, products, and customers through interactive dashboards—built with seeded fictional demo data, not a production backend.",
    capabilities: [
      "Revenue and order analytics with date-range filtering and period comparisons.",
      "Interactive charts plus searchable, filterable orders and customer views.",
      "Product and category performance, CSV exports, and responsive layouts.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Recharts", "Zod"],
    links: [
      { label: "Source code", href: "https://github.com/mariatesfaye/insight-business-analytics" },
    ],
    image: {
      src: "/images/projects/insight.png",
      alt: "Insight overview dashboard with KPIs, date filters, and analytics navigation.",
    },
    decisions: [
      "All metrics come from seeded fictional Harbor & Co. demo data. There is no production database or network API.",
      "A separate data-access layer simulates asynchronous reads so TanStack Query can demonstrate loading and caching. Aggregations are pure functions so KPIs, charts, and tables stay consistent.",
      "Filters and date ranges live in URL search parameters for shareable views. Date helpers stay UTC-safe so server and client renders match. Tests cover important calculation and comparison behavior.",
    ],
  },
]

export const education: Education = {
  degree: "BSc in Software Engineering",
  institution: "Addis Ababa University — Addis Ababa Institute of Technology (AAiT)",
  dates: "2021 – 2025",
  graduation: "July 2025",
}

export const resume: ResumeConfig = {
  path: "/resume/Maria_Tesfaye_FSCV1.pdf",
  downloadName: "Maria-Tesfaye-Resume.pdf",
}
