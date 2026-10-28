// Single source of truth for brand, contact and link details.
// Placeholder values are marked TODO and should be confirmed with the client before launch.

export const site = {
  name: "Travelo Services",
  shortName: "Travelo",
  // The legal documents name the company "Travelo Services" (no "Ltd"); confirm before adding a company suffix.
  legalName: "Travelo Services",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://traveloservices.com").replace(/\/$/, ""),
  tagline: "Choose your ride. Choose your price.",
  description:
    "Travelo is the UK's first passenger bidding taxi and private hire app. Compare real offers from nearby drivers, choose your price and travel across the UK, Malta and Pakistan.",
  locale: "en_GB",
  themeColor: "#0c0c0c",
  brandColor: "#6b0f1a",
  contact: {
    // Shown on the Contact page in the Figma design.
    email: "traveloservices1@gmail.com",
    // Shown in the footer in the Figma design.
    footerEmail: "hello@traveloservices.com",
    phone: "0151 650 0000",
    phoneE164: "+441516500000",
    supportHours: "8am to 8pm",
    address: {
      postalCode: "CH49 4XL",
      country: "United Kingdom",
      countryCode: "GB",
    },
  },
  regions: ["United Kingdom", "Malta", "Pakistan"] as const,
  legal: {
    // TODO: the date the client publishes the policies, e.g. "1 December 2026".
    // Fills every "[To be inserted]" placeholder in the Privacy Policy and Terms.
    effectiveDate: undefined as string | undefined,
  },
  // TODO: replace with the real store listings once the apps are published.
  appStoreUrl: "https://apps.apple.com/",
  playStoreUrl: "https://play.google.com/store/apps",
  // TODO: add real profile URLs. Profiles without a URL are hidden; the row disappears if none are set.
  social: [
    { network: "x", name: "X (Twitter)", href: undefined },
    { network: "facebook", name: "Facebook", href: undefined },
    { network: "linkedin", name: "LinkedIn", href: undefined },
    { network: "instagram", name: "Instagram", href: undefined },
  ] as { network: "x" | "facebook" | "linkedin" | "instagram"; name: string; href?: string }[],
} as const;

export const nav = {
  primary: [
    { label: "Home", href: "/" },
    { label: "Contact Us", href: "/contact" },
  ],
  driver: { label: "Become a Driver", href: "/become-a-driver" },
  download: { label: "Download App", href: "/#download" },
} as const;

export type FooterLink = { label: string; href?: string };

// Links without an href have no page yet; they render as plain text so the site has no dead links.
export const footerColumns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers" },
      { label: "Press & Media" },
      { label: "Blog" },
      { label: "Investors" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Passenger App", href: "/#download" },
      { label: "Driver App", href: "/become-a-driver" },
      { label: "Business Travel", href: "/services#corporate-accounts" },
      { label: "Airport Transfers", href: "/services#airport-transfers" },
      { label: "Long Distance", href: "/services#multi-stop-journeys" },
      { label: "Contact Us", href: "/contact" },
      { label: "Services+", href: "/services" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Centre", href: "/contact" },
      { label: "Safety & Trust", href: "/about#why-choose-travelo" },
      { label: "Community Guidelines", href: "/terms-and-conditions" },
      { label: "Driver Support", href: "/become-a-driver" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
