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
    "Travelo is a passenger bidding taxi and private hire app, coming soon to the UK, Malta and Pakistan. Propose your own fare and agree the price with your driver before you travel.",
  locale: "en_GB",
  themeColor: "#0c0c0c",
  brandColor: "#6b0f1a",
  contact: {
    // Email addresses and routing live in src/lib/contact.ts (from the client's email brief).
    // The client asked for no phone number or registered address on the site for now.
    location: "Wirral, United Kingdom",
  },
  regions: ["UK", "Malta", "Pakistan"] as const,
  legal: {
    // TODO: the date the client publishes the policies, e.g. "1 December 2026".
    // Fills every "[To be inserted]" placeholder in the Privacy Policy and Terms.
    effectiveDate: undefined as string | undefined,
  },
  // The apps are not public yet, so the store badges show "Coming Soon". Add the listing URLs when the client sends them.
  appStoreUrl: undefined as string | undefined,
  playStoreUrl: undefined as string | undefined,
  // Official profiles from the client (tracking parameters removed). Profiles without a URL are hidden.
  social: [
    { network: "facebook", name: "Facebook", href: "https://www.facebook.com/profile.php?id=100089640798209" },
    { network: "instagram", name: "Instagram", href: "https://www.instagram.com/travelo_taxi/" },
    { network: "tiktok", name: "TikTok", href: "https://www.tiktok.com/@travelo.services" },
  ] as { network: "facebook" | "instagram" | "tiktok"; name: string; href?: string }[],
} as const;

export const nav = {
  primary: [
    { label: "Home", href: "/" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Contact Us", href: "/contact" },
  ],
  driver: { label: "Become a Driver", href: "/become-a-driver" },
  download: { label: "App Coming Soon", href: "/#download" },
} as const;

export type FooterLink = { label: string; href: string };

// Only completed pages, as agreed with the client.
export const footerColumns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
];

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
