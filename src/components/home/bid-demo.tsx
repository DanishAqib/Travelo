"use client";

import { useEffect, useState } from "react";

import { cx } from "@/components/ui";

type Offer = { driver: string; car: string; rating: string; price: string; kind: "accept" | "counter" };
type Market = {
  country: string;
  flag: string;
  from: string;
  to: string;
  fare: string;
  offers: Offer[];
};

// Illustrative journeys and fares only, one per launch country.
const markets: Market[] = [
  {
    country: "UK",
    flag: "🇬🇧",
    from: "Liverpool Lime Street",
    to: "Liverpool Airport",
    fare: "£18",
    offers: [
      { driver: "Driver 1", car: "Toyota Prius", rating: "4.9", price: "£18", kind: "accept" },
      { driver: "Driver 2", car: "Skoda Octavia", rating: "4.8", price: "£21", kind: "counter" },
      { driver: "Driver 3", car: "Kia Niro", rating: "5.0", price: "£19", kind: "counter" },
    ],
  },
  {
    country: "Malta",
    flag: "🇲🇹",
    from: "Sliema",
    to: "Malta International Airport",
    fare: "€16",
    offers: [
      { driver: "Driver 1", car: "Hyundai Ioniq", rating: "4.9", price: "€16", kind: "accept" },
      { driver: "Driver 2", car: "Toyota Corolla", rating: "4.7", price: "€19", kind: "counter" },
      { driver: "Driver 3", car: "Kia Ceed", rating: "4.8", price: "€17", kind: "counter" },
    ],
  },
  {
    country: "Pakistan",
    flag: "🇵🇰",
    from: "Gulberg, Lahore",
    to: "Allama Iqbal Airport",
    fare: "Rs 650",
    offers: [
      { driver: "Driver 1", car: "Suzuki Cultus", rating: "4.9", price: "Rs 650", kind: "accept" },
      { driver: "Driver 2", car: "Toyota Corolla", rating: "4.8", price: "Rs 800", kind: "counter" },
      { driver: "Driver 3", car: "Honda City", rating: "4.7", price: "Rs 700", kind: "counter" },
    ],
  },
];

// 0: request sent, 1-3: offers arrive, 4: passenger picks one. Then the next country.
const LAST_STEP = 4;
const STEP_MS = 1300;

export function BidDemo() {
  const [marketIndex, setMarketIndex] = useState(0);
  const [step, setStep] = useState(LAST_STEP);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Reduced motion: keep the finished example on screen; the country buttons still switch it.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = setTimeout(() => {
      setAnimate(true);
      setStep(0);
    }, 900);
    return () => clearTimeout(start);
  }, []);

  useEffect(() => {
    if (!animate) return;
    const timer = setTimeout(
      () => {
        if (step < LAST_STEP) setStep(step + 1);
        else {
          setMarketIndex((index) => (index + 1) % markets.length);
          setStep(0);
        }
      },
      step === LAST_STEP ? STEP_MS * 2.4 : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [animate, step]);

  const market = markets[marketIndex];
  const chosen = step === LAST_STEP;

  return (
    <figure className="relative mx-auto w-full max-w-[420px]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-full bg-maroon opacity-35 blur-[70px] lg:-inset-12"
      />
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-night-700 shadow-[0_30px_80px_rgb(0_0_0/0.6)]">
        <div className="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
          <p className="text-xs font-bold tracking-[0.08em] text-white/60 uppercase">App preview</p>
          <span className="rounded-full bg-maroon px-2.5 py-1 text-[10px] leading-[15px] font-extrabold tracking-[0.06em] text-white uppercase">
            Coming soon
          </span>
        </div>

        <div className="flex gap-1.5 px-5 pt-4" role="group" aria-label="Example country">
          {markets.map((item, index) => (
            <button
              key={item.country}
              type="button"
              onClick={() => {
                setMarketIndex(index);
                setStep(animate ? 0 : LAST_STEP);
              }}
              aria-pressed={index === marketIndex}
              className={cx(
                "rounded-full border px-3 py-1.5 text-xs font-bold transition-colors",
                index === marketIndex
                  ? "border-brand/50 bg-brand/15 text-white"
                  : "border-white/10 text-white/60 hover:text-white",
              )}
            >
              <span aria-hidden="true">{item.flag}</span> {item.country}
            </button>
          ))}
        </div>

        <div className="px-5 pt-4 pb-5" aria-hidden="true">
          <div className="rounded-2xl border border-white/8 bg-night-800 p-4">
            <div className="flex items-start gap-3">
              <span className="mt-1 flex flex-col items-center gap-1">
                <span className="size-2 rounded-full bg-white" />
                <span className="h-5 w-px bg-white/25" />
                <span className="size-2 rounded-sm bg-brand" />
              </span>
              <div className="min-w-0 text-sm leading-5">
                <p className="truncate font-semibold">{market.from}</p>
                <p className="mt-2.5 truncate font-semibold">{market.to}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
              <span className="text-xs font-semibold text-white/65">Your offered fare</span>
              <span className="text-lg leading-6 font-extrabold">{market.fare}</span>
            </div>
          </div>

          <p className="mt-4 mb-2.5 flex items-center gap-2 text-xs font-bold text-white/65">
            {step === 0 ? (
              <>
                <span className="relative flex size-2">
                  <span className="absolute inset-0 rounded-full bg-brand motion-safe:animate-ping" />
                  <span className="relative size-2 rounded-full bg-brand" />
                </span>
                Sending your fare to nearby drivers…
              </>
            ) : chosen ? (
              "You chose a driver. Price agreed."
            ) : (
              "Drivers are responding…"
            )}
          </p>

          <ul className="grid gap-2">
            {market.offers.map((offer, index) => {
              const visible = step > index;
              const picked = chosen && index === 0;
              return (
                <li
                  key={`${market.country}-${offer.driver}`}
                  className={cx(
                    "flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-all duration-500",
                    visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                    picked
                      ? "border-go/50 bg-go/12"
                      : chosen
                        ? "border-white/6 bg-white/[0.02] opacity-50"
                        : "border-white/8 bg-white/[0.04]",
                  )}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm leading-5 font-bold">
                      {offer.driver} <span className="font-semibold text-white/60">· ★ {offer.rating}</span>
                    </p>
                    <p className="truncate text-xs leading-4 text-white/60">{offer.car}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={cx(
                        "rounded-full px-2 py-0.5 text-[10px] leading-[15px] font-extrabold uppercase",
                        picked
                          ? "bg-go text-white"
                          : offer.kind === "accept"
                            ? "bg-white/10 text-white/80"
                            : "bg-brand/15 text-brand",
                      )}
                    >
                      {picked ? "Agreed" : offer.kind === "accept" ? "Accepts" : "Counter"}
                    </span>
                    <span className="w-14 text-right text-sm font-extrabold">{offer.price}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <figcaption className="sr-only">
        Example: in {market.country}, a passenger offers {market.fare} from {market.from} to {market.to}. One driver
        accepts that fare and two send counter-offers. The passenger picks a driver and the price is agreed before the
        trip.
      </figcaption>
    </figure>
  );
}
