export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sezanahmed.com";

export type PreviewKind = "redirects" | "metric" | "seopulse" | "bytespace";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  stack: string[];
  tagline: string;
  summary: string;
  overview: string[];
  highlights: { label: string; value: string }[];
  features: { title: string; text: string }[];
  links: ProjectLink[];
  preview: PreviewKind;
};

export const site = {
  name: "Sezan Ahmed",
  alias: "Redoy Khan",
  role: "Senior WordPress Developer & Web Team Lead",
  roleShort: "Web Developer",
  company: "Razib Marketing",
  location: "Dhaka, Bangladesh",
  timezone: "UTC+6",
  email: "sezan.ahmed2022@gmail.com",
  url: siteUrl,
  description:
    "Sezan Ahmed is a Senior WordPress Developer and Web Team Lead at Razib Marketing in Dhaka — building fast, accessible, search-ready websites with WordPress, React and Next.js.",
  availability: "Available for select projects",
  socials: [
    {
      label: "LinkedIn",
      handle: "/in/sezan-ahmed-3668b4199",
      href: "https://www.linkedin.com/in/sezan-ahmed-3668b4199",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      handle: "@redoykhan28",
      href: "https://github.com/redoykhan28",
      icon: "github",
    },
    {
      label: "Facebook",
      handle: "/Redoyv",
      href: "https://www.facebook.com/Redoyv/",
      icon: "facebook",
    },
  ],
  nav: [
    { num: "01", label: "Work", href: "/#work" },
    { num: "02", label: "Services", href: "/#services" },
    { num: "03", label: "About", href: "/#about" },
    { num: "04", label: "Experience", href: "/#experience" },
  ],
  stats: [
    { value: "3+", label: "Years building for the web" },
    { value: "75+", label: "Public repositories on GitHub" },
    { value: "01", label: "Plugin live on WordPress.org" },
    { value: "Lead", label: "Web team at Razib Marketing" },
  ],
  toolkit: [
    "WordPress",
    "PHP",
    "WooCommerce",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "Tailwind CSS",
    "Framer Motion",
    "REST APIs",
    "Git",
    "Cloudflare",
    "Vercel",
    "Figma",
  ],
  about: {
    kicker: "Every layer handled by the same person.",
    paragraphs: [
      "I'm Sezan Ahmed — a computer science graduate who turned a curiosity about how the web works into a career spent shipping it. Three-plus years in, I lead the web team at Razib Marketing, write WordPress plugins used well beyond our client roster, and still give the same care to a 404 page as to a homepage.",
      "My sweet spot is where WordPress meets modern frontend: custom themes and plugins on the back, React and Next.js experiences on the front, and performance and technical SEO underneath both. You'll also find me online as Redoy Khan.",
    ],
    credits: [
      { role: "Strategy", name: "Sezan Ahmed" },
      { role: "WordPress", name: "Sezan Ahmed" },
      { role: "Frontend", name: "Sezan Ahmed" },
      { role: "Backend", name: "Sezan Ahmed" },
      { role: "SEO", name: "Sezan Ahmed" },
      { role: "Deploy", name: "Sezan Ahmed" },
      { role: "Coffee", name: "Still Sezan" },
    ],
  },
  services: [
    {
      index: "01",
      title: "WordPress Engineering",
      text: "Custom themes, plugins and WooCommerce builds — engineered for speed, security and easy editing.",
      tags: ["Custom themes", "Plugins", "WooCommerce", "Migrations", "Security"],
    },
    {
      index: "02",
      title: "Frontend Development",
      text: "React and Next.js interfaces with motion, accessibility and pixel-level care — built to feel fast on every screen.",
      tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      index: "03",
      title: "Backend & APIs",
      text: "Node and Express services, REST APIs, auth and databases that keep products dependable behind the UI.",
      tags: ["Node.js", "Express.js", "REST APIs", "MongoDB", "MySQL"],
    },
    {
      index: "04",
      title: "Performance & Technical SEO",
      text: "Core Web Vitals, schema, redirects and crawl hygiene — sites that load quickly and rank the way they should.",
      tags: ["Core Web Vitals", "Schema", "Redirects", "Search Console", "Cloudflare"],
    },
  ],
  experience: [
    {
      period: "Feb 2026 — Present",
      role: "Senior WordPress Developer & Web Team Lead",
      company: "Razib Marketing",
      location: "Dhaka, Bangladesh",
      current: true,
      bullets: [
        "Lead the web team — planning, reviewing and shipping client websites.",
        "Author of RM Smart Redirects, a WordPress.org plugin published by Razib Marketing.",
        "Own performance, technical SEO and maintenance across the agency's web roster.",
      ],
    },
    {
      period: "2025 — Feb 2026",
      role: "WordPress Developer",
      company: "Razib Marketing",
      location: "Dhaka, Bangladesh",
      bullets: [
        "Built and maintained WordPress websites for hospitality and service clients.",
        "Promoted to Senior WordPress Developer & Web Team Lead.",
      ],
    },
    {
      period: "Oct 2023 — Mar 2025",
      role: "WordPress Developer",
      company: "SEOPage1",
      location: "Dhaka, Bangladesh",
      bullets: [
        "Delivered WordPress builds and customizations for international clients.",
        "Worked across themes, plugins, page speed and technical SEO.",
      ],
    },
    {
      period: "Nov 2022 — Oct 2023",
      role: "Lead Generation Specialist",
      company: "Tech Rajshahi",
      location: "Rajshahi, Bangladesh",
      bullets: [
        "Researched prospects and built outreach systems for the agency.",
      ],
    },
    {
      period: "Jan 2023 — Mar 2023",
      role: "WordPress Developer",
      company: "DevSoftBD",
      location: "Pabna, Rajshahi, Bangladesh",
      bullets: ["Built WordPress websites and customized themes for local clients."],
    },
  ],
  education: {
    period: "2017 — 2021",
    degree: "B.Sc. in Computer Science & Engineering",
    school: "Varendra University",
    location: "Rajshahi, Bangladesh",
  },
  engagements: [
    {
      index: "01",
      title: "One-off Build",
      text: "A single site, feature or plugin — scoped, built and shipped.",
      includes: [
        "Custom WordPress or Next.js build",
        "Plugin or feature development",
        "Performance & SEO pass",
        "Handover plus 14 days of support",
      ],
      metaLabel: "From",
      metaValue: "Scoped",
      cta: "Request a quote",
    },
    {
      index: "02",
      title: "Monthly Care Plan",
      text: "Your site stays fast, secure and up to date — without you chasing it.",
      includes: [
        "Updates, backups & uptime checks",
        "Security hardening and monitoring",
        "Speed and technical SEO tune-ups",
        "Priority fixes when something breaks",
      ],
      metaLabel: "Monthly",
      metaValue: "Retainer",
      cta: "Check availability",
    },
    {
      index: "03",
      title: "Embedded / Team Lead",
      text: "A senior pair of hands inside your team — leading delivery or owning the front end.",
      includes: [
        "Team leadership and code reviews",
        "Architecture and delivery planning",
        "WordPress + React / Next.js",
        "Contract or full-time",
      ],
      metaLabel: "Engagement",
      metaValue: "Let's talk",
      cta: "Start a conversation",
    },
  ],
  recognition: [
    {
      kind: "quote" as const,
      quote:
        "Congratulations! Sezan Ahmed on your promotion — we appreciate the dedication, hard work, and commitment that made this achievement possible.",
      source: "Razib Marketing",
      context: "Promotion announcement · LinkedIn",
    },
    {
      kind: "quote" as const,
      quote:
        "Consistently delivering outstanding results and setting a strong example for others.",
      source: "Razib Marketing",
      context: "Team recognition · Web Team",
    },
    {
      kind: "milestone" as const,
      title: "RM Smart Redirects went live on WordPress.org.",
      text: "Authored by Sezan Ahmed and published by Razib Marketing — a production WordPress plugin built from scratch.",
      meta: "Feb 14, 2026 — WordPress.org",
    },
  ],
  projects: [
    {
      slug: "rm-smart-redirects",
      index: "01",
      title: "RM Smart Redirects",
      category: "WordPress Plugin · SEO",
      year: "2026",
      role: "Author & Lead Developer",
      timeline: "Razib Marketing",
      stack: ["WordPress", "PHP", "MySQL", "JavaScript", "AJAX", "WordPress.org"],
      tagline: "Never lose a ranking to a broken link.",
      summary:
        "A redirect manager and 404 tracker that protects SEO when URLs change — published on WordPress.org as a Razib Marketing plugin.",
      overview: [
        "RM Smart Redirects started with a familiar problem: every time a site changed a slug, moved content or migrated platforms, old links died and rankings quietly leaked away.",
        "I designed and built the plugin to close that gap — a clean, developer-friendly dashboard that creates and manages 301/302 redirects, watches slug changes automatically, and logs every 404 with hit counts so nothing slips through. It ships with a PRO add-on that adds broken-link scanning, regex and wildcard rules, geo-targeted redirects and analytics.",
      ],
      highlights: [
        { label: "Published", value: "WordPress.org" },
        { label: "Version", value: "v2.1" },
        { label: "Requires", value: "WP 5.0+ · PHP 7.2+" },
        { label: "Compat", value: "Multisite ready" },
      ],
      features: [
        {
          title: "Smart redirects",
          text: "Create 301 and 302 redirects, manage them in bulk and test rules before they go live.",
        },
        {
          title: "Auto slug monitoring",
          text: "Detects post and page slug changes and creates the matching redirect for you.",
        },
        {
          title: "Hierarchical fallback",
          text: "When an exact match is missing, the plugin walks up to the parent, then the grandparent URL.",
        },
        {
          title: "404 logging",
          text: "Every broken URL is logged with hit counts and a review queue of suggested redirects.",
        },
        {
          title: "Import / export",
          text: "Move redirect rules between sites with CSV import and export.",
        },
        {
          title: "PRO add-on",
          text: "Broken-link scanner, regex & wildcard redirects, geo-targeting and performance analytics.",
        },
      ],
      links: [
        {
          label: "View on WordPress.org",
          href: "https://wordpress.org/plugins/rm-smart-redirects/",
        },
        { label: "Razib Marketing", href: "https://razibmarketing.com" },
      ],
      preview: "redirects",
    },
    {
      slug: "metric-monitor",
      index: "02",
      title: "MetricMonitor",
      category: "SaaS · Analytics Tooling",
      year: "2026",
      role: "Full-Stack Developer (Solo)",
      timeline: "Personal project",
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "Hono",
        "Cloudflare Workers",
        "Turso",
        "Drizzle ORM",
        "Clerk",
        "Resend",
        "Tailwind CSS",
      ],
      tagline: "Know the moment traffic drops — before the client does.",
      summary:
        "A real-time alerting engine for Google Analytics 4. Build Tag Manager-style rules that watch critical traffic drops and fire Email or Discord alerts on autopilot.",
      overview: [
        "Dashboards only help if someone is watching them. MetricMonitor flips that: you define the rules once, and it watches GA4 for you in real time.",
        "It pairs a Tag Manager-style rule builder with a Hono API running on Cloudflare Workers, Drizzle + Turso for storage, Clerk for auth and Resend for email alerts — so a traffic drop reaches you on Email or Discord within minutes, not at the end of the month.",
      ],
      highlights: [
        { label: "Runtime", value: "Cloudflare Workers" },
        { label: "Database", value: "Turso · Drizzle" },
        { label: "Alerts", value: "Email + Discord" },
        { label: "Auth", value: "Clerk" },
      ],
      features: [
        {
          title: "Visual rule builder",
          text: "Compose triggers, conditions and time windows without writing code.",
        },
        {
          title: "GA4 integration",
          text: "Connects to Google Analytics 4 properties and tracks the metrics that matter.",
        },
        {
          title: "Email alerts",
          text: "Transactional email via Resend the moment a rule fires.",
        },
        {
          title: "Discord alerts",
          text: "Webhook notifications to a channel your team already watches.",
        },
        {
          title: "Edge API",
          text: "Hono on Cloudflare Workers keeps checks fast and globally close.",
        },
        {
          title: "Type-safe data",
          text: "Drizzle ORM over Turso (SQLite) with a typed schema end to end.",
        },
      ],
      links: [
        {
          label: "View on GitHub",
          href: "https://github.com/redoykhan28/MetricMonitor",
        },
      ],
      preview: "metric",
    },
    {
      slug: "seopulse",
      index: "03",
      title: "SEOPulse",
      category: "SaaS · SEO Monitoring",
      year: "2026",
      role: "Full-Stack Developer (Solo)",
      timeline: "Personal project",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
      tagline: "The always-on technical SEO monitor for agencies.",
      summary:
        "Track health scores, catch broken links and automate client reporting from a single dashboard — built for agencies that manage many sites at once.",
      overview: [
        "SEOPulse is a technical SEO monitoring dashboard for teams that look after more than one website. Instead of spot-checking sites, you get a running health score for each one and a prioritized queue of what to fix.",
        "It tracks site health, flags broken links, highlights slow pages and turns the findings into client-ready reports — so the weekly update writes itself.",
      ],
      highlights: [
        { label: "Live", value: "seo-pulse.vercel.app" },
        { label: "Focus", value: "Technical SEO" },
        { label: "Reports", value: "Automated" },
        { label: "Deployed", value: "Vercel" },
      ],
      features: [
        {
          title: "Health scores",
          text: "A single score per site, updated as issues are found and resolved.",
        },
        {
          title: "Broken-link detection",
          text: "Catch dead internal and external links before crawlers punish them.",
        },
        {
          title: "Page-speed flags",
          text: "Highlights pages that slip past Core Web Vitals thresholds.",
        },
        {
          title: "Client reporting",
          text: "Turns audit findings into shareable, branded updates.",
        },
      ],
      links: [
        { label: "Visit live site", href: "https://seo-pulse-sandy.vercel.app" },
        {
          label: "View on GitHub",
          href: "https://github.com/redoykhan28/SEOPulse-",
        },
      ],
      preview: "seopulse",
    },
    {
      slug: "bytespace",
      index: "04",
      title: "ByteSpace",
      category: "EdTech · Course Platform",
      year: "2026",
      role: "Frontend Developer (Solo)",
      timeline: "Personal project",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
      tagline: "A course platform that makes browsing feel effortless.",
      summary:
        "A course platform front end with landing pages, authentication flows, a course archive and fast live search across the catalogue.",
      overview: [
        "ByteSpace is a full marketing site and course archive for an online learning brand. The brief was simple: make hundreds of courses feel easy to browse and quick to find.",
        "I built the landing page, login and registration screens and the course archive with live search — tuned for fast filtering and clean responsive layouts on every screen.",
      ],
      highlights: [
        { label: "Live", value: "bytespace-new.vercel.app" },
        { label: "Pages", value: "Landing · Auth · Archive" },
        { label: "Search", value: "Live filtering" },
        { label: "Deployed", value: "Vercel" },
      ],
      features: [
        {
          title: "Landing pages",
          text: "A conversion-focused home page with hero, search and category browsing.",
        },
        {
          title: "Auth screens",
          text: "Clean login and registration flows.",
        },
        {
          title: "Course archive",
          text: "A filterable catalogue that stays readable as it grows.",
        },
        {
          title: "Live search",
          text: "Instant results as you type, with no page reloads.",
        },
      ],
      links: [
        { label: "Visit live site", href: "https://bytespace-new-weld.vercel.app/" },
        {
          label: "View on GitHub",
          href: "https://github.com/redoykhan28/bytespace-new",
        },
      ],
      preview: "bytespace",
    },
  ] satisfies Project[],
  moreBuilds: [
    {
      name: "Visual Monitor",
      description: "A Next.js app for reviewing websites.",
      stack: "Next.js · TypeScript",
      href: "https://github.com/redoykhan28/Visual-Monitor",
    },
    {
      name: "AIOBOTS",
      description: "OpenAI-powered chatbots built with Next.js.",
      stack: "Next.js · OpenAI API",
      href: "https://github.com/redoykhan28/AIOBOTS",
    },
    {
      name: "Schedulo",
      description: "Pet appointment booking platform.",
      stack: "MERN Stack",
      href: "https://github.com/redoykhan28/schedulo-client",
    },
    {
      name: "Skill-Edge",
      description: "E-learning marketplace with course checkout.",
      stack: "MERN Stack",
      href: "https://github.com/redoykhan28/dev-skill-edge-client",
    },
    {
      name: "E-Mobo",
      description: "Resale e-commerce store for mobile phones.",
      stack: "MERN Stack",
      href: "https://github.com/redoykhan28/dev-e-mobo-client",
    },
    {
      name: "Furnicore",
      description: "Furniture e-commerce storefront.",
      stack: "MERN Stack",
      href: "https://github.com/redoykhan28/furnicore-client",
    },
  ],
  timecodes: {
    hero: "00:00:00:00",
    work: "00:02:00:00",
    services: "00:03:00:00",
    about: "00:04:00:00",
    experience: "00:05:00:00",
    engagements: "00:06:00:00",
    recognition: "00:07:00:00",
    contact: "00:08:00:00",
  },
};

export const projects: Project[] = site.projects;

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
