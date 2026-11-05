import { RegionsMap } from "@/components/home/regions-map";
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
        />

        <RegionsMap className="reveal -mx-5 mt-12 sm:mx-auto sm:mt-14 sm:max-w-[860px]" />

        <ul className="mt-10 grid gap-3 sm:mt-12 sm:gap-4 md:grid-cols-3">
          {regions.map((region, index) => (
            <li
              key={region.name}
              style={stagger(index)}
              className="reveal lift flex items-center gap-4 rounded-2xl border border-white/15 bg-night-600 p-4 sm:p-5"
            >
              <span aria-hidden="true" className="text-4xl leading-none">
                {region.flag}
              </span>
              <div>
                <h3 className="text-lg leading-6 font-extrabold">{region.name}</h3>
                <p className="mt-1 text-[15px] leading-snug font-medium text-white">{region.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
