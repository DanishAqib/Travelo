import { ChevronsUpDownIcon, SlidersIcon, ZapIcon } from "@/components/icons";
import { Accent, CheckList, cx, DownloadAppButton, SectionIntro, stagger } from "@/components/ui";

const modes = [
  {
    title: "Bidding Mode",
    tagline: "Compare. Negotiate. Choose.",
    badge: "Default Mode",
    body: "Receive competing offers from multiple nearby drivers. Review their prices, ratings and estimated arrival times, then pick the deal that works best for you — or counter-offer to negotiate further.",
    items: [
      "Multiple drivers compete for your journey",
      "Compare prices before committing",
      "Negotiate for the best possible fare",
      "Choose by rating, vehicle type or ETA",
    ],
    dark: false,
  },
  {
    title: "Auto-Accept Mode",
    tagline: "Tap once. Go immediately.",
    badge: "Fastest Booking",
    body: "Enable Auto-Accept and skip the bidding process entirely. Travelo instantly matches you with the first suitable available driver who meets your journey requirements — so you can get on the road as quickly as possible.",
    items: [
      "Instant driver match — no waiting required",
      "Ideal for time-sensitive journeys",
      "Driver still verified and rated",
      "Switch back to Bidding Mode any time",
    ],
    dark: true,
  },
];

export function AutoAccept() {
  return (
    <section aria-labelledby="auto-accept-title" className="bg-mist py-16 text-ink sm:py-24 lg:py-28">
      <div className="container-site">
        <SectionIntro
          tone="light"
          pillTone="light"
          pill="Booking Flexibility"
          id="auto-accept-title"
          title={
            <>
              Auto-Accept — <Accent tone="light">Book Instantly</Accent>
            </>
          }
          lead="Don't want to wait for competing offers? Enable Auto-Accept and Travelo automatically connects you with the first suitable available driver — getting you moving in seconds."
        />

        <div className="mt-10 grid gap-4 sm:mt-16 sm:gap-6 lg:grid-cols-2">
          {modes.map((mode, index) => (
            <article
              key={mode.title}
              style={stagger(index)}
              className={cx(
                "reveal lift flex flex-col rounded-3xl border p-6 sm:p-10",
                mode.dark ? "border-night-800 bg-night-800 text-white" : "border-line bg-white",
              )}
            >
              <div className="flex items-start justify-between gap-4 pb-7">
                <span
                  className={cx(
                    "flex size-12 items-center justify-center rounded-2xl sm:size-16",
                    "bg-maroon text-white",
                  )}
                >
                  {mode.dark ? <ZapIcon className="size-7" /> : <SlidersIcon className="size-[29px]" />}
                </span>
                <span
                  className={cx(
                    "rounded-full px-3 py-1.5 text-[13px] leading-4 font-bold tracking-[0.04em] uppercase",
                    mode.dark ? "bg-white text-maroon" : "bg-maroon text-white",
                  )}
                >
                  {mode.badge}
                </span>
              </div>
              <h3 className={cx("text-2xl leading-8 font-extrabold", mode.dark ? "text-white" : "text-ink-soft")}>
                {mode.title}
              </h3>
              <p className={cx("mt-1 text-base leading-6 font-bold", mode.dark ? "text-white" : "text-maroon")}>
                {mode.tagline}
              </p>
              <p className={cx("mt-5 text-base leading-relaxed", mode.dark ? "text-white/90" : "text-slate")}>
                {mode.body}
              </p>
              <CheckList
                items={mode.items}
                tone="maroon"
                className={cx("mt-auto pt-8 text-[15px] leading-6 font-medium", mode.dark ? "text-white" : "text-ink")}
              />
            </article>
          ))}
        </div>

        <div className="reveal surface-maroon mt-8 flex flex-col gap-6 rounded-3xl px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="flex items-center gap-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white">
              <ChevronsUpDownIcon className="size-[17px] text-maroon" />
            </span>
            <div>
              <p className="text-lg leading-6 font-extrabold">Switch modes any time, on any journey</p>
              <p className="mt-1 text-[15px] leading-[22px] text-white">
                Your preference is saved and can be changed instantly from the app settings.
              </p>
            </div>
          </div>
          <DownloadAppButton variant="white" className="self-start px-7 py-3.5 sm:self-auto" />
        </div>
      </div>
    </section>
  );
}
