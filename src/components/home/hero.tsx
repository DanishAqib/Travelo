import Image from "next/image";

import phoneHero from "@/assets/phone-hero.png";
import { Accent, ArrowLabel, Button, DownloadAppButton, enterStep, PhoneMockup, Pill } from "@/components/ui";
import { nav } from "@/lib/site";

const stats = [
  { value: "3", label: "Countries" },
  { value: "10,000+", label: "Active Drivers" },
  { value: "4.9 ★", label: "App Rating" },
];

export function LiveBadge({ className }: { className?: string }) {
  return (
    <Pill className={`gap-2.5 px-4 py-2 text-xs leading-4 font-bold tracking-normal normal-case ${className ?? ""}`}>
      <span aria-hidden="true" className="relative flex size-1.5">
        <span className="absolute -inset-[3px] rounded-full bg-coral/10 motion-safe:animate-ping" />
        <span className="relative size-1.5 rounded-full bg-coral" />
      </span>
      Now live across UK · Malta · Pakistan
    </Pill>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-night-800 bg-[radial-gradient(853px_871px_at_80%_50%,rgb(107_15_26/0.19)_0%,transparent_65%)]"
    >
      <span
        aria-hidden="true"
        className="absolute top-[79px] left-[39px] hidden size-2.5 rounded-full bg-maroon/70 lg:block"
      />
      <div className="container-site pt-28 pb-20 lg:pt-[112px]">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,672px)_268px] lg:justify-between lg:gap-10">
          <div>
            <div className="enter">
              <LiveBadge />
            </div>
            <h1
              id="hero-title"
              style={enterStep(1)}
              className="enter mt-8 text-[52px] leading-[1.04] font-extrabold tracking-[-0.025em] sm:text-[68px] lg:text-[82px]"
            >
              Travel with
              <br />
              <Accent>Travelo</Accent>
            </h1>
            <p
              style={enterStep(2)}
              className="enter mt-6 max-w-[520px] text-[17px] leading-relaxed text-white/55 sm:text-[19px]"
            >
              A smarter way to travel. Connect with drivers, compare real offers, and choose the journey that works best
              for you.
            </p>
            <div style={enterStep(3)} className="enter mt-10 flex flex-wrap gap-4">
              <DownloadAppButton />
              <Button href={nav.driver.href} variant="ghost" className="gap-2">
                <ArrowLabel>Become a Driver</ArrowLabel>
              </Button>
            </div>
            <dl
              style={enterStep(4)}
              className="enter mt-14 flex flex-wrap gap-x-10 gap-y-6 border-t border-white/7 pt-10"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="pt-0.5 text-xs leading-4 font-semibold tracking-[0.025em] text-white/30">
                    {stat.label}
                  </dt>
                  <dd className="text-2xl leading-8 font-extrabold">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <PhoneMockup
            src={phoneHero}
            alt="Travelo app home screen showing pickup and destination search with Book Now and Pre-Booking options"
            preload
            className="enter-phone lg:-mt-[14px]"
          />
        </div>

        <div className="mt-20 grid items-center gap-10 border-t border-white/5 pt-16 lg:grid-cols-[minmax(0,516px)_620px] lg:justify-between lg:gap-20">
          <div className="reveal">
            <Pill className="px-3 text-[11px] leading-[16.5px] font-bold tracking-[0.1em]">Global Coverage</Pill>
            <h2 className="mt-6 text-[32px] leading-[1.25] font-extrabold sm:text-[42px]">
              Connecting communities across the <Accent>UK, Malta &amp; Pakistan</Accent>
            </h2>
            <p className="mt-5 max-w-[448px] text-base leading-relaxed text-white/50">
              Reliable transport solutions built to bring people closer. Experience seamless travel with consistent
              premium quality, no matter where you are.
            </p>
          </div>
          <div className="relative aspect-[620/282] w-full">
            <Image
              src="/images/coverage-map.svg"
              alt="Map of Travelo coverage highlighting the United Kingdom, Malta and Pakistan"
              width={940}
              height={536}
              unoptimized
              loading="eager"
              className="absolute top-1/2 left-1/2 w-[151.6%] max-w-none -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
