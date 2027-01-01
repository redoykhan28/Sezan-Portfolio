import type { PreviewKind } from "@/lib/site";
import { cn } from "@/lib/utils";

const chromeUrls: Record<PreviewKind, string> = {
  redirects: "rm-smart-redirects — wp-admin",
  metric: "metricmonitor.app / rules",
  seopulse: "seo-pulse.vercel.app / overview",
  bytespace: "bytespace.vercel.app",
};

export function ProjectPreview({
  kind,
  className,
}: {
  kind: PreviewKind;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "@container relative h-full w-full overflow-hidden bg-[#0f0f0f] text-cream",
        className
      )}
    >
      <div
        className="absolute inset-0 flex flex-col"
        style={{ fontSize: "2.5cqw" }}
      >
        {/* browser chrome */}
        <div className="flex h-[2.4em] shrink-0 items-center gap-[0.8em] border-b border-cream/10 bg-[#0b0b0b] px-[1em]">
          <div className="flex gap-[0.35em]" aria-hidden="true">
            <span className="size-[0.5em] rounded-full bg-accent" />
            <span className="size-[0.5em] rounded-full bg-cream/20" />
            <span className="size-[0.5em] rounded-full bg-cream/20" />
          </div>
          <div className="mx-auto flex h-[1.5em] w-[52%] items-center justify-center gap-[0.35em] truncate rounded-[0.4em] bg-cream/[0.06] px-[0.8em] font-mono text-[0.54em] tracking-[0.02em] text-cream/45">
            <span className="size-[0.42em] shrink-0 rounded-full bg-accent" />
            <span className="truncate">{chromeUrls[kind]}</span>
          </div>
          <span className="shrink-0 font-mono text-[0.46em] uppercase tracking-[0.16em] text-cream/30">
            Preview
          </span>
        </div>

        {/* content */}
        <div className="relative min-h-0 flex-1 overflow-hidden">
          {kind === "redirects" && <RedirectsPreview />}
          {kind === "metric" && <MetricPreview />}
          {kind === "seopulse" && <SeoPulsePreview />}
          {kind === "bytespace" && <BytespacePreview />}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* RM Smart Redirects                                               */
/* ---------------------------------------------------------------- */

function RedirectsPreview() {
  const rows: [string, string, string, string][] = [
    ["/old-hotel-page", "/hotels/old-page", "301", "Active"],
    ["/blog/2024/offer", "/offers", "301", "Active"],
    ["/menu.pdf", "/dining", "302", "Active"],
    ["/rooms/deluxe-old", "/rooms/deluxe", "301", "Review"],
  ];
  const nav = ["Dashboard", "Redirects", "404 Logs", "Review Queue", "Tools", "Settings"];

  return (
    <div className="flex h-full bg-[#0f0f0f]">
      <aside className="flex w-[21%] flex-col gap-[0.9em] border-r border-cream/10 bg-[#0b0b0b] p-[1.1em]">
        <div className="flex items-center gap-[0.5em]">
          <span className="grid size-[1.9em] shrink-0 place-items-center rounded-[0.4em] bg-accent font-display text-[0.78em] font-bold text-ink">
            RM
          </span>
          <span className="font-display text-[0.8em] font-semibold leading-[1.1]">
            Smart
            <br />
            Redirects
          </span>
        </div>
        <nav className="mt-[0.5em] space-y-[0.22em]">
          {nav.map((item, i) => (
            <div
              key={item}
              className={cn(
                "flex items-center gap-[0.5em] rounded-[0.35em] px-[0.6em] py-[0.45em] text-[0.68em]",
                i === 1 ? "bg-accent/15 text-accent" : "text-cream/45"
              )}
            >
              <span className="size-[0.5em] rounded-[0.14em] bg-current opacity-70" />
              {item}
            </div>
          ))}
        </nav>
        <div className="mt-auto rounded-[0.45em] border border-accent/25 bg-accent/10 p-[0.6em] text-[0.56em] leading-snug text-cream/70">
          <span className="font-mono font-semibold text-accent">PRO</span> — broken-link
          scanner, regex redirects &amp; analytics.
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-[0.8em] p-[1.15em]">
        <div className="flex items-center justify-between gap-[0.6em]">
          <div>
            <p className="font-mono text-[0.52em] uppercase tracking-[0.18em] text-cream/40">
              SEO / URL Management
            </p>
            <h3 className="font-display text-[1.3em] font-semibold leading-tight">
              Redirects
            </h3>
          </div>
          <span className="shrink-0 rounded-[0.4em] bg-accent px-[0.9em] py-[0.5em] font-display text-[0.64em] font-semibold text-ink">
            + New redirect
          </span>
        </div>

        <div className="grid grid-cols-3 gap-[0.6em]">
          {[
            ["128", "Active redirects"],
            ["36", "404s caught"],
            ["12.4k", "Total hits"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="rounded-[0.5em] border border-cream/10 bg-[#121212] px-[0.8em] py-[0.65em]"
            >
              <p className="font-display text-[1.25em] font-semibold leading-none">
                {value}
              </p>
              <p className="mt-[0.35em] font-mono text-[0.5em] uppercase tracking-[0.12em] text-cream/40">
                {label}
              </p>
            </div>
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-hidden rounded-[0.6em] border border-cream/10 bg-[#0b0b0b]">
          <div className="grid grid-cols-[1.25fr_1.25fr_0.45fr_0.6fr] gap-[0.5em] border-b border-cream/10 px-[0.9em] py-[0.6em] font-mono text-[0.48em] uppercase tracking-[0.14em] text-cream/35">
            <span>Source</span>
            <span>Target</span>
            <span>Type</span>
            <span>Status</span>
          </div>
          {rows.map(([source, target, type, status]) => (
            <div
              key={source}
              className="grid grid-cols-[1.25fr_1.25fr_0.45fr_0.6fr] items-center gap-[0.5em] border-b border-cream/[0.06] px-[0.9em] py-[0.5em] font-mono text-[0.56em]"
            >
              <span className="truncate text-cream/80">{source}</span>
              <span className="truncate text-cream/40">→ {target}</span>
              <span>
                <span className="rounded-[0.3em] bg-cream/10 px-[0.5em] py-[0.18em] text-[0.9em] text-accent">
                  {type}
                </span>
              </span>
              <span
                className={cn(
                  "flex items-center gap-[0.32em]",
                  status === "Review" ? "text-accent" : "text-cream/50"
                )}
              >
                <span className="size-[0.45em] rounded-full bg-current" />
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* MetricMonitor                                                    */
/* ---------------------------------------------------------------- */

function MetricPreview() {
  return (
    <div className="flex h-full flex-col gap-[0.75em] bg-[#0e0e0e] p-[1.1em]">
      <div className="flex items-center justify-between gap-[0.6em]">
        <div className="flex items-center gap-[0.5em]">
          <span className="grid size-[1.5em] shrink-0 place-items-center rounded-[0.4em] bg-accent font-display text-[0.72em] font-bold text-ink">
            M
          </span>
          <span className="font-display text-[0.95em] font-semibold">
            MetricMonitor
          </span>
          <span className="ml-[0.4em] hidden rounded-full bg-cream/5 px-[0.65em] py-[0.22em] font-mono text-[0.5em] text-cream/45 sm:inline">
            Acme — GA4
          </span>
        </div>
        <div className="flex gap-[0.2em] font-mono text-[0.55em]">
          <span className="rounded-[0.35em] bg-cream/10 px-[0.7em] py-[0.38em] text-cream">
            Rules
          </span>
          <span className="px-[0.6em] py-[0.38em] text-cream/40">Alerts</span>
          <span className="px-[0.6em] py-[0.38em] text-cream/40">Settings</span>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1.5fr_1fr] gap-[0.7em]">
        {/* chart card */}
        <div className="flex min-h-0 flex-col rounded-[0.6em] border border-cream/10 bg-[#121212] p-[0.9em]">
          <div className="flex items-start justify-between gap-[0.5em]">
            <div>
              <p className="font-mono text-[0.5em] uppercase tracking-[0.16em] text-cream/40">
                Sessions — last 24h
              </p>
              <p className="mt-[0.18em] font-display text-[1.65em] font-semibold leading-none">
                24,861
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-accent/15 px-[0.65em] py-[0.28em] font-mono text-[0.5em] text-accent">
              −32% · alert fired
            </span>
          </div>
          <div className="relative mt-[0.6em] min-h-0 flex-1">
            <svg
              viewBox="0 0 320 130"
              preserveAspectRatio="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="mm-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ff4500" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#ff4500" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line
                x1="0"
                x2="320"
                y1="58"
                y2="58"
                stroke="#ede8dc"
                strokeOpacity="0.16"
                strokeDasharray="4 5"
                strokeWidth="1"
              />
              <path
                d="M0 64 L26 52 L52 58 L78 40 L104 46 L130 30 L156 36 L182 26 L208 32 L234 30 L258 34"
                fill="none"
                stroke="#ede8dc"
                strokeWidth="2.2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <path
                d="M258 34 L274 42 L290 86 L320 112"
                fill="none"
                stroke="#ff4500"
                strokeWidth="2.4"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <path
                d="M0 64 L26 52 L52 58 L78 40 L104 46 L130 30 L156 36 L182 26 L208 32 L234 30 L258 34 L274 42 L290 86 L320 112 L320 130 L0 130 Z"
                fill="url(#mm-fill)"
              />
              <circle
                cx="290"
                cy="86"
                r="4.5"
                fill="#ff4500"
                stroke="#0e0e0e"
                strokeWidth="2"
              />
            </svg>
            <div className="absolute left-[8%] top-[6px] rounded-[0.3em] bg-cream px-[0.55em] py-[0.18em] font-mono text-[0.46em] font-medium text-ink">
              Rule fired · 2m ago
            </div>
            <div className="absolute bottom-[4%] right-0 rounded-full border border-accent/30 bg-ink/90 px-[0.65em] py-[0.25em] font-mono text-[0.46em] text-cream/70">
              Threshold −30%
            </div>
          </div>
        </div>

        {/* rule card */}
        <div className="flex min-h-0 flex-col rounded-[0.6em] border border-cream/10 bg-[#121212] p-[0.85em]">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.5em] uppercase tracking-[0.16em] text-cream/40">
              Rule
            </p>
            <span className="flex items-center gap-[0.32em] font-mono text-[0.48em] text-accent">
              <span className="size-[0.45em] rounded-full bg-accent" />
              ACTIVE
            </span>
          </div>
          <p className="mt-[0.45em] font-display text-[0.98em] font-semibold leading-tight">
            Traffic drop alert
          </p>
          <div className="mt-[0.65em] space-y-[0.4em]">
            {[
              ["Source", "GA4 · Acme"],
              ["Metric", "Sessions · 1h"],
              ["Condition", "Drop > 30%"],
            ].map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between gap-[0.5em] border-b border-cream/[0.07] pb-[0.35em] text-[0.58em]"
              >
                <span className="font-mono text-[0.84em] uppercase tracking-[0.12em] text-cream/35">
                  {key}
                </span>
                <span className="text-cream/85">{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap items-center gap-[0.4em] pt-[0.65em]">
            <span className="rounded-[0.35em] bg-cream/10 px-[0.55em] py-[0.25em] font-mono text-[0.5em] text-cream/75">
              Email · Resend
            </span>
            <span className="rounded-[0.35em] bg-accent px-[0.55em] py-[0.25em] font-mono text-[0.5em] font-semibold text-ink">
              Discord
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* SEOPulse                                                         */
/* ---------------------------------------------------------------- */

function SeoPulsePreview() {
  const issues: [string, string, string][] = [
    ["3 broken links found", "/blog/old-offer, /rooms/pdf", "High"],
    ["12 pages missing meta", "Titles & descriptions", "Medium"],
    ["2 slow pages over 3s", "/rooms/deluxe, /gallery", "Low"],
  ];

  return (
    <div className="relative flex h-full flex-col gap-[0.75em] bg-[#0d0d0d] p-[1.1em]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_85%_at_85%_0%,rgba(139,123,255,0.22),transparent_65%)]"
      />

      <div className="relative flex items-center justify-between gap-[0.6em]">
        <div className="flex items-center gap-[0.45em]">
          <span className="grid size-[1.5em] place-items-center rounded-[0.4em] border border-cream/15 bg-cream/5">
            <svg viewBox="0 0 24 24" className="size-[0.95em]" aria-hidden="true">
              <path
                d="M2 13h4l2-7 4 12 3-8 2 3h5"
                fill="none"
                stroke="#ff4500"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="bg-gradient-to-r from-[#8b7bff] to-cream bg-clip-text font-display text-[1.05em] font-bold text-transparent">
            SEOPulse
          </span>
        </div>
        <div className="flex gap-[0.9em] font-mono text-[0.54em] text-cream/40">
          <span className="text-cream">Overview</span>
          <span>Audits</span>
          <span className="hidden sm:inline">Reports</span>
        </div>
        <span className="rounded-full border border-cream/15 bg-cream/5 px-[0.7em] py-[0.3em] font-mono text-[0.5em] text-cream/55">
          Acme Group
        </span>
      </div>

      <div className="relative grid min-h-0 flex-1 grid-cols-[0.85fr_1.15fr] gap-[0.7em]">
        {/* health score */}
        <div className="flex flex-col items-center justify-center rounded-[0.6em] border border-cream/10 bg-[#121212]/90 p-[0.9em]">
          <p className="self-start font-mono text-[0.5em] uppercase tracking-[0.16em] text-cream/40">
            Site health
          </p>
          <div className="relative mt-[0.5em] size-[5.6em]">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r="48"
                fill="none"
                stroke="rgba(237,232,220,0.1)"
                strokeWidth="9"
              />
              <circle
                cx="60"
                cy="60"
                r="48"
                fill="none"
                stroke="#ff4500"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray="278 302"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-[1.75em] font-semibold leading-none">
                92
              </span>
              <span className="mt-[0.15em] font-mono text-[0.45em] uppercase tracking-[0.16em] text-cream/45">
                / 100
              </span>
            </div>
          </div>
          <p className="mt-[0.5em] flex items-center gap-[0.35em] font-mono text-[0.5em] text-accent">
            <span className="size-[0.42em] rounded-full bg-accent" />
            Good · +6 this week
          </p>
        </div>

        {/* priority queue */}
        <div className="flex min-h-0 flex-col rounded-[0.6em] border border-cream/10 bg-[#121212]/90 p-[0.9em]">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.5em] uppercase tracking-[0.16em] text-cream/40">
              Priority queue
            </p>
            <span className="font-mono text-[0.5em] text-cream/40">12 sites monitored</span>
          </div>
          <div className="mt-[0.6em] space-y-[0.45em]">
            {issues.map(([title, detail, severity]) => (
              <div
                key={title}
                className="flex items-center justify-between gap-[0.6em] rounded-[0.45em] border border-cream/[0.08] bg-cream/[0.03] px-[0.7em] py-[0.5em]"
              >
                <div className="min-w-0">
                  <p className="truncate text-[0.64em] font-medium text-cream/90">
                    {title}
                  </p>
                  <p className="truncate font-mono text-[0.48em] text-cream/35">
                    {detail}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-[0.6em] py-[0.22em] font-mono text-[0.46em] uppercase tracking-[0.08em]",
                    severity === "High" && "bg-accent text-ink",
                    severity === "Medium" && "bg-accent/15 text-accent",
                    severity === "Low" && "bg-cream/10 text-cream/55"
                  )}
                >
                  {severity}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between gap-[0.5em] rounded-[0.45em] border border-cream/10 px-[0.7em] py-[0.5em]">
            <span className="font-mono text-[0.5em] text-cream/55">
              Weekly client report
            </span>
            <span className="rounded-full bg-cream px-[0.7em] py-[0.22em] font-mono text-[0.46em] font-semibold text-ink">
              Ready · send
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* ByteSpace                                                        */
/* ---------------------------------------------------------------- */

function BytespacePreview() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#2141d8] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "2.6em 2.6em",
        }}
      />

      <div className="relative z-10 flex items-center justify-between px-[1.5em] py-[0.95em]">
        <div className="flex items-center gap-[0.45em]">
          <span className="grid size-[1.45em] place-items-center rounded-[0.35em] bg-[#d7ff3f] font-display text-[0.85em] font-bold text-[#1a34b0]">
            b
          </span>
          <span className="font-display text-[0.95em] font-bold tracking-tight">
            ByteSpace
          </span>
        </div>
        <div className="hidden gap-[1.3em] text-[0.62em] text-white/85 sm:flex">
          <span>Home</span>
          <span>Courses</span>
          <span>Creators</span>
        </div>
        <div className="flex items-center gap-[0.75em] text-[0.62em]">
          <span className="hidden text-white/80 sm:inline">Sign In</span>
          <span className="rounded-full bg-[#d7ff3f] px-[0.95em] py-[0.38em] font-semibold text-[#1a34b0]">
            Join Us
          </span>
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center px-[2em] pt-[1.1em] text-center">
        <h3 className="max-w-[86%] font-display text-[1.95em] font-bold leading-[1.02] tracking-[-0.035em]">
          Get Access to Hundreds
          <br />
          Courses Available
        </h3>
        <p className="mt-[0.65em] max-w-[58%] text-[0.62em] leading-relaxed text-white/75">
          Unlock your creativity, gain valuable knowledge, and grow your business
          with our wide range of courses.
        </p>
        <div className="mt-[1em] flex w-[72%] items-center gap-[0.6em] rounded-full bg-white p-[0.32em] pl-[1em] text-left text-[0.6em] text-[#6b7280] shadow-[0_12px_30px_rgba(0,0,0,0.25)]">
          <svg viewBox="0 0 24 24" className="size-[1em] shrink-0" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="flex-1 truncate">Course, topic, creator</span>
          <span className="rounded-full bg-[#d7ff3f] px-[1.3em] py-[0.55em] font-semibold text-[#1a34b0]">
            Search
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute -bottom-[5.6em] left-1/2 z-0 size-[12.5em] -translate-x-1/2 rounded-full bg-[#d7ff3f]"
      />
      <div className="relative z-10 mx-auto mb-[0.75em] flex -translate-y-[0.1em] items-center gap-[0.5em]">
        <span className="rounded-full bg-white/95 px-[0.8em] py-[0.32em] font-mono text-[0.5em] font-medium text-[#1a34b0]">
          2K+ Happy Students
        </span>
        <span className="hidden rounded-full bg-white/15 px-[0.8em] py-[0.32em] font-mono text-[0.5em] text-white/85 sm:inline">
          200 Courses
        </span>
      </div>
    </div>
  );
}
