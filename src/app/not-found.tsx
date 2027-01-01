import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden pb-20 pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="absolute -right-[14%] top-[10%] h-[60vh] w-[60vh] rounded-full bg-accent/15 blur-[150px]" />
      </div>

      <div className="shell">
        <div className="flex items-center justify-between gap-4 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-cream/55 md:text-[11px]">
          <span>(404) — Page not found</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            REC 00:00:00:00
          </span>
        </div>

        <h1 className="mt-10 max-w-[14ch] font-display text-[clamp(2.8rem,8vw,8.5rem)] font-semibold uppercase leading-[0.88] tracking-[-0.05em] text-cream md:mt-14">
          This page{" "}
          <em className="font-serif font-normal italic normal-case tracking-[-0.02em] text-accent">
            shipped elsewhere.
          </em>
        </h1>

        <p className="mt-7 max-w-md text-base leading-relaxed text-cream/60 md:text-lg">
          The link you followed doesn&apos;t exist — or it moved. Let&apos;s get
          you back to the good part.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.04em] text-ink transition-colors hover:bg-accent"
          >
            <ArrowLeft
              className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back home
          </Link>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.04em] text-cream transition-colors hover:border-accent hover:text-accent"
          >
            Browse work
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
