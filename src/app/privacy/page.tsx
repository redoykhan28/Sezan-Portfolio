import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-24 pt-36">
      <p className="text-[11px] uppercase tracking-[0.14em] text-cream/50">
        Legal — Privacy
      </p>
      <h1 className="mt-5 text-4xl font-medium tracking-[-0.05em] text-cream md:text-6xl">
        Privacy Policy
      </h1>
      <div className="mt-10 space-y-5 text-base leading-relaxed text-cream/60">
        <p>
          This portfolio is a personal site for {site.name}. It does not use
          analytics, advertising pixels or third-party tracking scripts.
        </p>
        <p>
          The contact form does not store data on a server — it opens a draft in
          your own email client addressed to{" "}
          <a className="text-cream underline underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          . Anything you send arrives by email and is used only to reply to your
          inquiry.
        </p>
        <p>
          Hosting providers may keep standard server logs (such as IP address,
          browser and requested page) for security and reliability.
        </p>
        <p>
          Questions about this policy? Email{" "}
          <a className="text-cream underline underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
