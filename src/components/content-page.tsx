import type { ReactNode } from "react";

import { cx, DownloadAppButton } from "@/components/ui";

/** Long-form layout used by the About, Become a Driver and Services pages: black title, then light reading bands. */
export function ContentPage({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("bg-white text-ink", className)}>{children}</div>;
}

/** Black band that opens every long-form page, with the header sitting on top of it. */
export function PageHeader({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <header
      className={cx(
        "bg-night-800 bg-[radial-gradient(60%_90%_at_50%_0%,rgb(107_15_26/0.3)_0%,transparent_70%)] pt-32 pb-14 text-white sm:pb-20 lg:pt-[130px]",
        className,
      )}
    >
      <div className="reveal mx-auto max-w-[1240px] px-5 text-center sm:px-8">{children}</div>
    </header>
  );
}

export function PageTitle({ children, lead }: { children: ReactNode; lead?: ReactNode }) {
  return (
    <PageHeader>
      <h1 className="text-[40px] leading-[1.15] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl lg:text-[76px]">
        {children}
      </h1>
      {lead ? (
        <p className="mx-auto mt-6 max-w-[680px] text-lg leading-relaxed font-medium text-pretty text-white/90 sm:text-xl">
          {lead}
        </p>
      ) : null}
    </PageHeader>
  );
}

/** Large section heading ("Who We Are", "Our Mission"...). Takes its colour from the surrounding band. */
export function BigHeading({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2
      id={id}
      className={cx(
        "scroll-mt-28 text-center text-[32px] leading-[1.15] font-extrabold tracking-[-0.025em] text-balance max-sm:text-left sm:text-5xl lg:text-[60px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** Uppercase kicker above body copy: maroon on light bands, white on black ones. */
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
        "text-[15px] leading-6 font-extrabold tracking-[0.06em] text-maroon uppercase in-data-[tone=dark]:text-white sm:text-base",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** 720px column of body copy. */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "mx-auto max-w-[720px] text-[17px] leading-[1.7] font-medium text-slate in-data-[tone=dark]:text-white/90 max-sm:text-left! sm:text-lg [&>*+*]:mt-6",
        className,
      )}
    >
      {children}
    </div>
  );
}

const blockTones = {
  white: "bg-white text-ink",
  mist: "bg-mist text-ink",
  dark: "bg-night-800 text-white",
} as const;

/** Full-width band of a long-form page. */
export function Block({
  tone = "white",
  children,
  className,
}: {
  tone?: keyof typeof blockTones;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section data-tone={tone} className={cx("py-14 sm:py-24", blockTones[tone], className)}>
      <div className="reveal mx-auto max-w-narrow px-5 sm:px-8">{children}</div>
    </section>
  );
}

/** Closing call-to-action shared by the long-form pages, with a floating "coming soon" badge. */
export function ClosingCta({
  heading,
  action,
  className,
}: {
  heading: ReactNode;
  /** Replaces the default "Get the App" button. */
  action?: ReactNode;
  className?: string;
}) {
  return (
    <>
      <section className={cx("bg-maroon px-5 py-16 text-center text-white sm:py-24", className)}>
        <div className="reveal mx-auto flex max-w-[800px] flex-col items-center">
          {heading}
          {action ?? <DownloadAppButton variant="white" className="mt-10" />}
        </div>
      </section>
      <p className="fixed bottom-5 left-5 z-40 hidden items-center gap-2 rounded-full bg-night-800 py-1.5 pr-4 pl-1.5 text-sm leading-5 font-semibold text-white shadow-[0_8px_30px_rgb(0_0_0/0.4)] lg:inline-flex">
        <span className="rounded-full bg-maroon px-2.5 py-0.5 text-xs font-bold tracking-[0.04em] uppercase">
          Coming soon
        </span>
        Fare bidding in the UK · Malta · Pakistan
      </p>
    </>
  );
}
