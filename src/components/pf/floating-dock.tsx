"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";

const menuLinks = [
  { num: "01", label: "Work", href: "/#work" },
  { num: "02", label: "Reels", href: "/#reels" },
  { num: "03", label: "Services", href: "/#services" },
  { num: "04", label: "About", href: "/#about" },
  { num: "05", label: "Rates", href: "/#rates" },
  { num: "06", label: "Recognition", href: "/#reviews" },
  { num: "07", label: "Booking", href: "/#book" },
];

export function FloatingDock() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="pf-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="pf-menu-overlay-inner">
              <nav className="pf-menu-links" aria-label="Menu">
                {menuLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                    <sup>{item.num}</sup>
                  </Link>
                ))}
              </nav>
              <div className="pf-menu-side">
                <div>
                  <p className="pf-menu-side-label">Write</p>
                  <a href={`mailto:${site.email}`} style={{ marginTop: 8, display: "inline-block" }}>
                    {site.email}
                  </a>
                </div>
                <div>
                  <p className="pf-menu-side-label">Elsewhere</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 10 }}>
                    {site.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className={`pf-dock${visible || open ? " show" : ""}`}>
        <button
          type="button"
          className={`pf-dock-menu${open ? " open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="pf-dock-lines" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
        <Link
          href="/#book"
          className="pf-pill"
          onClick={() => setOpen(false)}
        >
          <span className="pf-pill-dot" aria-hidden="true" />
          Book a call
        </Link>
      </div>
    </>
  );
}
