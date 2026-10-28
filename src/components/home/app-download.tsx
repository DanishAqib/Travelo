import phoneWelcome from "@/assets/phone-welcome.png";
import { StarIcon } from "@/components/icons";
import { Pill, PhoneMockup, StoreButtons } from "@/components/ui";

const features = [
  { emoji: "⚡", title: "Instant booking", body: "Request a ride and get matched in seconds" },
  { emoji: "💷", title: "GBP pricing", body: "Transparent fares — no hidden charges ever" },
  { emoji: "⭐", title: "Rate your driver", body: "Full feedback loop after every journey" },
  { emoji: "📍", title: "Live tracking", body: "Watch your driver arrive in real time" },
];

export function AppDownload() {
  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="relative overflow-hidden bg-night-850 py-24 lg:py-28"
    >
      <span
        aria-hidden="true"
        className="absolute top-[227px] -left-[150px] size-[600px] rounded-full bg-[radial-gradient(circle,rgb(107_15_26/0.25)_0%,transparent_70%)] blur-[40px] lg:left-0"
      />
      <span
        aria-hidden="true"
        className="absolute right-0 bottom-0 size-80 rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.03)_0%,transparent_70%)] blur-[60px]"
      />
      <div className="container-site relative">
        <div className="reveal flex flex-col items-center text-center">
          <Pill className="border-maroon/31">Available on iOS &amp; Android</Pill>
          <h2 id="download-title" className="heading-xl mt-6 text-balance">
            Download the{" "}
            <span className="bg-[linear-gradient(135deg,#ffffff_30%,#f0a0aa_100%)] bg-clip-text text-transparent">
              Travelo App
            </span>
          </h2>
          <p className="lead mt-4 max-w-[576px] text-white/50">
            One tap to book. Real bids from real drivers. Available right now in the UK.
          </p>
        </div>

        <div className="mt-16 grid items-center gap-16 lg:grid-cols-[minmax(0,852px)_268px] lg:justify-between lg:gap-10">
          <div className="reveal">
            <ul className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <li
                  key={feature.title}
                  className="lift rounded-2xl border border-white/7 bg-night-700 p-5 shadow-[0_4px_20px_rgb(0_0_0/0.3)]"
                >
                  <span aria-hidden="true" className="block text-2xl leading-8">
                    {feature.emoji}
                  </span>
                  <h3 className="mt-3 text-sm leading-5 font-extrabold">{feature.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/35">{feature.body}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-5 rounded-2xl border border-maroon/31 bg-[linear-gradient(135deg,#1c0d10_0%,#130709_100%)] p-5 shadow-[0_8px_40px_rgb(107_15_26/0.094)]">
              <div className="shrink-0">
                <p className="text-[30px] leading-[30px] font-extrabold">4.9</p>
                <p className="flex gap-0.5 pt-1 text-pink" role="img" aria-label="Rated 4.9 out of 5">
                  {Array.from({ length: 5 }, (_, index) => (
                    <StarIcon key={index} className="size-3" />
                  ))}
                </p>
              </div>
              <span aria-hidden="true" className="h-[46px] w-px bg-white/20" />
              <p className="text-sm leading-[22.75px] text-white/70">
                Rated by over <strong className="font-extrabold text-white">2,400+ riders</strong> across the UK.
                <br />
                <span className="font-semibold text-pink">Launching soon in Malta &amp; Pakistan.</span>
              </p>
            </div>

            <StoreButtons className="mt-10" />
          </div>
          <PhoneMockup
            src={phoneWelcome}
            alt="Travelo Taxi app welcome screen: your trusted, fast and safe ride, just a tap away"
            glow={0.25}
          />
        </div>
      </div>
    </section>
  );
}
