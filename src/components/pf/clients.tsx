import { SectionMeta } from "@/components/pf/section-meta";
import { clients, heroStats } from "@/lib/content";

function MarqueeTrack() {
  const items = [...clients, ...clients, ...clients];
  return (
    <div className="pf-marquee-track" aria-hidden="true">
      {items.map((c, i) => (
        <div key={`${c.name}-${i}`} className="pf-client-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.logo} alt="" loading="lazy" />
        </div>
      ))}
    </div>
  );
}

export function ClientMarquee() {
  return (
    <div className="pf-marquee" aria-label="Platforms and teams I work with">
      <MarqueeTrack />
      <MarqueeTrack />
    </div>
  );
}

export function StatsRow({
  stats,
}: {
  stats: { num: string; label: string }[];
}) {
  return (
    <div className="pf-stats">
      <div className="pf-stats-row">
        <div className="pf-stats-ruler" aria-hidden="true" />
        <div className="pf-stats-grid">
          {stats.map((stat, i) => (
            <div className="pf-stat" key={stat.label}>
              <p className="pf-stat-idx">0{i + 1}</p>
              <p className="pf-stat-num">{stat.num}</p>
              <p className="pf-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ClientsSection() {
  return (
    <section className="pf-clients" aria-label="Clients and platforms">
      <SectionMeta label="(02) — Edited for" right="00:02:00:00" />
      <div className="pf-clients-inner">
        <div className="pf-clients-statement">
          <h2 className="pf-bighead">
            <span className="line">The people who call when it</span>
            <span className="line dim">has to feel like film, not content</span>
          </h2>
          <p className="pf-clients-label">Clients &amp; platforms — 2023–2027</p>
        </div>
      </div>
      <ClientMarquee />
      <StatsRow stats={heroStats} />
    </section>
  );
}
