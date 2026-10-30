import type { ReactNode } from "react";

import { ComingSoonBadge } from "@/components/home/bidding-launch";
import { cx, DownloadAppButton } from "@/components/ui";

/** Dark long-form layout used by the About, Become a Driver and Services pages. */
export function ContentPage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("relative overflow-hidden bg-night-800 pt-32 pb-24 lg:pt-[130px]", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-[radial-gradient(60%_50%_at_50%_0%,rgb(107_15_26/0.12)_0%,transparent_70%)]"
      />
      <div className="relative">{children}</div>
    </div>
  );
}

export function PageTitle({ children, lead }: { children: ReactNode; lead?: ReactNode }) {
  return (
    <header className="reveal mx-auto max-w-[1240px] px-5 text-center sm:px-8">
      <h1 className="text-[44px] leading-[1.04] font-extrabold tracking-[-0.025em] text-balance sm:text-6xl lg:text-[82px]">
        {children}
      </h1>
      {lead ? (
        <p className="mx-auto mt-6 max-w-[720px] text-lg leading-[1.29] text-pretty text-white/55 sm:text-2xl">
          {lead}
        </p>
      ) : null}
    </header>
  );
}

/** Large underlined section heading ("Who We Are", "Our Mission"...). */
export function BigHeading({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2
      id={id}
      className={cx(
        "scroll-mt-28 text-center text-[40px] leading-[1.04] font-extrabold tracking-[-0.025em] text-balance underline decoration-[0.075em] underline-offset-[0.14em] sm:text-6xl lg:text-[82px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** Maroon, uppercase, underlined kicker above body copy. */
export function Kicker({
  children,
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  className?: string;
  as?: "p" | "h3";
}) {
  return (
    <Tag
      className={cx(
        "text-[17px] leading-[30.875px] font-extrabold text-maroon uppercase underline decoration-1 underline-offset-4 sm:text-[19px]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** 720px column of 19px body copy. */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "mx-auto max-w-[720px] px-5 text-[17px] leading-[30.875px] sm:px-0 sm:text-[19px] [&>*+*]:mt-[30.875px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Block({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cx("reveal mt-16 first:mt-0", className)}>{children}</section>;
}

/** Closing call-to-action shared by the long-form pages, with a floating "coming soon" badge. */
export function ClosingCta({
  heading,
  className,
  buttonClassName,
}: {
  heading: ReactNode;
  className?: string;
  buttonClassName?: string;
}) {
  return (
    <>
      <section className={cx("reveal mt-16 flex flex-col items-center px-5 text-center", className)}>
        {heading}
        <DownloadAppButton className={cx("mt-14", buttonClassName)} />
      </section>
      <ComingSoonBadge className="fixed bottom-5 left-5 z-40 hidden shadow-[0_8px_30px_rgb(0_0_0/0.5)] backdrop-blur-md lg:inline-flex">
        Coming soon · UK · Malta · Pakistan
      </ComingSoonBadge>
    </>
  );
}
