import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionMeta } from "@/components/pf/section-meta";
import { rates } from "@/lib/content";

export function Rates() {
  return (
    <section className="pf-rates" id="rates" aria-label="Rates">
      <SectionMeta label="(06) — Rates" right="00:06:00:00" />
      <div className="pf-rates-content">
        <h2 className="pf-bighead">
          <span className="line">Clear rates up front</span>
          <span className="line dim">no surprises later</span>
        </h2>

        <div className="pf-rate-card">
          <div className="pf-rate-ruler">
            <div className="pf-rate-ruler-labels">
              <span>Rate card — 2027</span>
              <span>Quoted per project · Ex VAT</span>
            </div>
            <div className="pf-rate-ruler-ticks" aria-hidden="true" />
          </div>
          {rates.map((rate) => (
            <div key={rate.num} className="pf-rate-row">
              <span className="pf-rate-num" aria-hidden="true">
                {rate.num}
              </span>
              <div className="pf-rate-body">
                <h3 className="pf-rate-title">{rate.title}</h3>
                <p className="pf-rate-desc">{rate.desc}</p>
                <p className="pf-rate-meta">{rate.meta}</p>
              </div>
              <div className="pf-rate-price">
                <p className="pf-rate-price-label">{rate.priceLabel}</p>
                <p className="pf-rate-price-val">{rate.price}</p>
              </div>
              <Link href="/#book" className="pf-rate-book">
                Book
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
