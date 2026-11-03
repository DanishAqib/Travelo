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
      className="relative overflow-hidden bg-night-800 bg-[radial-gradient(931px_540px_at_50%_100%,rgb(107_15_26/0.125)_0%,transparent_65%)] py-16 sm:py-24 lg:py-28"
    >
      <div className="container-site">
        <SectionIntro
          id="regions-title"
          pill="Regions"
          title={
            <>
              <span className="text-[26px] whitespace-nowrap min-[400px]:text-[30px] sm:text-[length:inherit]">
                UK · Malta · Pakistan
              </span>
              <br />
              <Accent>Launching Together</Accent>
            </>
          }
          lead="Travelo is launching in all three countries at the same time, with the same bidding system for passengers and drivers."
          leadClassName="text-white/60"
        />

        <div className="reveal relative mx-auto mt-8 aspect-[620/282] w-full max-w-[720px] sm:mt-14">
          <Image
            src="/images/coverage-map.svg"
            alt="Map highlighting the United Kingdom, Malta and Pakistan"
            width={940}
            height={536}
            unoptimized
            className="absolute top-1/2 left-1/2 w-[151.6%] max-w-none -translate-x-1/2 -translate-y-1/2"
          />
        </div>

        <ul className="mt-8 grid gap-3 sm:mt-14 sm:gap-6 md:grid-cols-3">
          {regions.map((region, index) => (
            <li
              key={region.name}
              style={stagger(index)}
              className="reveal lift rounded-2xl border border-white/8 bg-night-650 p-5 sm:rounded-3xl sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span aria-hidden="true" className="text-4xl leading-none sm:text-5xl">
                  {region.flag}
                </span>
                <span className="rounded-full border border-maroon/25 bg-maroon/13 px-2.5 py-1 text-[10px] leading-[15px] font-extrabold tracking-[0.05em] text-pink uppercase">
                  Coming soon
                </span>
              </div>
              <h3 className="mt-3 text-xl leading-7 font-extrabold sm:mt-5">{region.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65 sm:mt-3">{region.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
