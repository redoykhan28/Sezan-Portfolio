import { SectionMeta } from "@/components/pf/section-meta";
import { aboutCredits } from "@/lib/content";

export function About() {
  const credits = [...aboutCredits, ...aboutCredits];
  return (
    <section className="pf-about" id="about" aria-label="About Sezan Ahmed">
      <SectionMeta label="(05) — About" right="00:05:00:00" />
      <div className="pf-about-stage">
        <div className="pf-about-credits">
          <h2 className="pf-bighead">
            <span className="line">Every layer handled</span>
            <span className="line dim">by the same person</span>
          </h2>

          <div className="pf-credits" aria-label="Roles Sezan handles">
            <div className="pf-credits-track">
              {credits.map((credit, i) => (
                <div key={`${credit.role}-${i}`} className="pf-credit">
                  <p className="pf-credit-role">{credit.role}</p>
                  <p className="pf-credit-name">{credit.name}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pf-about-bottom">
            <p>Same name on every credit. That&apos;s just how I work.</p>
            <p>
              Three-plus years building WordPress, React and search-ready
              websites.
            </p>
          </div>
        </div>

        <div className="pf-about-photo">
          <span className="pf-about-sign" aria-hidden="true">
            Sezan
          </span>
          <div className="pf-about-photo-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/sezan-portrait.webp"
              alt="Portrait of Sezan Ahmed"
              loading="lazy"
            />
          </div>
          <div className="pf-about-caption">
            <span>
              <span className="pf-dot" aria-hidden="true" />
              sezan.ahmed.master.mov
            </span>
            <span>4K · 24 FPS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
