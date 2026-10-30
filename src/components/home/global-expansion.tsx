import Image from "next/image";

import { Accent, SectionIntro, stagger } from "@/components/ui";

const regions = [
  {
    flag: "🇬🇧",
    name: "United Kingdom",
    body: "Bringing passenger bidding to taxi and private hire journeys in towns and cities across the UK.",
  },
  {
    flag: "🇲🇹",
    name: "Malta",
    body: "Connecting passengers with trusted local drivers across the Maltese Islands.",
  },
  {
    flag: "🇵🇰",
    name: "Pakistan",
    body: "Bringing a fair, transparent way to agree fares to passengers and drivers in Pakistan.",
  },
];

export function GlobalExpansion() {
  return (
    <section
      id="regions"
      aria-labelledby="regions-title"
      className="relative overflow-hidden bg-night-800 bg-[radial-gradient(931px_540px_at_50%_100%,rgb(107_15_26/0.125)_0%,transparent_65%)] py-24 lg:py-28"
    >
      <div className="container-site">
        <SectionIntro
          id="regions-title"
          pill="Regions"
          title={
            <>
              UK · Malta · Pakistan
              <br className="hidden sm:block" /> <Accent>Launching Together</Accent>
            </>
          }
          lead="Travelo is launching in all three countries at the same time, with the same bidding system for passengers and drivers."
          leadClassName="text-white/45"
        />

        <div className="reveal relative mx-auto mt-14 aspect-[620/282] w-full max-w-[720px]">
          <Image
            src="/images/coverage-map.svg"
            alt="Map highlighting the United Kingdom, Malta and Pakistan"
            width={940}
            height={536}
            unoptimized
            className="absolute top-1/2 left-1/2 w-[151.6%] max-w-none -translate-x-1/2 -translate-y-1/2"
          />
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {regions.map((region, index) => (
            <li
              key={region.name}
              style={stagger(index)}
              className="reveal lift rounded-3xl border border-white/7 bg-night-650 p-8"
            >
              <div className="flex items-start justify-between">
                <span aria-hidden="true" className="text-5xl leading-none">
                  {region.flag}
                </span>
                <span className="rounded-full border border-maroon/25 bg-maroon/13 px-2.5 py-1 text-[10px] leading-[15px] font-extrabold tracking-[0.05em] text-pink uppercase">
                  Coming soon
                </span>
              </div>
              <h3 className="mt-5 text-xl leading-7 font-extrabold">{region.name}</h3>
              <p className="mt-3 text-sm leading-[22.75px] text-white/40">{region.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
