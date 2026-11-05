import { BidDemo } from "@/components/home/bid-demo";
import { Accent, ArrowLabel, Button, enterStep } from "@/components/ui";
import { nav } from "@/lib/site";

const points = [
  { title: "You propose the fare", body: "Offer the price you think is fair." },
  { title: "Drivers accept or counter", body: "See real offers from nearby drivers." },
  { title: "You choose", body: "The price is agreed before you set off." },
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex items-center overflow-hidden bg-night-800 bg-[radial-gradient(900px_700px_at_85%_40%,rgb(107_15_26/0.28)_0%,transparent_65%)] lg:min-h-svh"
    >
      <div className="container-site pb-16 sm:pb-20 lg:pt-[92px] lg:pb-6">
        <div className="grid items-center gap-4 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
          <div className="flex flex-col items-start justify-center pt-[88px] pb-6 max-lg:min-h-svh lg:py-0">
            <p className="enter inline-flex items-center gap-3 rounded-full border border-white/30 bg-night-800 py-1.5 pr-4 pl-1.5 text-[15px] leading-5 sm:pr-5">
              <span className="flex items-center gap-2 rounded-full bg-maroon px-3 py-1 text-[13px] leading-5 font-bold tracking-[0.04em] text-white uppercase">
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inset-0 rounded-full bg-white opacity-60 motion-safe:animate-ping" />
                  <span className="relative size-2 rounded-full bg-white" />
                </span>
                Coming soon
              </span>
              <span className="font-semibold text-white">
                <span className="hidden sm:inline">Launching in the </span>UK, Malta &amp; Pakistan
              </span>
            </p>
            <h1
              id="hero-title"
              style={enterStep(1)}
              className="enter mt-6 text-[clamp(30px,9.2vw,44px)] leading-[1.25] font-extrabold tracking-[-0.03em] text-balance sm:text-[64px] lg:text-[clamp(52px,8vh,72px)]"
            >
              Set your fare. <Accent className="inline-block">Choose your ride.</Accent>
            </h1>
            <p
              style={enterStep(2)}
              className="enter mt-4 max-w-[560px] text-lg leading-relaxed font-medium text-white sm:text-xl"
            >
              Travelo is a new taxi and private hire app where you propose the price. Nearby drivers accept it or send a
              counter-offer, and you pick the one that suits you.
            </p>
            <ul style={enterStep(3)} className="enter mt-6 grid w-full gap-3 sm:grid-cols-3 sm:gap-4">
              {points.map((point, index) => (
                <li key={point.title} className="flex gap-3 sm:flex-col sm:gap-2">
                  <span
                    aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-extrabold text-maroon"
                  >
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-base leading-6 font-bold">{point.title}</span>
                    <span className="mt-0.5 block text-[15px] leading-[22px] text-white/90">{point.body}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div style={enterStep(4)} className="enter mt-7 flex w-full flex-col gap-3 sm:flex-row sm:gap-4">
              <Button href="#how-it-works">
                <ArrowLabel>See How It Works</ArrowLabel>
              </Button>
              <Button href={nav.driver.href} variant="ghost">
                Drive with Travelo
              </Button>
            </div>
            <p style={enterStep(5)} className="enter mt-5 text-[15px] leading-relaxed font-medium text-white/90">
              Already popular in Pakistan, fare bidding is now coming to the UK and Malta.
            </p>
          </div>
          <div style={enterStep(3)} className="enter">
            <BidDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
