"use client";

import { useEffect, useState } from "react";

import { cx, PhoneFrame } from "@/components/ui";

type Offer = { driver: string; car: string; plate: string; rating: string; price: string; kind: "accept" | "counter" };
type Market = { country: string; flag: string; from: string; to: string; fare: string; offers: Offer[] };

// Illustrative journeys and fares only, one per launch country. Styled after the app's Driver Offerings screen.
const markets: Market[] = [
  {
    country: "UK",
    flag: "🇬🇧",
    from: "Liverpool Lime Street",
    to: "Liverpool Airport",
    fare: "£18.00",
    offers: [
      { driver: "James", car: "Toyota Prius", plate: "KA23 BXR", rating: "4.9", price: "£18.00", kind: "accept" },
      { driver: "Sarah", car: "Skoda Octavia", plate: "LM71 TDP", rating: "4.8", price: "£21.00", kind: "counter" },
      { driver: "Daniel", car: "Kia Niro", plate: "YR20 HVN", rating: "5.0", price: "£19.50", kind: "counter" },
    ],
  },
  {
    country: "Malta",
    flag: "🇲🇹",
    from: "Sliema Ferries",
    to: "Malta International Airport",
    fare: "€16.00",
    offers: [
      { driver: "Joseph", car: "Hyundai Ioniq", plate: "MTA 482", rating: "4.9", price: "€16.00", kind: "accept" },
      { driver: "Maria", car: "Toyota Corolla", plate: "GZO 117", rating: "4.7", price: "€19.00", kind: "counter" },
      { driver: "Luke", car: "Kia Ceed", plate: "VLT 905", rating: "4.8", price: "€17.50", kind: "counter" },
    ],
  },
  {
    country: "Pakistan",
    flag: "🇵🇰",
    from: "Gulberg, Lahore",
    to: "Allama Iqbal Airport",
    fare: "Rs 650",
    offers: [
      { driver: "Ahmed", car: "Suzuki Cultus", plate: "LEB-4821", rating: "4.9", price: "Rs 650", kind: "accept" },
      { driver: "Bilal", car: "Toyota Corolla", plate: "LEC-1190", rating: "4.8", price: "Rs 800", kind: "counter" },
      { driver: "Usman", car: "Honda City", plate: "LED-7302", rating: "4.7", price: "Rs 700", kind: "counter" },
    ],
  },
];

// 0: fare sent, 1-3: offers arrive, 4: passenger picks one. Then the next country.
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
    <figure className="flex flex-col items-center">
      <div className="flex items-center gap-1.5" role="group" aria-label="Example country">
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
              "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
              index === marketIndex
                ? "border-brand/50 bg-brand/15 text-white"
                : "border-white/12 text-white/65 hover:text-white",
            )}
          >
            <span aria-hidden="true">{item.flag}</span> {item.country}
          </button>
        ))}
      </div>

      <div className="relative mt-6">
        <PhoneFrame className="w-[268px] sm:w-[290px]">
          <div aria-hidden="true" className="absolute inset-0 flex flex-col bg-white px-3.5 pt-3 pb-4 text-[#0a0a0e]">
            <div className="flex items-center justify-between px-2.5 text-[11px] font-semibold">
              <span>9:41</span>
              <span className="flex items-center gap-1">
                <span className="flex items-end gap-px">
                  {[3, 5, 7, 9].map((h) => (
                    <span key={h} className="w-[2.5px] rounded-sm bg-current" style={{ height: h }} />
                  ))}
                </span>
                <span className="ml-1 h-[9px] w-[18px] rounded-[3px] border border-current p-px">
                  <span className="block h-full w-3/4 rounded-[1px] bg-current" />
                </span>
              </span>
            </div>

            <p className="mt-5 text-center text-[14px] font-semibold tracking-[-0.01em]">
              {step === 0 ? "Finding Drivers" : "Driver Offerings"}
            </p>

            <div className="mt-3 rounded-[12px] bg-[#f4f4f5] p-2.5">
              <p className="flex items-center gap-2 truncate text-[10.5px] font-medium">
                <span className="size-1.5 shrink-0 rounded-full bg-[#0a0a0e]" />
                {market.from}
              </p>
              <span className="ml-[2.5px] block h-2 w-px bg-[#0a0a0e]/25" />
              <p className="flex items-center gap-2 truncate text-[10.5px] font-medium">
                <span className="size-1.5 shrink-0 rounded-sm bg-[#950706]" />
                {market.to}
              </p>
            </div>

            <div className="mt-2 flex items-center justify-between rounded-[12px] border border-[#950706]/30 bg-[#950706]/[0.06] px-3 py-2">
              <span className="text-[10.5px] font-medium text-[#0a0a0e]/70">Your fare</span>
              <span className="text-[13px] font-bold text-[#950706]">{market.fare}</span>
            </div>

            <p className="mt-3 mb-2 flex items-center gap-1.5 px-0.5 text-[10px] font-medium text-[#0a0a0e]/60">
              {step === 0 ? (
                <>
                  <span className="relative flex size-1.5">
                    <span className="absolute inset-0 rounded-full bg-[#950706] motion-safe:animate-ping" />
                    <span className="relative size-1.5 rounded-full bg-[#950706]" />
                  </span>
                  Sending your fare to nearby drivers…
                </>
              ) : chosen ? (
                "Price agreed. Your driver is on the way."
              ) : (
                "Drivers are responding…"
              )}
            </p>

            <ul className="grid gap-1.5">
              {market.offers.map((offer, index) => {
                const visible = step > index;
                const picked = chosen && index === 0;
                return (
                  <li
                    key={`${market.country}-${offer.driver}`}
                    className={cx(
                      "rounded-[12px] border px-3 py-2 transition-all duration-500",
                      visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                      picked
                        ? "border-[#950706] bg-[#950706] text-white shadow-[0_6px_16px_rgb(149_7_6/0.35)]"
                        : chosen
                          ? "border-[#ececee] opacity-45"
                          : "border-[#ececee] bg-white shadow-[0_2px_8px_rgb(10_10_14/0.06)]",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[12px] font-medium">
                        {offer.driver}
                        <span className="ml-2 font-bold">{offer.price}</span>
                      </p>
                      <span
                        className={cx(
                          "rounded-full px-1.5 py-px text-[8.5px] font-bold uppercase",
                          picked
                            ? "bg-white text-[#950706]"
                            : offer.kind === "accept"
                              ? "bg-[#0a0a0e]/8 text-[#0a0a0e]/70"
                              : "bg-[#950706]/10 text-[#950706]",
                        )}
                      >
                        {picked ? "Agreed" : offer.kind === "accept" ? "Accepts" : "Counter"}
                      </span>
                    </div>
                    <div
                      className={cx(
                        "mt-0.5 flex justify-between text-[9.5px]",
                        picked ? "text-white/80" : "text-[#0a0a0e]/55",
                      )}
                    >
                      <span>
                        {offer.car} · ★ {offer.rating}
                      </span>
                      <span>{offer.plate}</span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto grid grid-cols-2 gap-2">
              <span className="rounded-full bg-[#0a0a0e] py-2.5 text-center text-[11.5px] text-white">Bid Now</span>
              <span
                className={cx(
                  "rounded-full bg-[#950706] py-2.5 text-center text-[11.5px] text-white transition-shadow",
                  chosen && "shadow-[0_0_0_3px_rgb(149_7_6/0.25)]",
                )}
              >
                Book Ride
              </span>
            </div>
          </div>
        </PhoneFrame>
        <span className="absolute -top-3 -right-4 rotate-6 rounded-full border border-white/15 bg-night-700 px-3 py-1.5 text-[11px] leading-4 font-extrabold tracking-[0.06em] text-white/80 uppercase shadow-[0_8px_20px_rgb(0_0_0/0.4)] sm:-right-8">
          App preview
        </span>
      </div>
      <figcaption className="sr-only">
        Example of the Travelo app: in {market.country}, a passenger offers {market.fare} from {market.from} to{" "}
        {market.to}. One driver accepts that fare and two send counter-offers. The passenger picks a driver and the
        price is agreed before the trip.
      </figcaption>
    </figure>
  );
}
