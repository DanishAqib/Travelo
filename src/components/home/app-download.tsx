import phoneWelcome from "@/assets/phone-welcome.png";
import { PoundSignIcon } from "@/components/brand-icons";
import { ClockIcon, MapPinIcon, StarIcon, ZapIcon } from "@/components/icons";
import { Accent, Pill, PhoneMockup, StoreButtons } from "@/components/ui";

const features = [
  { icon: ZapIcon, title: "Instant booking", body: "Request a ride and get matched in seconds" },
  { icon: PoundSignIcon, title: "Agreed fares", body: "The price is set before you travel" },
  { icon: StarIcon, title: "Rate your driver", body: "Full feedback loop after every journey" },
  { icon: MapPinIcon, title: "Live tracking", body: "Watch your driver arrive in real time" },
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
          <Pill>Coming Soon to iOS &amp; Android</Pill>
          <h2 id="download-title" className="heading-xl mt-6 text-balance">
            The <Accent>Travelo App</Accent>
          </h2>
          <p className="lead mt-4 max-w-[576px] text-white/90">
            Propose your fare and agree the price with your driver. The apps are not available yet, but they are on the
            way.
          </p>
        </div>

        <div className="mt-10 grid items-center gap-12 sm:mt-16 sm:gap-16 lg:grid-cols-[minmax(0,852px)_268px] lg:justify-between lg:gap-10">
          <div className="reveal">
            <ul className="grid gap-3 sm:grid-cols-2">
              {features.map(({ icon: Icon, title, body }) => (
                <li
                  key={title}
                  className="lift flex items-center gap-4 rounded-2xl border border-white/15 bg-night-600 p-4"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-maroon text-white">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-base leading-6 font-extrabold">{title}</h3>
                    <p className="text-[15px] leading-snug font-medium text-white">{body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="surface-maroon mt-6 flex items-center gap-4 rounded-2xl p-5 sm:mt-10 sm:gap-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white text-maroon">
                <ClockIcon className="size-6" />
              </span>
              <span aria-hidden="true" className="hidden h-[46px] w-px bg-white/40 sm:block" />
              <p className="text-[15px] leading-6">
                <strong className="font-extrabold text-white">
                  Launching in the UK, Malta and Pakistan at the same time.
                </strong>
                <br />
                <span className="font-medium">Store links will be added here as soon as the apps are live.</span>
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
