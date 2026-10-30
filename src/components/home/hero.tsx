import phoneHero from "@/assets/phone-hero.png";
import { ComingSoonBadge } from "@/components/home/bidding-launch";
import { Accent, ArrowLabel, Button, enterStep, PhoneMockup } from "@/components/ui";
import { nav } from "@/lib/site";

const stats = [
  { value: "3", label: "Launch countries" },
  { value: "Your fare", label: "Propose your own price" },
  { value: "iOS & Android", label: "Apps coming soon" },
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-night-800 bg-[radial-gradient(853px_871px_at_80%_50%,rgb(107_15_26/0.19)_0%,transparent_65%)]"
    >
      <span
        aria-hidden="true"
        className="absolute top-[79px] left-[39px] hidden size-2.5 rounded-full bg-maroon/70 lg:block"
      />
      <div className="container-site pt-28 pb-20 lg:pt-[112px]">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,672px)_268px] lg:justify-between lg:gap-10">
          <div>
            <div className="enter">
              <ComingSoonBadge>Bidding system coming soon · UK · Malta · Pakistan</ComingSoonBadge>
            </div>
            <h1
              id="hero-title"
              style={enterStep(1)}
              className="enter mt-8 text-[52px] leading-[1.04] font-extrabold tracking-[-0.025em] sm:text-[68px] lg:text-[82px]"
            >
              Travel with
              <br />
              <Accent>Travelo</Accent>
            </h1>
            <p
              style={enterStep(2)}
              className="enter mt-6 max-w-[520px] text-[17px] leading-relaxed text-white/55 sm:text-[19px]"
            >
              A smarter way to travel. Propose your own fare, let drivers accept or counter, and agree the price before
              you set off.
            </p>
            <div style={enterStep(3)} className="enter mt-10 flex flex-wrap gap-4">
              <Button href="#coming-soon">How Bidding Works</Button>
              <Button href={nav.driver.href} variant="ghost" className="gap-2">
                <ArrowLabel>Become a Driver</ArrowLabel>
              </Button>
            </div>
            <dl
              style={enterStep(4)}
              className="enter mt-14 flex flex-wrap gap-x-10 gap-y-6 border-t border-white/7 pt-10"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="pt-0.5 text-xs leading-4 font-semibold tracking-[0.025em] text-white/30">
                    {stat.label}
                  </dt>
                  <dd className="text-2xl leading-8 font-extrabold">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <PhoneMockup
            src={phoneHero}
            alt="Travelo app home screen showing pickup and destination search with Book Now and Pre-Booking options"
            preload
            className="enter-phone lg:-mt-[14px]"
          />
        </div>
      </div>
    </section>
  );
}
