import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

import { twMerge } from "tailwind-merge";

import { GooglePlayLogo } from "@/components/brand-icons";
import { AppleIcon, ArrowRightIcon, CheckIcon, ListCheckIcon } from "@/components/icons";
import { nav, site } from "@/lib/site";

export function cx(...classes: (string | false | null | undefined)[]) {
  return twMerge(classes.filter(Boolean).join(" "));
}

/* --------------------------------------------------------------- Animation */

/** Position of an item in a revealed grid row; staggers the scroll reveal (see `.reveal`). */
export const stagger = (index: number) => ({ "--i": index }) as CSSProperties;

/** Step in the hero entrance sequence (see `.enter`). */
export const enterStep = (step: number) => ({ "--d": step }) as CSSProperties;

/* ------------------------------------------------------------------ Buttons */

const buttonVariants = {
  primary: "bg-maroon text-white shadow-[0_8px_36px_rgb(107_15_26/0.33)] hover:bg-[#7d1220]",
  ghost: "border border-white/22 text-white hover:border-white/40 hover:bg-white/5",
  solid: "bg-maroon text-white hover:bg-[#7d1220]",
  outline: "border border-white/18 text-white hover:border-white/40 hover:bg-white/5",
  white:
    "bg-white text-maroon shadow-[0_8px_10px_-6px_rgb(0_0_0/0.1),0_20px_25px_-5px_rgb(0_0_0/0.1)] hover:bg-white/90",
  whiteOutline: "border-2 border-white/40 text-white hover:border-white/70 hover:bg-white/5",
} as const;

const buttonSizes = {
  sm: "gap-2 px-5 py-2.5 text-sm leading-5 font-bold",
  md: "gap-2.5 px-7 py-4 text-[15px] leading-[22.5px] font-bold",
  lg: "gap-3 px-8 py-4 text-base leading-6 font-extrabold",
} as const;

type ButtonProps = {
  href: string;
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function Button({ href, variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  const classes = cx(
    "group inline-flex shrink-0 items-center justify-center rounded-full whitespace-nowrap transition-[background-color,border-color,color,scale] duration-200 active:scale-[0.98]",
    buttonSizes[size],
    buttonVariants[variant],
    className,
  );
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

/** Points to the app section. The apps are not public yet, so it reads "App Coming Soon" by default. */
export function DownloadAppButton({
  variant = "primary",
  size = "md",
  label = nav.download.label,
  className,
}: {
  variant?: "primary" | "white";
  size?: "md" | "lg";
  label?: string;
  className?: string;
}) {
  return (
    <Button href={nav.download.href} variant={variant} size={size} className={className}>
      {label}
    </Button>
  );
}

export function ArrowLabel({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </>
  );
}

const stores = [
  { name: "App Store", action: "Download on the", href: site.appStoreUrl, Logo: AppleIcon, logoClass: "size-7" },
  { name: "Google Play", action: "Get it on", href: site.playStoreUrl, Logo: GooglePlayLogo, logoClass: "size-6" },
];

/** Store badges; a store without a listing URL shows "Coming soon" and is not a link. */
export function StoreButtons({ className }: { className?: string }) {
  const base = "inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 text-ink-soft";
  return (
    <ul className={cx("flex flex-wrap gap-4", className)}>
      {stores.map(({ name, action, href, Logo, logoClass }) => {
        const content = (
          <>
            <Logo className={logoClass} />
            <span className="flex flex-col">
              <span className="text-[10px] leading-[10px] font-semibold text-store">
                {href ? action : "Coming soon to"}
              </span>
              <span className="text-sm leading-[17.5px] font-extrabold">{name}</span>
            </span>
          </>
        );
        return (
          <li key={name}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cx(
                  base,
                  "shadow-[0_8px_30px_rgb(255_255_255/0.12)] transition-transform duration-200 hover:-translate-y-0.5",
                )}
              >
                {content}
              </a>
            ) : (
              <span className={cx(base, "opacity-80")}>{content}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* -------------------------------------------------------------- Typography */

export function Pill({
  tone = "dark",
  className,
  children,
}: {
  tone?: "dark" | "light" | "white";
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cx(
        "pill",
        tone === "dark" && "pill-dark",
        tone === "light" && "pill-light",
        tone === "white" && "bg-white/15 text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Centered pill + heading + lead paragraph used to open most sections. */
export function SectionIntro({
  id,
  pill,
  pillTone = "dark",
  title,
  lead,
  tone = "dark",
  as: Heading = "h2",
  className,
  leadClassName,
}: {
  id?: string;
  pill: ReactNode;
  pillTone?: "dark" | "light" | "white";
  title: ReactNode;
  lead?: ReactNode;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
  leadClassName?: string;
}) {
  return (
    <div className={cx("reveal flex flex-col items-center text-center", className)}>
      <Pill tone={pillTone}>{pill}</Pill>
      <Heading id={id} className={cx("heading-xl mt-5 text-balance", tone === "light" ? "text-ink" : "text-white")}>
        {title}
      </Heading>
      {lead ? (
        <p
          className={cx(
            "lead mt-4 max-w-[672px] text-pretty",
            tone === "light" ? "text-steel" : "text-white/65",
            leadClassName,
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** Highlighted words in a heading: brand red on dark sections, maroon on light ones (both pass WCAG AA). */
export function Accent({
  tone = "dark",
  children,
  className,
}: {
  tone?: "dark" | "light";
  children: ReactNode;
  className?: string;
}) {
  return <span className={cx(tone === "light" ? "text-maroon" : "text-brand", className)}>{children}</span>;
}

/* ------------------------------------------------------------------ Pieces */

/** Rounded square that holds an icon (feature cards, steps, contact cards). */
export function IconTile({ className, children }: { className?: string; children: ReactNode }) {
  return <span className={cx("inline-flex shrink-0 items-center justify-center", className)}>{children}</span>;
}

const checkTones = {
  maroon: "bg-maroon text-white",
  soft: "bg-maroon/9 text-maroon",
} as const;

export function CheckList({
  items,
  tone = "maroon",
  className,
  itemClassName,
}: {
  items: string[];
  tone?: keyof typeof checkTones;
  className?: string;
  itemClassName?: string;
}) {
  return (
    <ul className={cx("flex flex-col gap-3", className)}>
      {items.map((item) => (
        <li key={item} className={cx("flex items-start gap-3", itemClassName)}>
          <span
            aria-hidden="true"
            className={cx("mt-[3px] flex size-5 shrink-0 items-center justify-center rounded-full", checkTones[tone])}
          >
            <ListCheckIcon className="size-[7px] overflow-visible" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export { CheckIcon };

/** iPhone frame with the exported app screen, glow and shadow recreated in CSS. */
export function PhoneMockup({
  src,
  alt,
  glow = 0.3,
  preload = false,
  className,
}: {
  src: StaticImageData;
  alt: string;
  glow?: number;
  preload?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("relative mx-auto w-[268px] shrink-0", className)}>
      <div
        aria-hidden="true"
        className="absolute -inset-x-10 -inset-y-10 rounded-full bg-maroon blur-[64px]"
        style={{ opacity: glow }}
      />
      <Image
        src={src}
        alt={alt}
        width={268}
        height={Math.round((src.height / src.width) * 268)}
        sizes="268px"
        preload={preload}
        placeholder="empty"
        className="relative h-auto w-full rounded-[40px] shadow-[0_0_0_2px_rgb(255_255_255/0.12),0_50px_100px_rgb(0_0_0/0.8)] sm:rounded-[51px]"
      />
    </div>
  );
}

/** CSS phone bezel for live app screens (exported Figma screens or HTML mock-ups), 375×812 aspect. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("relative mx-auto w-[268px] shrink-0", className)}>
      <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-maroon opacity-30 blur-[64px]" />
      <div className="relative rounded-[46px] bg-[#0a0a0e] p-[9px] shadow-[0_0_0_1.5px_rgb(255_255_255/0.14),0_50px_100px_rgb(0_0_0/0.8)]">
        <div className="relative aspect-[375/812] overflow-hidden rounded-[37px] bg-white">
          {children}
          <span
            aria-hidden="true"
            className="absolute top-[7px] left-1/2 h-[22px] w-[78px] -translate-x-1/2 rounded-full bg-[#0a0a0e]"
          />
        </div>
      </div>
    </div>
  );
}
