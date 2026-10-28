import { ArrowLabel, Button, DownloadAppButton, Pill } from "@/components/ui";
import { nav } from "@/lib/site";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-maroon py-24 lg:py-28">
      <span
        aria-hidden="true"
        className="absolute -top-24 -left-24 size-96 rounded-full bg-maroon-deep opacity-20 blur-[70px]"
      />
      <span
        aria-hidden="true"
        className="absolute top-[343px] -right-24 size-96 rounded-full bg-maroon-deep opacity-20 blur-[70px]"
      />
      <div className="reveal relative mx-auto flex max-w-[896px] flex-col items-center px-6 text-center">
        <Pill tone="white">Get Started Today</Pill>
        <h2
          id="cta-title"
          className="mt-6 text-[44px] leading-[1.04] font-extrabold text-balance sm:text-6xl lg:text-[76px]"
        >
          Ready to Travel
          <br />
          Smarter?
        </h2>
        <p className="mt-6 max-w-[672px] text-lg leading-relaxed text-white/65 sm:text-xl">
          Join thousands of passengers and drivers already using Travelo across the UK, Malta, and Pakistan. Download
          the app today and take control.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <DownloadAppButton variant="white" size="lg" />
          <Button href={nav.driver.href} variant="whiteOutline" size="lg">
            <ArrowLabel>Join as a Driver</ArrowLabel>
          </Button>
        </div>
      </div>
    </section>
  );
}
