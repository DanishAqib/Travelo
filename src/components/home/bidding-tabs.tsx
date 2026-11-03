"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

import { CarIcon, UserIcon } from "@/components/icons";
import { cx } from "@/components/ui";

const audiences = [
  {
    key: "passengers",
    label: "For passengers",
    icon: UserIcon,
    steps: [
      { title: "Enter your journey", body: "Add your pickup point and destination, just like any taxi app." },
      { title: "Propose your fare", body: "Suggest the price you would like to pay. You stay in control." },
      { title: "Compare driver offers", body: "Nearby drivers accept your fare or send a counter-offer." },
      { title: "Choose and travel", body: "Pick by price, rating or arrival time. The price is agreed before you go." },
    ],
  },
  {
    key: "drivers",
    label: "For drivers",
    icon: CarIcon,
    steps: [
      { title: "See nearby requests", body: "View journeys near you with the fare each passenger has offered." },
      { title: "Accept or counter", body: "Take the offered fare, or send the price that works for you." },
      { title: "Get chosen", body: "When the passenger picks your offer, the job is confirmed at that price." },
      { title: "Drive on your terms", body: "You decide which journeys to take and what to charge." },
    ],
  },
] as const;

export function BiddingTabs() {
  const id = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = (active + (event.key === "ArrowRight" ? 1 : -1) + audiences.length) % audiences.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Who is it for"
        onKeyDown={onKeyDown}
        className="inline-flex w-full rounded-full border border-white/10 bg-night-700 p-1 sm:w-auto"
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
              onClick={() => setActive(index)}
              className={cx(
                "flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors sm:flex-none",
                selected
                  ? "bg-maroon text-white shadow-[0_4px_20px_rgb(107_15_26/0.45)]"
                  : "text-white/65 hover:text-white",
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
          {audience.steps.map((step, stepIndex) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-2xl border border-white/8 bg-night-700 p-5 sm:flex-col sm:gap-3 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-maroon text-sm font-extrabold"
              >
                {stepIndex + 1}
              </span>
              <div>
                <h3 className="text-base leading-6 font-bold">
                  <span className="sr-only">Step {stepIndex + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-white/65">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      ))}
    </div>
  );
}
