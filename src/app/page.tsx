import { About } from "@/components/pf/about";
import { Booking } from "@/components/pf/booking";
import { ClientsSection } from "@/components/pf/clients";
import { Hero } from "@/components/pf/hero";
import { Rates } from "@/components/pf/rates";
import { Reels } from "@/components/pf/reels";
import { Reviews } from "@/components/pf/reviews";
import { SelectedWork } from "@/components/pf/selected-work";
import { Services } from "@/components/pf/services";

export default function HomePage() {
  return (
    <div className="pf-page">
      <Hero />
      <ClientsSection />
      <SelectedWork />
      <Reels />
      <Services />
      <About />
      <Rates />
      <Reviews />
      <Booking />
    </div>
  );
}
