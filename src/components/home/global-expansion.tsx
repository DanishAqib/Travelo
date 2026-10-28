import { Accent, cx, SectionIntro, stagger } from "@/components/ui";

const regions = [
  {
    flag: "🇬🇧",
    name: "United Kingdom",
    status: "Active",
    body: "Serving major cities and towns across England, Scotland, Wales, and Northern Ireland with a rapidly growing driver network.",
    cities: ["Manchester", "London", "Birmingham", "Leeds", "Sheffield"],
  },
  {
    flag: "🇲🇹",
    name: "Malta",
    status: "Active",
    body: "Operating across Malta and Gozo, connecting passengers throughout the Maltese Islands with trusted local drivers.",
    cities: ["Valletta", "Sliema", "St. Julian's", "Mdina", "Gozo"],
  },
  {
    flag: "🇵🇰",
    name: "Pakistan",
    status: "Expanding",
    body: "Rapidly expanding across major Pakistani cities, bringing modern ride-hailing technology to millions of new passengers.",
    cities: ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad"],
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
          pill="Global Reach"
          title={
            <>
              Expanding Smarter Travel
              <br className="hidden sm:block" /> <Accent>Across Multiple Regions</Accent>
            </>
          }
          lead="From the heart of the United Kingdom to the Mediterranean islands and the subcontinent of Pakistan — Travelo is growing fast and building the future of transportation."
          leadClassName="text-white/45"
        />

        <div className="reveal mt-20 overflow-hidden rounded-3xl border border-white/6 bg-night-650 p-8">
          <ol className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
            {regions.map((region, index) => (
              <li key={region.name} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="size-3 rounded-full bg-maroon shadow-[0_0_20px_rgb(107_15_26/0.38),0_0_0_4px_rgb(107_15_26/0.19)]"
                />
                <span className="text-sm leading-5 font-semibold text-white/60">
                  <span aria-hidden="true">{region.flag}</span> {region.name}
                </span>
                {index < regions.length - 1 ? (
                  <span aria-hidden="true" className="hidden h-px w-12 bg-maroon/25 sm:block" />
                ) : null}
              </li>
            ))}
          </ol>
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
                <span
                  className={cx(
                    "rounded-full border px-2.5 py-1 text-[10px] leading-[15px] font-extrabold tracking-[0.05em] uppercase",
                    region.status === "Active"
                      ? "border-go/30 bg-go/15 text-go-light"
                      : "border-maroon/25 bg-maroon/13 text-pink",
                  )}
                >
                  {region.status}
                </span>
              </div>
              <h3 className="mt-5 text-xl leading-7 font-extrabold">{region.name}</h3>
              <p className="mt-3 text-sm leading-[22.75px] text-white/40">{region.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Cities in ${region.name}`}>
                {region.cities.map((city) => (
                  <li
                    key={city}
                    className="rounded-full border border-maroon/16 bg-maroon/9 px-3 py-1.5 text-xs leading-4 font-semibold text-pink"
                  >
                    {city}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
