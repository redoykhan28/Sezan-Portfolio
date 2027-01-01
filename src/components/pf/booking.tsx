import { SectionMeta } from "@/components/pf/section-meta";
import { ClientMarquee, StatsRow } from "@/components/pf/clients";
import { BookingForm } from "@/components/pf/booking-form";
import { bookingStats } from "@/lib/content";

export function Booking() {
  return (
    <section className="pf-book" id="book" aria-label="Book a project">
      <SectionMeta label="(08) — Booking" right="End of reel — 00:08:00:00" />
      <div className="pf-book-main">
        <div className="pf-book-col">
          <h2 className="pf-bighead">
            <span className="line">Let&apos;s make something</span>
            <span className="line dim">people actually finish</span>
          </h2>
          <p className="pf-book-avail">
            <span>Slots for Q1:</span>
            <span className="pf-avail-dots" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i className="off" />
            </span>
            <span className="pf-book-avail-strong">2 left</span>
          </p>

          <BookingForm />
        </div>
      </div>
      <ClientMarquee />
      <StatsRow stats={bookingStats} />
    </section>
  );
}
