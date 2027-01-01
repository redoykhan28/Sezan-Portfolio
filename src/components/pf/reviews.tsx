"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionMeta } from "@/components/pf/section-meta";
import { reviews } from "@/lib/content";

function splitQuote(quote: string, highlight: string) {
  if (!quote.startsWith(highlight)) return { lead: quote, rest: "" };
  return { lead: highlight, rest: quote.slice(highlight.length) };
}

export function Reviews() {
  const [index, setIndex] = useState(0);
  const review = reviews[index];
  const { lead, rest } = splitQuote(review.quote, review.highlight);

  const go = (dir: 1 | -1) =>
    setIndex((prev) => (prev + dir + reviews.length) % reviews.length);

  return (
    <section className="pf-reviews" id="reviews" aria-label="Recognition">
      <SectionMeta label="(07) — Recognition" right="00:07:00:00" />
      <div className="pf-review-holder">
        <div className="pf-review-grid">
          <div className="pf-review-left">
            <div className="pf-review-copy">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <blockquote className="pf-review-quote">
                    <strong>{lead}</strong>
                    {rest}
                  </blockquote>
                  <div className="pf-review-meta">
                    <p className="pf-review-source">{review.source}</p>
                    <p className="pf-review-role">{review.role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pf-review-controls">
              <span className="pf-review-index">
                0{index + 1} / 0{reviews.length}
              </span>
              <div className="pf-review-arrows">
                <button
                  type="button"
                  className="pf-arrow-btn"
                  onClick={() => go(-1)}
                  aria-label="Previous recognition"
                >
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="pf-arrow-btn"
                  onClick={() => go(1)}
                  aria-label="Next recognition"
                >
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="pf-review-media">
            <div className="pf-review-img">
              <AnimatePresence mode="wait">
                <motion.img
                  key={review.image}
                  src={review.image}
                  alt={`${review.source} — ${review.role}`}
                  loading="lazy"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </AnimatePresence>
              <span className="pf-bracket tl" aria-hidden="true" />
              <span className="pf-bracket tr" aria-hidden="true" />
              <span className="pf-bracket bl" aria-hidden="true" />
              <span className="pf-bracket br" aria-hidden="true" />
            </div>
            <div className="pf-review-file">
              <span>
                <span className="pf-dot" aria-hidden="true" />
                {review.file} · {review.timecode}
              </span>
              <span>4K · 24 FPS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
