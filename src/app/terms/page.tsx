import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-24 pt-36">
      <p className="text-[11px] uppercase tracking-[0.14em] text-cream/50">
        Legal — Terms
      </p>
      <h1 className="mt-5 text-4xl font-medium tracking-[-0.05em] text-cream md:text-6xl">
        Terms of Service
      </h1>
      <div className="mt-10 space-y-5 text-base leading-relaxed text-cream/60">
        <p>
          The work shown on this site is a portfolio of projects built by Sezan
          Ahmed. Case studies, screenshots and code samples are provided for
          reference only.
        </p>
        <p>
          Project scope, pricing, timelines and ownership of deliverables are
          agreed in writing before work begins. Nothing on this site is a binding
          offer or a fixed quote.
        </p>
        <p>
          All brand names and trademarks belong to their respective owners.
          Content may not be reproduced without permission.
        </p>
      </div>
    </section>
  );
}
