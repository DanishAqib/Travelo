"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

import d1 from "@/assets/app/d1-requests.png";
import d2 from "@/assets/app/d2-ride-details.png";
import d3 from "@/assets/app/d3-to-pickup.png";
import d4 from "@/assets/app/d4-arrived.png";
import p1 from "@/assets/app/p1-home.png";
import p2 from "@/assets/app/p2-bid.png";
import p3 from "@/assets/app/p3-offers.png";
import p4 from "@/assets/app/p4-on-the-way.png";
import { CarIcon, UserIcon } from "@/components/icons";
import { cx, PhoneFrame } from "@/components/ui";

type Step = { title: string; body: string; screen: StaticImageData; alt: string };

const audiences: { key: string; label: string; icon: typeof UserIcon; steps: Step[] }[] = [
  {
    key: "passengers",
    label: "For passengers",
    icon: UserIcon,
    steps: [
      {
        title: "Enter your journey",
        body: "Add your pickup point and destination, just like any taxi app.",
        screen: p1,
        alt: "Travelo passenger home screen with pickup and destination fields",
      },
      {
        title: "Propose your fare",
        body: "Suggest the price you would like to pay. You stay in control.",
        screen: p2,
        alt: "Bidding screen where the passenger enters a fare of £18.00",
      },
      {
        title: "Compare driver offers",
        body: "Nearby drivers accept your fare or send a counter-offer.",
        screen: p3,
        alt: "Driver Offerings screen listing five drivers with their prices",
      },
      {
        title: "Choose and travel",
        body: "Pick by price, rating or arrival time. The price is agreed before you go.",
        screen: p4,
        alt: "Screen showing the driver on the way with the agreed £18.00 fare",
      },
    ],
  },
  {
    key: "drivers",
    label: "For drivers",
    icon: CarIcon,
    steps: [
      {
        title: "See nearby requests",
        body: "View journeys near you with the fare each passenger has offered.",
        screen: d1,
        alt: "Driver home screen listing nearby ride requests with offered fares",
      },
      {
        title: "Accept or counter",
        body: "Take the offered fare, or tap Bid Now to send the price that works for you.",
        screen: d2,
        alt: "Ride details screen with Cancel and Bid Now buttons",
      },
      {
        title: "Get chosen",
        body: "When the passenger picks your offer, the job is confirmed at that price.",
        screen: d3,
        alt: "Driver navigation screen arriving at the pickup in 4 minutes 55 seconds",
      },
      {
        title: "Drive on your terms",
        body: "You decide which journeys to take and what to charge.",
        screen: d4,
        alt: "Driver screen confirming arrival at the pickup point",
      },
    ],
  },
];

const AUTOPLAY_MS = 4000;

export function BiddingTabs() {
  const id = useId();
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Walk through the steps while the section is on screen, until the visitor picks one.
  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(() => setStep((current) => (current + 1) % 4), AUTOPLAY_MS);
    });
    if (root.current) observer.observe(root.current);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [autoplay]);

  function selectTab(index: number) {
    setActive(index);
    setStep(0);
    setAutoplay(false);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = (active + (event.key === "ArrowRight" ? 1 : -1) + audiences.length) % audiences.length;
    selectTab(next);
    tabs.current[next]?.focus();
  }

  return (
    <div ref={root} className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_268px] lg:gap-16">
      <div>
        <div
          role="tablist"
          aria-label="Who is it for"
          onKeyDown={onKeyDown}
          className="inline-flex w-full rounded-full border border-line bg-mist p-1 sm:w-auto"
        >
          {audiences.map((audience, index) => {
            const Icon = audience.icon;
            const selected = index === active;
            return (
              <button
                key={audience.key}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${audience.key}`}
                aria-selected={selected}
                aria-controls={`${id}-panel-${audience.key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(index)}
                className={cx(
                  "flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-bold transition-colors sm:flex-none sm:px-5",
                  selected ? "bg-maroon text-white" : "text-ink hover:text-maroon",
                )}
              >
                <Icon className="size-4" />
                {audience.label}
              </button>
            );
          })}
        </div>

        {audiences.map((audience, index) => (
          <ol
            key={audience.key}
            role="tabpanel"
            id={`${id}-panel-${audience.key}`}
            aria-labelledby={`${id}-tab-${audience.key}`}
            hidden={index !== active}
            className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4"
          >
            {audience.steps.map((item, stepIndex) => {
              const current = stepIndex === step;
              return (
                <li key={item.title}>
                  <button
                    type="button"
                    aria-pressed={current}
                    onClick={() => {
                      setStep(stepIndex);
                      setAutoplay(false);
                    }}
                    className={cx(
                      "flex h-full w-full gap-4 rounded-2xl border p-5 text-left transition-colors sm:flex-col sm:gap-3 sm:p-6",
                      current ? "surface-maroon border-maroon" : "border-line bg-mist text-ink hover:border-maroon",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cx(
                        "flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition-colors",
                        current ? "bg-white text-maroon" : "bg-maroon text-white",
                      )}
                    >
                      {stepIndex + 1}
                    </span>
                    <span>
                      <span className="block text-[17px] leading-6 font-bold">
                        <span className="sr-only">Step {stepIndex + 1}: </span>
                        {item.title}
                      </span>
                      <span
                        className={cx("mt-1 block text-[15px] leading-relaxed", current ? "text-white" : "text-slate")}
                      >
                        {item.body}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        ))}
      </div>

      <PhoneFrame tone="light" className="order-first w-[240px] sm:w-[268px] lg:order-none">
        {audiences.map((audience, index) =>
          audience.steps.map((item, stepIndex) => {
            const shown = index === active && stepIndex === step;
            return (
              <Image
                key={`${audience.key}-${stepIndex}`}
                src={item.screen}
                alt={shown ? item.alt : ""}
                aria-hidden={!shown}
                sizes="(min-width: 640px) 250px, 222px"
                placeholder="blur"
                className={cx(
                  "absolute inset-0 size-full object-cover transition-opacity duration-500",
                  shown ? "opacity-100" : "opacity-0",
                )}
              />
            );
          }),
        )}
      </PhoneFrame>
    </div>
  );
}
