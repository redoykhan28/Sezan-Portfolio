import Link from "next/link";
import { navItems } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="pf-header">
      <Link href="/" className="pf-logo">
        Sezan Ahmed<sup>™</sup>
      </Link>
      <nav className="pf-nav" aria-label="Primary">
        {navItems.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
            <sup>{item.num}</sup>
          </Link>
        ))}
      </nav>
      <Link href="/#book" className="pf-pill">
        <span className="pf-pill-dot" aria-hidden="true" />
        Book a call
      </Link>
    </header>
  );
}
