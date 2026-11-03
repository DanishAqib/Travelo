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
      className="relative overflow-hidden bg-night-800 bg-[radial-gradient(900px_700px_at_85%_40%,rgb(107_15_26/0.28)_0%,transparent_65%)]"
    >
      <div className="container-site pt-28 pb-16 sm:pb-20 lg:pt-36 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
          <div>
            <p className="enter inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm leading-5 backdrop-blur-sm sm:gap-3.5 sm:px-5 sm:py-2.5">
              <span className="flex items-center gap-2 text-xs leading-4 font-extrabold tracking-[0.12em] text-brand uppercase">
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inset-0 rounded-full bg-brand opacity-60 motion-safe:animate-ping" />
                  <span className="relative size-2 rounded-full bg-brand" />
                </span>
                Coming soon
              </span>
              <span aria-hidden="true" className="h-4 w-px bg-white/15" />
              <span className="font-medium text-white/80">
                <span className="hidden sm:inline">Launching in the </span>UK, Malta &amp; Pakistan
              </span>
            </p>
            <h1
              id="hero-title"
              style={enterStep(1)}
              className="enter mt-7 text-[44px] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance sm:text-[64px] lg:text-[76px]"
            >
              Name your fare. <Accent>Choose your driver.</Accent>
            </h1>
            <p
              style={enterStep(2)}
              className="enter mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/70 sm:text-xl"
            >
              Travelo is a new taxi and private hire app where you propose the price. Nearby drivers accept it or send a
              counter-offer, and you pick the one that suits you.
            </p>
            <ul style={enterStep(3)} className="enter mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
              {points.map((point, index) => (
                <li key={point.title} className="flex gap-3 sm:flex-col sm:gap-2">
                  <span
                    aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-maroon text-xs font-extrabold"
                  >
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-[15px] leading-5 font-bold">{point.title}</span>
                    <span className="mt-0.5 block text-sm leading-5 text-white/60">{point.body}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div style={enterStep(4)} className="enter mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button href="#how-it-works">
                <ArrowLabel>See How It Works</ArrowLabel>
              </Button>
              <Button href={nav.driver.href} variant="ghost">
                Drive with Travelo
              </Button>
            </div>
            <p style={enterStep(5)} className="enter mt-6 text-sm leading-relaxed text-white/60">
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
