import { BiddingTabs } from "@/components/home/bidding-tabs";
import { CheckIcon, XIcon } from "@/components/icons";
import { Accent, cx, SectionIntro, stagger } from "@/components/ui";

const comparison = [
  {
    title: "Usual taxi apps",
    good: false,
    items: ["The app sets the price", "Prices can jump at busy times", "Take it or leave it"],
  },
  {
    title: "Travelo",
    good: true,
    items: ["You propose the fare", "Drivers accept or send a counter-offer", "You choose the driver and the price"],
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="bg-white py-16 text-ink sm:py-24 lg:py-28"
    >
      <div className="container-site">
        <SectionIntro
          id="how-it-works-title"
          tone="light"
          pill="Coming Soon"
          title={
            <>
              How <Accent tone="light">fare bidding</Accent> works
            </>
          }
          lead="Most taxi apps set the price for you. With Travelo, passengers and drivers agree it together, before the journey starts."
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {comparison.map((column, index) => (
            <li
              key={column.title}
              style={stagger(index)}
              className={cx(
                "reveal rounded-3xl border p-6 sm:p-8",
                column.good ? "surface-maroon border-maroon" : "border-line bg-mist",
              )}
            >
              <h3 className={cx("text-lg leading-7 font-extrabold", column.good ? "text-white" : "text-ink")}>
                {column.title}
              </h3>
              <ul className="mt-4 grid gap-3">
                {column.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base leading-6">
                    <span
                      aria-hidden="true"
                      className={cx(
                        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                        column.good ? "bg-white text-maroon" : "bg-steel text-white",
                      )}
                    >
                      {column.good ? <CheckIcon className="size-3" /> : <XIcon className="size-3" />}
                    </span>
                    <span className={cx("font-medium", column.good ? "text-white" : "text-slate")}>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="reveal mt-12 sm:mt-16">
          <BiddingTabs />
        </div>
      </div>
    </section>
  );
}
