import type { ComponentType, SVGProps } from "react";

import phoneDriverOffers from "@/assets/phone-driver-offers.png";
import {
  CircleCheckIcon,
  ListChecksIcon,
  MapPinIcon,
  MessageSquareTextIcon,
  StarIcon,
  StarOutlineIcon,
} from "@/components/icons";
import { Accent, cx, PhoneMockup, Pill, stagger } from "@/components/ui";

type Step = {
  number: string;
  title: string;
  body: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  badge?: string;
  highlight?: boolean;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Enter Your Journey",
    body: "Add your pickup and destination. Travelo instantly alerts all nearby available drivers in real time.",
    icon: MapPinIcon,
  },
  {
    number: "02",
    title: "Receive Multiple Offers",
    body: "Multiple drivers each submit their own competitive bid with their price and ETA — something no other UK app offers passengers.",
    icon: MessageSquareTextIcon,
    badge: "UK First",
    highlight: true,
  },
  {
    number: "03",
    title: "Compare & Negotiate",
    body: "Review bids side by side. Counter-offer for a better deal. You hold the power — not an algorithm.",
    icon: ListChecksIcon,
    badge: "Your Power",
    highlight: true,
  },
  {
    number: "04",
    title: "Confirm & Travel",
    body: "Accept your preferred offer, track your driver live on the map, and travel with complete confidence.",
    icon: CircleCheckIcon,
  },
];

const highlights = [
  { value: "Up to 40%", label: "Average saving" },
  { value: "3 sec", label: "Avg. bid time" },
  { value: "10K+", label: "Active drivers" },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="relative overflow-hidden bg-night-900 bg-[radial-gradient(1395px_786px_at_50%_0%,rgb(107_15_26/0.133)_0%,transparent_60%)] py-24 lg:py-32"
    >
      <div className="container-site">
        <div className="reveal flex flex-col items-center text-center">
          <Pill className="gap-2.5 px-5 py-2.5 tracking-[0.1em]">
            <StarIcon className="size-3.5" />
            UK Innovation · Industry First
          </Pill>
          <h2
            id="how-it-works-title"
            className="mt-7 max-w-[776px] text-[40px] leading-[1.04] font-extrabold tracking-[-0.025em] text-balance sm:text-[56px] lg:text-[68px]"
          >
            The first-ever innovative <Accent>bidding system</Accent> in the UK
          </h2>
          <p className="mt-6 max-w-[672px] text-lg leading-relaxed text-pretty text-white/48 sm:text-xl">
            No fixed fares. No algorithm deciding your price. Just real drivers competing for your journey — so you
            always win.
          </p>
          <div className="mt-10 flex items-center gap-5" aria-hidden="true">
            <span className="h-px w-20 bg-white/7" />
            <span className="text-[10px] leading-[15px] font-extrabold tracking-[0.2em] text-white/20 uppercase">
              Four simple steps
            </span>
            <span className="h-px w-20 bg-white/7" />
          </div>
        </div>

        <div className="mt-20 grid items-center gap-16 lg:grid-cols-[minmax(0,868px)_268px] lg:justify-between lg:gap-10">
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li key={step.number} className="reveal" style={stagger(index % 2)}>
                <StepCard step={step} />
              </li>
            ))}
          </ol>
          <PhoneMockup
            src={phoneDriverOffers}
            alt="Travelo app Driver Offerings screen listing competing bids from five drivers"
          />
        </div>

        <div className="reveal mt-12 flex flex-col gap-6 rounded-3xl border border-maroon/25 bg-[linear-gradient(135deg,#1a0c0f_0%,#0f0709_100%)] px-6 py-7 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex items-center gap-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-maroon shadow-[0_4px_20px_rgb(107_15_26/0.33)]">
              <StarOutlineIcon className="size-6 text-white" />
            </span>
            <div>
              <p className="text-base leading-5 font-extrabold">
                The UK&apos;s first passenger bidding system for taxi travel
              </p>
              <p className="mt-1 text-sm leading-5 text-white/35">
                Revolutionary. Transparent. Built to save you money on every journey.
              </p>
            </div>
          </div>
          <dl className="flex gap-8">
            {highlights.map((item) => (
              <div key={item.label} className="flex flex-col-reverse items-center text-center">
                <dt className="pt-0.5 text-xs leading-4 text-white/28">{item.label}</dt>
                <dd className="text-xl leading-7 font-extrabold whitespace-nowrap text-pink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function StepCard({ step }: { step: Step }) {
  const Icon = step.icon;
  return (
    <article
      className={cx(
        "lift flex h-full min-h-[286px] flex-col rounded-[28px] border p-6",
        step.highlight
          ? "surface-maroon border-maroon/40 shadow-[inset_0_1px_0_rgb(107_15_26/0.19),0_8px_40px_rgb(107_15_26/0.133)]"
          : "border-white/6 bg-night-700 shadow-[0_4px_20px_rgb(0_0_0/0.3)]",
      )}
    >
      <div className="flex items-center justify-between pb-4">
        <span
          aria-hidden="true"
          className={cx("text-[36px] leading-9 font-extrabold", step.highlight ? "text-maroon/44" : "text-white/6")}
        >
          {step.number}
        </span>
        {step.badge ? (
          <span className="rounded-full border border-maroon/31 bg-maroon/16 px-2.5 py-1.5 text-[9px] leading-[13.5px] font-extrabold tracking-[0.1em] text-pink uppercase">
            {step.badge}
          </span>
        ) : null}
      </div>
      <span
        className={cx(
          "flex size-12 items-center justify-center rounded-2xl",
          step.highlight ? "bg-maroon text-white shadow-[0_4px_20px_rgb(107_15_26/0.4)]" : "bg-white/6 text-white/45",
        )}
      >
        <Icon className="size-7" />
      </span>
      <h3
        className={cx("mt-4 text-base leading-[22px] font-extrabold", step.highlight ? "text-white" : "text-white/78")}
      >
        <span className="sr-only">Step {Number(step.number)}: </span>
        {step.title}
      </h3>
      <p className={cx("mt-2 text-xs leading-relaxed", step.highlight ? "text-white/52" : "text-white/28")}>
        {step.body}
      </p>
      {step.highlight ? (
        <p className="mt-auto flex items-center gap-2 border-t border-maroon/21 pt-4 text-[9px] leading-[13.5px] font-extrabold tracking-[0.1em] text-pink uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-maroon" />
          Unique to Travelo
        </p>
      ) : null}
    </article>
  );
}
