import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectPreview } from "@/components/project-preview";
import { Reveal } from "@/components/reveal";
import { getProject, projects, site } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Work" };

  const title = `${project.title} — ${project.category}`;
  const description = project.summary;

  return {
    title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${title} — ${site.name}`,
      description,
      url: `/work/${project.slug}`,
      images: [
        {
          url: "/images/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.roleShort}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${site.name}`,
      description,
      images: ["/images/og-image.jpg"],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const total = String(projects.length).padStart(2, "0");

  return (
    <article className="relative isolate overflow-hidden pt-[100px] md:pt-[124px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0 opacity-60" />
        <div className="absolute -right-[14%] -top-[20%] h-[60vh] w-[60vh] rounded-full bg-accent/15 blur-[150px]" />
      </div>

      <div className="shell">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/50 md:text-[11px]">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 transition-colors hover:text-accent"
          >
            <ArrowLeft
              className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            All work
          </Link>
          <span>
            ({project.index} / {total}) — Case study
          </span>
          <span className="hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
            REC {site.timecodes.work}
          </span>
        </div>

        <div className="mt-10 grid gap-8 md:mt-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent md:text-[11px]">
              {project.category} — {project.year}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.7rem,7.6vw,7.6rem)] font-semibold uppercase leading-[0.88] tracking-[-0.045em] text-cream">
              {project.title}
            </h1>
          </div>
          <div className="flex flex-col justify-end lg:col-span-4">
            <p className="text-base leading-relaxed text-cream/65 md:text-lg">
              {project.summary}
            </p>
          </div>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-6 md:mt-12 md:grid-cols-4">
          {[
            ["Role", project.role],
            ["Timeline", project.timeline],
            ["Year", project.year],
            ["Stack", project.stack.slice(0, 3).join(" · ")],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-cream/40 md:text-[10px]">
                {label}
              </dt>
              <dd className="mt-2 font-display text-base font-medium leading-snug text-cream md:text-lg">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <Reveal className="mt-10 md:mt-12">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[32px] bg-accent/10 blur-3xl"
            />
            <div className="overflow-hidden rounded-2xl border border-line bg-ink-2 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)]">
              <div className="aspect-[16/10]">
                <ProjectPreview kind={project.preview} />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <aside className="lg:col-span-4">
            <div className="space-y-9 lg:sticky lg:top-28">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  (01) — Overview
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.6rem,2.4vw,2.3rem)] font-semibold uppercase leading-[1.02] tracking-[-0.025em] text-cream">
                  {project.tagline}
                </h2>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/40">
                  Links
                </p>
                <div className="mt-3 flex flex-col gap-2.5">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-between gap-3 rounded-full border border-line px-4 py-2.5 text-sm text-cream/80 transition-colors hover:border-accent hover:text-accent"
                    >
                      {link.label}
                      <ArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/40">
                  Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/60 transition-colors hover:border-accent/60 hover:text-cream"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="space-y-5">
              {project.overview.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p className="text-base leading-relaxed text-cream/70 md:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.06} className="mt-10">
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
                {project.highlights.map((highlight) => (
                  <div key={highlight.label} className="bg-ink px-4 py-5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-cream/40">
                      {highlight.label}
                    </p>
                    <p className="mt-2 font-display text-base font-semibold leading-snug text-cream md:text-lg">
                      {highlight.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="mt-14 md:mt-16">
              <Reveal>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  (02) — What I built
                </p>
              </Reveal>
              <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {project.features.map((feature, i) => (
                  <Reveal key={feature.title} delay={(i % 2) * 0.05}>
                    <div className="border-t border-line pt-5">
                      <span className="font-mono text-[10px] text-cream/35">
                        0{i + 1}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-semibold uppercase leading-tight tracking-[-0.02em] text-cream md:text-2xl">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-cream/60">
                        {feature.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* next project */}
        <div className="mt-20 border-t border-line pt-8 md:mt-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/40">
            Next project
          </p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group mt-4 flex items-center justify-between gap-4 border-b border-line pb-8"
          >
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/45">
                ({nextProject.index}) — {nextProject.category}
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,5.2vw,5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.04em] text-cream transition-colors duration-300 group-hover:text-accent">
                {nextProject.title}
              </h2>
            </div>
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-cream transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink md:size-16">
              <ArrowUpRight className="size-5" aria-hidden="true" />
            </span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cream/50 transition-colors hover:text-accent md:text-[11px]"
            >
              <ArrowLeft
                className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              All projects
            </Link>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-display text-[13px] font-semibold uppercase tracking-[0.05em] text-cream transition-colors hover:border-accent hover:text-accent"
            >
              Start a project like this
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
