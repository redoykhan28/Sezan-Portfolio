import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectPreview } from "@/components/project-preview";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { projects, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work by Sezan Ahmed — a WordPress.org plugin, full-stack SaaS tools, and front-end builds with WordPress, React and Next.js.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work — Sezan Ahmed",
    description:
      "Selected work by Sezan Ahmed — a WordPress.org plugin, full-stack SaaS tools, and front-end builds with WordPress, React and Next.js.",
    url: "/work",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sezan Ahmed — Web Developer",
      },
    ],
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-[100px] md:pt-[124px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="hero-grid absolute inset-0 opacity-70" />
          <div className="absolute -right-[12%] -top-[30%] h-[60vh] w-[60vh] rounded-full bg-accent/15 blur-[150px]" />
        </div>

        <div className="shell pb-14 md:pb-20">
          <div className="flex items-center justify-between gap-4 border-b border-line pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/50 md:text-[11px]">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              (Work index — 2024 → 2026)
            </span>
            <span className="hidden sm:inline">04 case studies · 06 more builds</span>
          </div>

          <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:gap-6">
            <Reveal className="lg:col-span-8">
              <h1 className="font-display text-[clamp(2.7rem,7vw,7rem)] font-semibold uppercase leading-[0.9] tracking-[-0.045em] text-cream">
                Selected work
                <br />
                &amp;{" "}
                <em className="font-serif font-normal italic normal-case tracking-[-0.02em] text-accent">
                  experiments.
                </em>
              </h1>
            </Reveal>
            <Reveal
              delay={0.1}
              className="flex flex-col justify-end lg:col-span-4"
            >
              <p className="max-w-sm text-base leading-relaxed text-cream/60">
                Products, plugins and platforms I&apos;ve designed, built and
                shipped — each one a real problem solved with WordPress, React
                and Next.js.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="shell pb-20 md:pb-28">
        <div className="grid gap-x-5 gap-y-14 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.08}>
              <Link href={`/work/${project.slug}`} className="group block">
                <div className="overflow-hidden rounded-2xl border border-line bg-ink-2 transition-colors duration-300 group-hover:border-accent/60">
                  <div className="aspect-[16/10] transition-transform duration-700 ease-out group-hover:scale-[1.025]">
                    <ProjectPreview kind={project.preview} />
                  </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/45 md:text-[11px]">
                      <span className="text-accent">({project.index})</span>
                      {project.category} · {project.year}
                    </div>
                    <h2 className="mt-2 font-display text-[clamp(1.7rem,3.2vw,2.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-cream transition-colors duration-300 group-hover:text-accent">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-cream/55 md:text-[15px]">
                      {project.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-cream/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-cream transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* more builds */}
        <div className="mt-20 md:mt-28">
          <Reveal>
            <SectionHeader
              index="02"
              label="More builds & experiments"
              timecode="00:06:00:00"
              right="Open source on GitHub"
            />
          </Reveal>
          <ul className="mt-8 border-t border-line">
            {site.moreBuilds.map((build) => (
              <li key={build.name} className="border-b border-line">
                <a
                  href={build.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-12 items-center gap-x-4 gap-y-1.5 py-5"
                >
                  <span className="col-span-9 font-display text-xl font-semibold uppercase tracking-[-0.02em] text-cream transition-colors group-hover:text-accent md:col-span-4 md:text-2xl">
                    {build.name}
                  </span>
                  <span className="col-span-9 text-sm text-cream/55 md:col-span-5">
                    {build.description}
                  </span>
                  <span className="col-span-2 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/40 md:col-span-2">
                    {build.stack}
                  </span>
                  <span className="col-span-3 flex justify-end md:col-span-1">
                    <ArrowUpRight
                      className="size-4 text-cream/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* bottom nav */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-8">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cream/50 transition-colors hover:text-accent md:text-[11px]"
          >
            <ArrowLeft
              className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back to home
          </Link>
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.04em] text-ink transition-colors hover:bg-accent"
          >
            Have a project in mind? Let&apos;s talk
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
