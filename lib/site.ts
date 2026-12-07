/**
 * Single source of truth for the portfolio's content.
 *
 * Editing your text, links, skills or projects should not require touching
 * component code: change the values here and the UI updates.
 *
 * Anything marked `null` is a placeholder on purpose: no email address or
 * LinkedIn profile has been invented. Replace the `null` with the real value
 * (see README → "Placeholders to replace") and the UI will switch from the
 * disabled placeholder state to a live link automatically.
 */

export type NavLink = {
  label: string;
  href: string;
};

export type SkillGroup = {
  title: string;
  /** Short line describing how the skills in this group are used. */
  summary: string;
  skills: string[];
};

export type ProjectLink = {
  label: string;
  href: string;
  /** Rendered as the primary call to action on the card. */
  primary?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  links: ProjectLink[];
  /** Extra repositories listed inside the card, when a project spans several. */
  repositories?: { name: string; href: string }[];
  featured?: boolean;
};

export type JourneyItem = {
  period: string;
  title: string;
  kind: "Training" | "Learning" | "Project";
  description: string;
  highlights: string[];
};

const GITHUB_URL = "https://github.com/oke-c-web";

export const siteConfig = {
  name: "Valentine Agu",
  shortName: "VALENTINE AGU",
  title: "Aspiring AI Engineer | Software Developer",
  location: "Benue State, Nigeria",
  /** Used for canonical URLs, sitemap and social metadata. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://valentine-agu-portfolio.onrender.com",
  description:
    "Valentine Agu is a software developer based in Nigeria building practical software, exploring AI engineering with RAG systems, and working with Go, Python, and modern web tooling.",
  headline: "Building Ideas Into Real-World Software.",
  intro:
    "I'm Valentine Agu, a software developer passionate about building practical solutions, exploring AI engineering, and turning ideas into functional software.",
  github: GITHUB_URL,
  linkedin: "https://www.linkedin.com/in/valentine-agu-58b61739b" as string | null,
  email: "aguval007@gmail.com" as string | null,
} as const;

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const aboutParagraphs: string[] = [
  "I'm a software developer based in Benue State, Nigeria, and most of what I know has come from building things and then figuring out why they broke. Go is where I started: the language's insistence on explicit errors and small, readable programs shaped how I think about code, and the loop of write, test, fix, understand is still how I learn best.",
  "Python came next, and it is where most of my recent work lives. It gave me the libraries to work with data and APIs quickly, which is what led me into AI engineering. I built a retrieval-augmented generation (RAG) chatbot that reads documents, chunks them, embeds them, and answers questions from the retrieved context, and building it taught me more about embeddings and retrieval quality than any tutorial could.",
  "Alongside that I've been working on the backend side of applications: designing APIs, shaping data, and making sure the pieces fit together cleanly. Whether I'm working alone or alongside other developers, my approach is the same. Understand the problem properly before writing code, keep the solution readable, and leave the project in a state someone else can pick up.",
  "I'm not claiming to know everything. I'm early in my career and I'm honest about that. What I bring is consistent practice, real projects I can walk through line by line, and a genuine interest in building software that people actually use.",
];

export const aboutFacts: { label: string; value: string }[] = [
  { label: "Based in", value: "Benue State, Nigeria" },
  { label: "Focus", value: "Backend & AI engineering" },
  { label: "Working with", value: "Go, Python, TypeScript" },
  { label: "Currently", value: "RAG systems & REST APIs" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    summary: "Languages I write day to day across services, scripting, and the web.",
    skills: ["Go (Golang)", "Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Web Development",
    summary: "Building and styling responsive, accessible interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "Next.js"],
  },
  {
    title: "Backend Development",
    summary: "Designing and exposing services that other software can rely on.",
    skills: ["FastAPI", "REST APIs", "HTTP methods", "JSON"],
  },
  {
    title: "AI Engineering",
    summary: "Applied work on retrieval-based AI applications.",
    skills: [
      "Retrieval-Augmented Generation (RAG)",
      "Embeddings and semantic search",
      "ChromaDB vector search",
      "Claude API",
      "Document processing",
    ],
  },
  {
    title: "Tools & Technologies",
    summary: "The everyday tooling around my projects.",
    skills: ["Git", "GitHub", "VS Code", "Supabase"],
  },
];

export const projects: Project[] = [
  {
    slug: "naijastackforge",
    name: "NaijaStackForge",
    tagline: "A Nigerian-focused community and cultural platform",
    description:
      "A platform that showcases Nigeria beyond the headlines: states, culture, food, fashion, events, and community. Built as a content-driven site with its own data layer, so the cultural content can grow without touching layout code.",
    tech: ["JavaScript", "HTML", "CSS", "Supabase"],
    links: [
      {
        label: "Live site",
        href: "https://oke-c-web.github.io/NaijaStackForge/",
        primary: true,
      },
      { label: "Source code", href: GITHUB_URL + "/NaijaStackForge" },
    ],
    featured: true,
  },
  {
    slug: "rag-chatbot",
    name: "RAG Chatbot",
    tagline: "AI-powered document question answering",
    description:
      "A retrieval-augmented generation pipeline: documents are processed, split into overlapping chunks, embedded, and stored so that a question retrieves only the most relevant passages before an answer is generated. The project is where I learned how much retrieval quality matters to answer quality.",
    tech: [
      "Python",
      "RAG",
      "ChromaDB",
      "all-MiniLM-L6-v2",
      "Claude API",
    ],
    links: [
      {
        label: "Source code",
        href: GITHUB_URL + "/RAG.chatbot",
        primary: true,
      },
    ],
    featured: true,
  },
  {
    slug: "go-projects",
    name: "Go Projects",
    tagline: "Where my programming started",
    description:
      "My first language, and still the one I use when I want a small, explicit program. These repositories are where I practised Go's core ideas: error handling you cannot ignore, small packages, and readable code. go-reloaded rebuilds text from formatted input, cli-app is a conference booking CLI with its own tests, and piscine-go holds the exercise set I worked through, shell scripts included.",
    tech: ["Go", "CLI", "Parsing"],
    links: [
      { label: "Go repositories", href: GITHUB_URL, primary: true },
    ],
    repositories: [
      { name: "ascii-art-web", href: GITHUB_URL + "/ascii-art-web" },
      { name: "go-reloaded", href: GITHUB_URL + "/go-reloaded" },
      { name: "cli-app", href: GITHUB_URL + "/cli-app" },
      { name: "piscine-go", href: GITHUB_URL + "/piscine-go" },
      { name: "valage", href: GITHUB_URL + "/valage" },
    ],
  },
  {
    slug: "ascii-art-web",
    name: "ASCII Art Web",
    tagline: "A Go web app that renders text as ASCII art",
    description:
      "A small Go server that turns typed text into banner-style ASCII art in three fonts: standard, shadow and thinkertoy. It handles multi-line input, blank lines and column alignment, and answers with the right status code when a request is malformed. Covered by a test suite for banner parsing and every route.",
    tech: ["Go", "net/http", "HTML templates", "Testing"],
    links: [
      {
        label: "Source code",
        href: GITHUB_URL + "/ascii-art-web",
        primary: true,
      },
    ],
  },
  {
    slug: "learning-python",
    name: "Python Learning Projects",
    tagline: "Practical exercises from my Python track",
    description:
      "After Go, Python is where my recent work lives. This repository is a working record of that progress: exercises, small utilities, and problem-solving practice. It is deliberately public and unpolished in places, because it shows how I actually learn by writing code, reviewing it, and improving it.",
    tech: ["Python", "Problem solving"],
    links: [
      {
        label: "Source code",
        href: GITHUB_URL + "/learning-python",
        primary: true,
      },
    ],
  },
];

export const journey: JourneyItem[] = [
  {
    period: "Learning track",
    title: "Go Programming",
    kind: "Learning",
    description:
      "My first language. I learned Go through small programs rather than large frameworks: the standard library, interfaces, error handling, and writing code that stays readable as it grows.",
    highlights: [
      "valage and go-reloaded repositories",
      "CLI programs and text parsing exercises",
      "Idiomatic Go: explicit errors, small packages",
    ],
  },
  {
    period: "Learning track",
    title: "Python Development",
    kind: "Learning",
    description:
      "Came after Go, and became the language I reach for most. I keep a public repository of exercises and utilities so the progress is visible rather than claimed.",
    highlights: [
      "Fundamentals, data structures and scripting",
      "Working with libraries, files and APIs",
      "Learning in public via learning-python",
    ],
  },
  {
    period: "Ongoing",
    title: "AI Engineering: Retrieval-Augmented Generation",
    kind: "Learning",
    description:
      "Studying how AI applications are assembled around language models: document ingestion, chunking strategies, embeddings, vector retrieval, and grounding answers in retrieved context.",
    highlights: [
      "Built a RAG chatbot end to end",
      "Worked with embeddings (all-MiniLM-L6-v2) and ChromaDB",
      "Learned how chunking and retrieval affect answer quality",
    ],
  },
  {
    period: "Ongoing",
    title: "Backend Development",
    kind: "Learning",
    description:
      "Learning to design APIs that are predictable and easy to consume: routing, request validation, status codes, JSON contracts, and error handling that tells the client what actually went wrong.",
    highlights: [
      "FastAPI services and REST endpoints",
      "HTTP methods, status codes and JSON payloads",
      "Environment-based configuration",
    ],
  },
  {
    period: "Ongoing",
    title: "Personal Software Projects",
    kind: "Project",
    description:
      "Building and maintaining my own projects from idea to deployed result. NaijaStackForge is the longest running of these, and it is where most of my frontend and data-modelling experience comes from.",
    highlights: [
      "NaijaStackForge: content platform with Supabase",
      "RAG chatbot: Python retrieval pipeline",
      "Ongoing Go and Python practice repositories",
    ],
  },
  {
    period: "Mar 2026",
    title: "Learn2Earn NG Piscine: Go",
    kind: "Training",
    description:
      "My entry into programming: an intensive Go piscine at Cole Tech Yard. It was the first time I wrote code every day, worked through exercises I could not solve at first, and learned to read errors instead of avoiding them.",
    highlights: [
      "Daily Go exercises, shell scripts included (piscine-go)",
      "Built ascii-art-web, go-reloaded and cli-app",
      "Learned to debug by reading the error, not guessing",
    ],
  },
  {
    period: "Jul 2026",
    title: "Learn2Earn Fellowship: Python",
    kind: "Training",
    description:
      "A project-based fellowship where I started Python properly. Worked in a team on a Library Manager CLI, owning the delete-a-book flow, then moved into AI engineering and retrieval-augmented generation.",
    highlights: [
      "Team project: Library Manager CLI (delete-book flow)",
      "Python fundamentals through to files, APIs and libraries",
      "Peer and mentor review on every project",
    ],
  },
];

/** Extra links for the contact panel and footer. */
export const contactChannels = [
  {
    id: "github",
    label: "GitHub",
    value: "github.com/oke-c-web",
    href: GITHUB_URL,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/valentine-agu-58b61739b",
    href: siteConfig.linkedin,
  },
  {
    id: "email",
    label: "Email",
    value: "aguval007@gmail.com",
    href: siteConfig.email ? `mailto:${siteConfig.email}` : null,
  },
] as const;
