import { FeatureGrid, type Feature } from "@/components/home/feature-grid";
import { BriefcaseIcon, CarIcon, PlaneTakeoffIcon, RouteIcon, ShieldCheckIcon, UserIcon } from "@/components/icons";
import { SectionIntro } from "@/components/ui";

const services: Feature[] = [
  {
    title: "Local Taxi",
    body: "Reliable local taxi services for your everyday journeys across town. Fast, affordable, and always on time.",
    icon: CarIcon,
  },
  {
    title: "Long Distance Travel",
    body: "Comfortable long-distance travel between cities and regions, with the fare agreed before you set off.",
    icon: RouteIcon,
  },
  {
    title: "Private Hire",
    body: "Premium private hire vehicles for special occasions, corporate events, and executive-level travel experiences.",
    icon: UserIcon,
  },
  {
    title: "Airport Transfers",
    body: "Punctual airport pickup and drop-off, tracked to your flight times. Meet and greet available.",
    icon: PlaneTakeoffIcon,
  },
  {
    title: "Business Travel",
    body: "Professional transport solutions for corporate clients. Invoicing, account management, and priority booking.",
    icon: BriefcaseIcon,
  },
  {
    title: "Safe & Verified",
    body: "Every driver is background-checked, licensed, and rated by real passengers. Travel with complete confidence.",
    icon: ShieldCheckIcon,
  },
];

export function Services() {
  return (
    <section aria-labelledby="services-title" className="bg-white py-16 text-ink sm:py-24 lg:py-28">
      <div className="container-site">
        <SectionIntro
          id="services-title"
          tone="light"
          pillTone="light"
          pill="Our Services"
          title="Transportation for Every Need"
          lead="From everyday commutes to long-haul journeys and executive travel — Travelo connects you with the right driver at a price you agree."
        />
        <div className="mt-10 sm:mt-16">
          <FeatureGrid features={services} cardClassName="bg-mist" />
        </div>
      </div>
    </section>
  );
}
