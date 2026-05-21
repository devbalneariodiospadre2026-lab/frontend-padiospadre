import { Navbar } from "@/components/navbar"
import { NavbarMenu } from "@/components/navbar-menu";
import { Hero } from "@/components/hero"
import { Attractions } from "@/components/attractions"
import { Attractions as AtracctionsCarrucel } from "@/components/attractions-carrucel";
import { Services } from "@/components/services"
import { Stats } from "@/components/stats"
import { Pricing } from "@/components/pricing"
import { RentalEquipment } from "@/components/rental-equipment"
import { Restaurante } from "@/components/restaurante"
import { CafeteriaAncla } from "@/components/cafeteria-ancla"
import { AbismoBar } from "@/components/abismo-bar"
import { Reglamento } from "@/components/reglamento"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { PricingCTA } from "@/components/pricing-cta";

export default function Page() {
  return (
    <main>
      <NavbarMenu />
      <Hero />
      <Services />
      <Stats />
      <PricingCTA/>
      <Restaurante />
      <CafeteriaAncla />
      <AbismoBar />
      <Reglamento />
      <Contact />
      <Footer />
    </main>
  )
}
