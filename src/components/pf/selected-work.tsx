"use client";

import Link from "next/link";
import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionMeta } from "@/components/pf/section-meta";
import { featuredWork } from "@/lib/content";

function WorkItem({
  item,
  first,
}: {
  item: (typeof featuredWork)[number];
  first?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(
    scrollYProgress,
    [0, 0.28, 0.45, 0.61, 0.78, 0.95, 1],
    [0.75, 0.807, 0.88, 0.963, 0.995, 1, 1],
  );

  return (
    <section
      ref={ref}
      id={first ? "work" : undefined}
      className="pf-work"
      aria-label={`${item.title} — ${item.meta}`}
    >
      <div className="pf-work-poster" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt="" loading="lazy" />
      </div>
      <div className="pf-work-shade" aria-hidden="true" />

      <Link
        href={`/work/${item.slug}`}
        className="pf-work-link"
        aria-label={`View ${item.title} case study`}
      >
        <SectionMeta label={`(${item.index}) — Selected work`} right={item.year} />

        <div className="pf-work-video-text">
          <motion.div className="pf-work-frame" style={{ scale }}>
            <video
              src={item.video}
              poster={item.image}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            <span className="pf-bracket tl" aria-hidden="true" />
            <span className="pf-bracket tr" aria-hidden="true" />
            <span className="pf-bracket bl" aria-hidden="true" />
            <span className="pf-bracket br" aria-hidden="true" />
          </motion.div>

          <div className="pf-work-type" aria-hidden="true">
            <ul className="pf-work-type-track">
              {[0, 1, 2, 3].map((i) => (
                <Fragment key={i}>
                  <li className={i % 2 === 1 ? "dim" : undefined}>
                    <h2>{item.title}</h2>
                  </li>
                  <li className="pf-work-type-plus">+</li>
                </Fragment>
              ))}
            </ul>
          </div>
        </div>

        <div className="pf-work-meta-row">
          <span>{item.captionLeft}</span>
          <span>{item.captionCenter}</span>
          <span>{item.year}</span>
        </div>
      </Link>
    </section>
  );
}

export function SelectedWork() {
  return (
    <div className="pf-work-wrap">
      {featuredWork.map((item, i) => (
        <WorkItem key={item.slug} item={item} first={i === 0} />
      ))}
    </div>
  );
}
