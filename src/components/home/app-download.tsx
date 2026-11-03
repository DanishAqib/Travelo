import phoneWelcome from "@/assets/phone-welcome.png";
import { ClockIcon } from "@/components/icons";
import { Pill, PhoneMockup, StoreButtons } from "@/components/ui";

const features = [
  { emoji: "⚡", title: "Instant booking", body: "Request a ride and get matched in seconds" },
  { emoji: "🤝", title: "Agreed fares", body: "The price is set before you travel" },
  { emoji: "⭐", title: "Rate your driver", body: "Full feedback loop after every journey" },
  { emoji: "📍", title: "Live tracking", body: "Watch your driver arrive in real time" },
];

export function AppDownload() {
  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="relative overflow-hidden bg-night-850 py-16 sm:py-24 lg:py-28"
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
          <Pill className="border-maroon/31">Coming Soon to iOS &amp; Android</Pill>
          <h2 id="download-title" className="heading-xl mt-6 text-balance">
            The{" "}
            <span className="bg-[linear-gradient(135deg,#ffffff_30%,#f0a0aa_100%)] bg-clip-text text-transparent">
              Travelo App
            </span>
          </h2>
          <p className="lead mt-4 max-w-[576px] text-white/65">
            Propose your fare and agree the price with your driver. The apps are not available yet, but they are on the
            way.
          </p>
        </div>

        <div className="mt-10 grid items-center gap-12 sm:mt-16 sm:gap-16 lg:grid-cols-[minmax(0,852px)_268px] lg:justify-between lg:gap-10">
          <div className="reveal">
            <ul className="grid grid-cols-2 gap-3 sm:gap-4">
              {features.map((feature) => (
                <li
                  key={feature.title}
                  className="lift rounded-2xl border border-white/8 bg-night-700 p-4 shadow-[0_4px_20px_rgb(0_0_0/0.3)] sm:p-5"
                >
                  <span aria-hidden="true" className="block text-2xl leading-8">
                    {feature.emoji}
                  </span>
                  <h3 className="mt-3 text-sm leading-5 font-extrabold">{feature.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/65 sm:text-[13px]">{feature.body}</p>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-maroon/31 bg-[linear-gradient(135deg,#1c0d10_0%,#130709_100%)] p-5 shadow-[0_8px_40px_rgb(107_15_26/0.094)] sm:mt-10 sm:gap-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-maroon text-white">
                <ClockIcon className="size-6" />
              </span>
              <span aria-hidden="true" className="hidden h-[46px] w-px bg-white/20 sm:block" />
              <p className="text-sm leading-[22.75px] text-white/70">
                <strong className="font-extrabold text-white">
                  Launching in the UK, Malta and Pakistan at the same time.
                </strong>
                <br />
                <span className="font-semibold text-pink">
                  Store links will be added here as soon as the apps are live.
                </span>
              </p>
            </div>

            <StoreButtons className="mt-6 sm:mt-10" />
          </div>
          <PhoneMockup
            src={phoneWelcome}
            alt="Travelo Taxi app welcome screen: your trusted, fast and safe ride, just a tap away"
            glow={0.25}
            className="w-[210px] sm:w-[268px]"
          />
        </div>
      </div>
    </section>
  );
}
