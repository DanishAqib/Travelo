import phoneDriverOffers from "@/assets/phone-driver-offers.png";
import { BiddingTabs } from "@/components/home/bidding-tabs";
import { CheckIcon, XIcon } from "@/components/icons";
import { Accent, cx, PhoneMockup, SectionIntro, stagger } from "@/components/ui";

const comparison = [
  {
    title: "Usual taxi apps",
    good: false,
    items: ["The app sets the price", "Prices can jump at busy times", "Take it or leave it"],
  },
  {
    title: "Travelo",
    good: true,
    items: ["You propose the fare", "Drivers accept or send a counter-offer", "You choose the driver and the price"],
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="relative overflow-hidden bg-night-900 bg-[radial-gradient(1200px_700px_at_50%_0%,rgb(107_15_26/0.16)_0%,transparent_60%)] py-16 sm:py-24 lg:py-28"
    >
      <div className="container-site">
        <SectionIntro
          id="how-it-works-title"
          pill="Coming Soon"
          title={
            <>
              How <Accent>fare bidding</Accent> works
            </>
          }
          lead="Most taxi apps set the price for you. With Travelo, passengers and drivers agree it together, before the journey starts."
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {comparison.map((column, index) => (
            <li
              key={column.title}
              style={stagger(index)}
              className={cx(
                "reveal rounded-3xl border p-6 sm:p-8",
                column.good
                  ? "surface-maroon border-brand/35 shadow-[0_8px_40px_rgb(107_15_26/0.2)]"
                  : "border-white/8 bg-night-700",
              )}
            >
              <h3 className={cx("text-lg leading-7 font-extrabold", column.good ? "text-white" : "text-white/75")}>
                {column.title}
              </h3>
              <ul className="mt-4 grid gap-3">
                {column.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-6">
                    <span
                      aria-hidden="true"
                      className={cx(
                        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                        column.good ? "bg-go text-white" : "bg-white/10 text-white/60",
                      )}
                    >
                      {column.good ? <CheckIcon className="size-3" /> : <XIcon className="size-3" />}
                    </span>
                    <span className={column.good ? "text-white/90" : "text-white/65"}>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_268px] lg:gap-16">
          <div className="reveal">
            <BiddingTabs />
          </div>
          <PhoneMockup
            src={phoneDriverOffers}
            alt="Travelo app screen listing offers from several drivers for one journey"
            className="hidden lg:block"
          />
        </div>
      </div>
    </section>
  );
}
