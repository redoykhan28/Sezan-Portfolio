"use client";

import { useRef, useState } from "react";
import { Lock } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { SectionMeta } from "@/components/pf/section-meta";
import { showcaseSites } from "@/lib/content";

// Scroll stops for the pinned 1800px showcase stage at a 900px viewport.
// Each site holds for ~300px then eases to the next one over ~300px.
const TRACK_STOPS = [
  0, 0.3067, 0.3622, 0.4178, 0.4733, 0.64, 0.6956, 0.7511, 0.8067, 1,
];
const TRACK_Y = [
  0, 0, -437, -612, -634, -634, -1104, -1250, -1268, -1268,
];

// Portion of the section scroll where each site is pinned in the phone.
const DWELLS: [number, number][] = [
  [0, 0.3067],
  [0.4733, 0.64],
  [0.8067, 1],
];

// Phone screen inner size in CSS pixels.
const SCREEN_W = 306;
const SCREEN_H = 634;

type Site = (typeof showcaseSites)[number];

function SiteSlide({
  site,
  progress,
  dwell,
  index,
  active,
}: {
  site: Site;
  progress: MotionValue<number>;
  dwell: [number, number];
  index: number;
  active: number;
}) {
  // Scroll the tall page screenshot inside the phone during its pinned dwell.
  const distance = Math.max(
    0,
    (SCREEN_W * site.height) / site.width - SCREEN_H,
  );
  const [start, end] = dwell;
  const span = end - start;
  // Ease-in-out curve so the page starts and settles gently.
  const ease = [0, 0.08, 0.32, 0.68, 0.92, 1];
  const stops =
    start === 0
      ? [0, span * 0.2, span * 0.4, span * 0.6, span * 0.8, end]
      : [
          0,
          start,
          start + span * 0.2,
          start + span * 0.4,
          start + span * 0.6,
          start + span * 0.8,
          end,
        ];
  const values =
    start === 0
      ? ease.map((e) => -e * distance)
      : [0, 0, ...ease.slice(1).map((e) => -e * distance)];
  const y = useTransform(progress, stops, values);

  return (
    <div className="pf-phone-slide" aria-hidden={index !== active}>
      <motion.img
        src={site.image}
        alt={`${site.name} — ${site.caption}`}
        width={site.width}
        height={site.height}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{ y }}
      />
    </div>
  );
}

export function Reels() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const trackY = useTransform(scrollYProgress, TRACK_STOPS, TRACK_Y);

  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = v < 0.3067 ? 0 : v < 0.64 ? 1 : 2;
    setActive((prev) => (prev === next ? prev : next));
  });

  const site = showcaseSites[active];

  return (
    <section
      ref={sectionRef}
      className="pf-reels"
      id="reels"
      aria-label="Website showcase"
    >
      <div className="pf-reels-stage">
        <SectionMeta
          label="(03) — Short-form reels"
          right="00:03:00:00"
          className="pf-reels-meta"
        />

        <motion.div
          className="pf-phone-center"
          initial={{ scale: 0.75 }}
          whileInView={{ scale: 1 }}
          viewport={{ amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="pf-phone">
            <span className="pf-phone-island" aria-hidden="true" />
            <span className="pf-phone-btn l1" aria-hidden="true" />
            <span className="pf-phone-btn l2" aria-hidden="true" />
            <span className="pf-phone-btn r1" aria-hidden="true" />

            <div className="pf-phone-screen">
              <motion.div className="pf-phone-track" style={{ y: trackY }}>
                {showcaseSites.map((s, i) => (
                  <SiteSlide
                    key={s.image}
                    site={s}
                    progress={scrollYProgress}
                    dwell={DWELLS[i]}
                    index={i}
                    active={active}
                  />
                ))}
              </motion.div>

              <div className="pf-browser-bar">
                <Lock size={9} strokeWidth={2.2} aria-hidden="true" />
                <span>{site.domain}</span>
              </div>

              <div className="pf-phone-caption">
                <strong>{site.name}</strong>
                <p>{site.caption}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <span className="pf-reel-word left" aria-hidden="true">
          Short
        </span>
        <span className="pf-reel-word right" aria-hidden="true">
          Form
        </span>

        <div className="pf-reel-foot">
          <span>Editor · Developer</span>
          <span>Runtime — 0:15</span>
          <span>Ratio — 9:16</span>
        </div>
      </div>
    </section>
  );
}
