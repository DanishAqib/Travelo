import { CarIcon, UserIcon } from "@/components/icons";
import { Accent, cx, Pill, SectionIntro, stagger } from "@/components/ui";

const countries = [
  { flag: "🇬🇧", name: "United Kingdom" },
  { flag: "🇲🇹", name: "Malta" },
  { flag: "🇵🇰", name: "Pakistan" },
];

const audiences = [
  {
    title: "For passengers",
    icon: UserIcon,
    steps: [
      { title: "Enter your journey", body: "Add your pickup point and destination." },
      { title: "Propose your fare", body: "Suggest the price you would like to pay for the trip." },
      { title: "Get driver responses", body: "Nearby drivers accept your fare or send a counter-offer." },
      { title: "Agree and travel", body: "Choose the offer that suits you. The price is agreed before you set off." },
    ],
  },
  {
    title: "For drivers",
    icon: CarIcon,
    steps: [
      { title: "See nearby requests", body: "View journeys near you with the fare each passenger has proposed." },
      { title: "Accept or counter", body: "Take the proposed fare, or offer the price that works for you." },
      { title: "Get confirmed", body: "When the passenger picks your offer, the job is yours at the agreed price." },
      { title: "Drive on your terms", body: "You decide which journeys to take and what to charge." },
    ],
  },
];

// Illustrative only; shows how a price is agreed.
const example = [
  { who: "Passenger proposes", price: "£12.00" },
  { who: "Driver counters", price: "£13.50" },
  { who: "Passenger accepts", price: "£13.50", agreed: true },
];

export function ComingSoonBadge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <Pill className={cx("gap-2.5 px-4 py-2 text-xs leading-4 font-bold tracking-normal normal-case", className)}>
      <span aria-hidden="true" className="relative flex size-1.5">
        <span className="absolute -inset-[3px] rounded-full bg-coral/10 motion-safe:animate-ping" />
        <span className="relative size-1.5 rounded-full bg-coral" />
      </span>
      {children}
    </Pill>
  );
}

export function BiddingLaunch() {
  return (
    <section
      id="coming-soon"
      aria-labelledby="coming-soon-title"
      className="relative overflow-hidden bg-night-900 bg-[radial-gradient(1100px_620px_at_50%_0%,rgb(107_15_26/0.16)_0%,transparent_60%)] py-24 lg:py-28"
    >
      <div className="container-site">
        <SectionIntro
          id="coming-soon-title"
          pill="Coming Soon"
          title={
            <>
              Propose your fare. <Accent>Agree the price.</Accent>
            </>
          }
          lead="Travelo's bidding system puts passengers and drivers in control of the fare. It launches in the UK, Malta and Pakistan at the same time."
        />

        <ul className="reveal mt-10 flex flex-wrap justify-center gap-3" aria-label="Launch countries">
          {countries.map((country) => (
            <li
              key={country.name}
              className="flex items-center gap-2.5 rounded-full border border-white/8 bg-night-700 py-2 pr-2 pl-4 text-sm leading-5 font-semibold text-white/75"
            >
              <span aria-hidden="true">{country.flag}</span>
              {country.name}
              <span className="rounded-full border border-maroon/30 bg-maroon/15 px-2.5 py-1 text-[10px] leading-[15px] font-extrabold tracking-[0.05em] text-pink uppercase">
                Coming soon
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {audiences.map((audience, index) => {
            const Icon = audience.icon;
            return (
              <article
                key={audience.title}
                style={stagger(index)}
                className={cx(
                  "reveal lift rounded-3xl border p-7 sm:p-8",
                  index === 0
                    ? "surface-maroon border-maroon/40 shadow-[inset_0_1px_0_rgb(107_15_26/0.19),0_8px_40px_rgb(107_15_26/0.133)]"
                    : "border-white/7 bg-night-700 shadow-[0_4px_20px_rgb(0_0_0/0.3)]",
                )}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={cx(
                      "flex size-12 items-center justify-center rounded-2xl",
                      index === 0
                        ? "bg-maroon text-white shadow-[0_4px_20px_rgb(107_15_26/0.4)]"
                        : "bg-white/6 text-pink",
                    )}
                  >
                    <Icon className="size-6" />
                  </span>
                  <h3 className="text-xl leading-7 font-extrabold">{audience.title}</h3>
                </div>
                <ol className="mt-7 grid gap-5">
                  {audience.steps.map((step, stepIndex) => (
                    <li key={step.title} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="flex size-7 shrink-0 items-center justify-center rounded-full border border-maroon/35 bg-maroon/15 text-xs font-extrabold text-pink"
                      >
                        {stepIndex + 1}
                      </span>
                      <div>
                        <p className="text-[15px] leading-6 font-bold text-white/90">{step.title}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-white/45">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            );
          })}
        </div>

        <figure className="reveal mt-6 rounded-3xl border border-white/7 bg-night-650 p-6 sm:p-8">
          <figcaption className="text-[11px] leading-[16.5px] font-extrabold tracking-[0.1em] text-white/35 uppercase">
            How a price is agreed <span className="font-semibold tracking-normal normal-case">(example)</span>
          </figcaption>
          <ol className="mt-5 grid gap-3 sm:grid-cols-3">
            {example.map((item) => (
              <li
                key={item.who}
                className={cx(
                  "flex items-center justify-between gap-4 rounded-2xl border px-5 py-4",
                  item.agreed ? "border-go/30 bg-go/10" : "border-white/7 bg-night-700",
                )}
              >
                <span className="text-sm leading-5 font-semibold text-white/60">{item.who}</span>
                <span className={cx("text-lg leading-7 font-extrabold", item.agreed ? "text-go-light" : "text-white")}>
                  {item.price}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm leading-relaxed text-white/40">
            Passenger and driver both see the agreed price before the journey is confirmed.
          </p>
        </figure>
      </div>
    </section>
  );
}
