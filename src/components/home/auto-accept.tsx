import { ChevronsUpDownIcon, SlidersIcon, ZapIcon } from "@/components/icons";
import { Accent, Button, CheckList, cx, SectionIntro, stagger } from "@/components/ui";

const modes = [
  {
    title: "Bidding Mode",
    tagline: "Compare. Negotiate. Choose.",
    badge: "Active by Default",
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
    <section aria-labelledby="auto-accept-title" className="bg-white py-24 text-ink lg:py-28">
      <div className="container-site">
        <SectionIntro
          tone="light"
          pillTone="light"
          pill="Booking Flexibility"
          id="auto-accept-title"
          title={
            <>
              Auto-Accept — <Accent>Book Instantly</Accent>
            </>
          }
          lead="Don't want to wait for competing offers? Enable Auto-Accept and Travelo automatically connects you with the first suitable available driver — getting you moving in seconds."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {modes.map((mode, index) => (
            <article
              key={mode.title}
              style={stagger(index)}
              className={cx(
                "reveal lift flex flex-col rounded-3xl border p-8 sm:p-10",
                mode.dark ? "border-maroon/27 bg-night-750 text-white" : "border-line bg-mist",
              )}
            >
              <div className="flex items-start justify-between gap-4 pb-7">
                <span
                  className={cx(
                    "flex size-16 items-center justify-center rounded-2xl",
                    mode.dark ? "bg-maroon text-white" : "bg-maroon/8 text-maroon",
                  )}
                >
                  {mode.dark ? <ZapIcon className="size-7" /> : <SlidersIcon className="size-[29px]" />}
                </span>
                <span
                  className={cx(
                    "rounded-full px-3 py-1.5 text-[10px] leading-[15px] font-extrabold tracking-[0.05em] uppercase",
                    mode.dark ? "border border-maroon/33 bg-maroon/19 text-pink" : "bg-maroon/7 text-maroon",
                  )}
                >
                  {mode.badge}
                </span>
              </div>
              <h3 className={cx("text-2xl leading-8 font-extrabold", mode.dark ? "text-white" : "text-ink-soft")}>
                {mode.title}
              </h3>
              <p className={cx("mt-1 text-sm leading-5 font-semibold", mode.dark ? "text-pink" : "text-maroon")}>
                {mode.tagline}
              </p>
              <p className={cx("mt-5 text-[15px] leading-[24.375px]", mode.dark ? "text-white/50" : "text-steel")}>
                {mode.body}
              </p>
              <CheckList
                items={mode.items}
                tone={mode.dark ? "maroon" : "soft"}
                className={cx("mt-auto pt-8 text-sm leading-[22.75px]", mode.dark ? "text-white/60" : "text-slate")}
              />
            </article>
          ))}
        </div>

        <div className="reveal mt-8 flex flex-col gap-6 rounded-3xl border border-white/7 bg-night-800 px-6 py-8 text-white sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="flex items-center gap-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-maroon">
              <ChevronsUpDownIcon className="size-[17px] text-white" />
            </span>
            <div>
              <p className="text-base leading-6 font-extrabold">Switch modes any time, on any journey</p>
              <p className="mt-0.5 text-sm leading-5 text-white/40">
                Your preference is saved and can be changed instantly from the app settings.
              </p>
            </div>
          </div>
          <Button href="/#download" variant="solid" className="self-start px-7 py-3.5 text-sm leading-5 sm:self-auto">
            Download App
          </Button>
        </div>
      </div>
    </section>
  );
}
