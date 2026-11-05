import { FeatureGrid, type Feature } from "@/components/home/feature-grid";
import { PoundSignIcon } from "@/components/brand-icons";
import { ClockIcon, CommandIcon, ShieldCheckIcon, TabletIcon, UsersIcon } from "@/components/icons";
import { SectionIntro } from "@/components/ui";

const reasons: Feature[] = [
  {
    title: "Passenger Choice",
    body: "You choose your driver based on price, rating, and vehicle type. Real power placed firmly in your hands.",
    icon: UsersIcon,
  },
  {
    title: "Competitive Prices",
    body: "Driver competition means you always receive the best available price. No algorithms inflating your fare.",
    icon: PoundSignIcon,
  },
  {
    title: "Bidding System",
    body: "Our revolutionary bidding technology fundamentally separates Travelo from every other platform on the market.",
    icon: CommandIcon,
  },
  {
    title: "Reliable Service",
    body: "Every driver is verified and rated. Travel with the confidence that comes from real accountability and transparency.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Fast Booking",
    body: "From search to confirmed booking in under 60 seconds. No waiting, no uncertainty, no hidden delays.",
    icon: ClockIcon,
  },
  {
    title: "Modern Technology",
    body: "Built with the latest mobile and cloud infrastructure for a seamless, intuitive experience on any device.",
    icon: TabletIcon,
  },
];

export function WhyTravelo() {
  return (
    <section id="why-travelo" aria-labelledby="why-title" className="bg-mist py-16 text-ink sm:py-24 lg:py-28">
      <div className="container-site">
        <SectionIntro
          id="why-title"
          tone="light"
          pillTone="light"
          pill="Why Choose Travelo"
          title={
            <>
              Built Different.
              <br />
              Built Better.
            </>
          }
          lead="Travelo is not just another taxi app. It is a completely new model of mobility — built entirely around passenger power and choice."
          leadClassName="max-w-[576px]"
        />
        <div className="mt-10 sm:mt-16">
          <FeatureGrid features={reasons} cardClassName="bg-white" bodyClassName="sm:mt-2.5" />
        </div>
      </div>
    </section>
  );
}
