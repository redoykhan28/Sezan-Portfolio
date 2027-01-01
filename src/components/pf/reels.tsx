"use client";

import { useRef, useState } from "react";
import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreVertical,
  Plus,
  Send,
  SlidersHorizontal,
} from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { SectionMeta } from "@/components/pf/section-meta";
import { reels } from "@/lib/content";

// Scroll stops for the pinned 1800px reel stage at a 900px viewport.
// Each reel holds for ~300px then eases to the next one over ~300px.
const TRACK_STOPS = [
  0, 0.3067, 0.3622, 0.4178, 0.4733, 0.64, 0.6956, 0.7511, 0.8067, 1,
];
const TRACK_Y = [
  0, 0, -437, -612, -634, -634, -1104, -1250, -1268, -1268,
];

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

  const reel = reels[active];

  return (
    <section
      ref={sectionRef}
      className="pf-reels"
      id="reels"
      aria-label="Short-form reels"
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
                {reels.map((r, i) => (
                  <div key={r.video} className="pf-phone-slide">
                    <video
                      src={r.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-hidden={i !== active}
                    />
                  </div>
                ))}
              </motion.div>

              <div className="pf-phone-top">
                <Plus size={18} aria-hidden="true" />
                <span className="pf-phone-tabs">
                  <b>Reels</b>
                  <span>Friends</span>
                </span>
                <SlidersHorizontal size={17} aria-hidden="true" />
              </div>

              <div className="pf-phone-rail">
                <span className="pf-phone-rail-item">
                  <Heart aria-hidden="true" />
                  {reel.likes}
                </span>
                <span className="pf-phone-rail-item">
                  <MessageCircle aria-hidden="true" />
                  {reel.comments}
                </span>
                <span className="pf-phone-rail-item">
                  <Send aria-hidden="true" />
                  {reel.shares}
                </span>
                <span className="pf-phone-rail-item">
                  <Bookmark aria-hidden="true" />
                </span>
                <span className="pf-phone-rail-item">
                  <MoreVertical aria-hidden="true" />
                </span>
              </div>

              <div className="pf-phone-caption">
                <strong>{reel.handle}</strong>
                <p>{reel.caption}</p>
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
