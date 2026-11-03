import type { ReactNode } from "react";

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
      <h1 className="text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl lg:text-[76px]">
        {children}
      </h1>
      {lead ? (
        <p className="mx-auto mt-6 max-w-[680px] text-lg leading-relaxed text-pretty text-white/70 sm:text-xl">
          {lead}
        </p>
      ) : null}
    </header>
  );
}

/** Large section heading ("Who We Are", "Our Mission"...). */
export function BigHeading({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2
      id={id}
      className={cx(
        "scroll-mt-28 text-center text-[32px] leading-[1.1] font-extrabold tracking-[-0.025em] text-balance sm:text-5xl lg:text-[60px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** Brand-red, uppercase kicker above body copy. */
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
        "text-sm leading-6 font-extrabold tracking-[0.08em] text-brand uppercase sm:text-[15px]",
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
        "mx-auto max-w-[720px] px-5 text-[17px] leading-[1.75] text-white/80 max-sm:text-left! sm:px-0 sm:text-lg [&>*+*]:mt-6",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Block({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cx("reveal mt-20 first:mt-0 sm:mt-28", className)}>{children}</section>;
}

/** Closing call-to-action shared by the long-form pages, with a floating "coming soon" badge. */
export function ClosingCta({
  heading,
  action,
  className,
  buttonClassName,
}: {
  heading: ReactNode;
  /** Replaces the default "App Coming Soon" button. */
  action?: ReactNode;
  className?: string;
  buttonClassName?: string;
}) {
  return (
    <>
      <section className={cx("reveal mt-16 flex flex-col items-center px-5 text-center", className)}>
        {heading}
        {action ?? <DownloadAppButton className={cx("mt-14", buttonClassName)} />}
      </section>
      <p className="fixed bottom-5 left-5 z-40 hidden items-center gap-2 rounded-full border border-brand/35 bg-night-800/90 py-1.5 pr-4 pl-1.5 text-xs leading-4 font-semibold shadow-[0_8px_30px_rgb(0_0_0/0.5)] backdrop-blur-md lg:inline-flex">
        <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-extrabold tracking-[0.06em] text-night-900 uppercase">
          Coming soon
        </span>
        Fare bidding in the UK · Malta · Pakistan
      </p>
    </>
  );
}
