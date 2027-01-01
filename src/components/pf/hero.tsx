import Link from "next/link";
import { Play } from "lucide-react";
import { heroCard, heroServices } from "@/lib/content";

const ruler = ["00:00", "00:30", "01:00", "01:30", "02:00"];

export function Hero() {
  return (
    <section className="pf-hero" id="top" aria-label="Introduction">
      <div
        className="pf-hero-bg"
        style={{ backgroundImage: "url(/ref/hero.png)" }}
        aria-hidden="true"
      />

      <div className="pf-hero-ruler" aria-hidden="true">
        {ruler.map((t, i) => (
          <span key={t} style={{ left: `${1.2 + i * 24.412}%` }}>
            {t}
          </span>
        ))}
      </div>

      <div className="pf-hero-grid" aria-hidden="true">
        {[0, 25, 50, 75, 100].map((p) => (
          <span key={p} className="pf-hero-vline" style={{ left: `${p}%` }} />
        ))}
        <span className="pf-hero-plus" style={{ left: "0%", top: "200px" }}>
          +
        </span>
        <span className="pf-hero-plus" style={{ left: "50%", top: "90px" }}>
          +
        </span>
        <span className="pf-hero-plus" style={{ left: "100%", top: "235px" }}>
          +
        </span>
        <span className="pf-hero-plus" style={{ left: "75%", top: "95px" }}>
          +
        </span>
        <span className="pf-hero-plus" style={{ left: "0%", top: "530px" }}>
          +
        </span>
        <span className="pf-hero-plus" style={{ left: "50%", top: "557px" }}>
          +
        </span>
      </div>

      <p className="pf-rec">
        <span className="pf-rec-dot" aria-hidden="true" />
        REC 00:14:29:12
      </p>

      <div className="pf-hero-left">
        <p className="pf-kicker">(01) — Services</p>
        <ul className="pf-hero-list">
          {heroServices.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="pf-kicker">(Est. 2026 — Portfolio v1.0)</p>
      </div>

      <div className="pf-hero-right">
        <Link href="/#about" className="pf-hero-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroCard.avatar} alt="Sezan Ahmed" />
          <span className="pf-hero-card-text">
            <span className="pf-hero-card-hello">{heroCard.hello}</span>
            <span className="pf-hero-card-role">{heroCard.role}</span>
          </span>
          <span className="pf-hero-card-play" aria-hidden="true">
            <Play size={8} fill="currentColor" strokeWidth={0} />
          </span>
        </Link>
        <p className="pf-hero-para">
          Web engineering for <strong>creatives and brands</strong> — WordPress
          on the back, <strong>React and Next.js</strong> on the front, built
          fast and <strong>search-ready</strong>.
        </p>
      </div>

      <h1 className="pf-hero-word">
        <span>Sezan Ahmed</span>
      </h1>
    </section>
  );
}
