import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SocialIcon } from "@/components/social-icon";
import { site } from "@/lib/site";

const footerNav = [
  { label: "Work", href: "/#work" },
  { label: "Reels", href: "/#reels" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#book" },
];

const rulerTimes = ["00:00", "03:00", "06:00", "09:00", "12:00"];

export function SiteFooter() {
  return (
    <footer className="pf-footer">
      <div className="pf-footer-inner">
        <div className="pf-footer-top">
          <div className="pf-footer-col studio">
            <p className="pf-footer-label">(00) — Studio</p>
            <p className="pf-footer-desc">
              A <strong>web-grade</strong> engineering practice building fast,
              search-ready sites for brands and agencies.
            </p>
          </div>

          <div className="pf-footer-col">
            <p className="pf-footer-label">(01) — Navigation</p>
            <nav className="pf-footer-nav" aria-label="Footer">
              {footerNav.map((item) => (
                <Link key={item.label} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="pf-footer-col contact">
            <p className="pf-footer-label">(02) — Visit us</p>
            <div className="pf-footer-contact">
              <p className="pf-footer-city">Dhaka, Bangladesh</p>
              <p className="pf-footer-hours">
                Sun–Thu: 10:00 — 18:00
                <br />
                UTC+6 · Remote worldwide
              </p>
              <div className="pf-footer-socials">
                {site.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="pf-social-btn"
                  >
                    <SocialIcon name={social.icon} className="size-[14px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pf-footer-ruler" aria-hidden="true">
          {rulerTimes.map((t) => (
            <span key={t} className="pf-footer-tick">
              <i>+</i>
              {t}
            </span>
          ))}
        </div>

        <div className="pf-footer-bottom">
          <div className="pf-footer-word">
            <h2 className="pf-footer-word-sr">Sezan Ahmed</h2>
            <div className="pf-footer-word-media" aria-hidden="true">
              <video
                src="/ref/footer.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            </div>
          </div>

          <div className="pf-footer-meta">
            <div className="pf-footer-bar">
              <div className="pf-footer-bar-group">
                <Link href="/privacy">Privacy Policy</Link>
                <Link href="/terms">Terms of Service</Link>
              </div>
              <span>Built with Next.js</span>
              <span>© 2027 Sezan Ahmed™</span>
              <a href="#top" className="pf-footer-top-link">
                Back To Top
                <ArrowUp size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
