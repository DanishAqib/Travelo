import { cacheLife } from "next/cache";
import Link from "next/link";

import { FacebookLogo, GlobeIcon, InstagramLogo, MailLineIcon, TikTokLogo } from "@/components/brand-icons";
import { Logo } from "@/components/site-header";
import { inboxes, mailtoWithDetails } from "@/lib/contact";
import { footerColumns, site } from "@/lib/site";

const socialIcons = { facebook: FacebookLogo, instagram: InstagramLogo, tiktok: TikTokLogo };

const contacts = [
  { label: "General enquiries", inbox: "info" },
  { label: "Customer support", inbox: "support" },
  { label: "Driver enquiries", inbox: "drivers" },
] as const;

const linkClass = "block py-2 text-[15px] leading-5 text-white transition-colors hover:underline sm:inline sm:py-0";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  const profiles = site.social.filter((social) => social.href);
  return (
    <footer className="bg-night-950 pt-16 pb-8">
      <div className="container-site">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo className="w-fit" />
            <p className="mt-4 text-[15px] leading-relaxed font-medium text-white">Set your fare. Choose your ride.</p>
            <p className="mt-1 text-[15px] leading-relaxed text-white/90">Based in {site.contact.location}</p>
            {profiles.length > 0 ? (
              <ul className="flex gap-2.5 pt-5" aria-label="Social media">
                {profiles.map((social) => {
                  const Icon = socialIcons[social.network];
                  return (
                    <li key={social.network}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${site.name} on ${social.name}`}
                        className="flex size-11 items-center justify-center rounded-xl bg-white/12 text-white transition-colors hover:bg-maroon"
                      >
                        <Icon className="size-[18px]" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-base leading-6 font-extrabold">{column.title}</h2>
              <ul className="mt-3 flex flex-col text-sm leading-5 sm:mt-5 sm:gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="hidden lg:block">
            <h2 className="text-base leading-6 font-extrabold">Regions</h2>
            <p className="mt-5 text-[15px] leading-5 text-white">{site.regions.join(" · ")}</p>
            <ComingSoon className="mt-3" />
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/20 p-4 sm:p-5 lg:mt-14 lg:px-2 lg:py-6">
          <ul className="flex flex-col gap-5 lg:grid lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-white/20">
            {contacts.map(({ label, inbox }) => (
              <li key={inbox} className="flex items-center gap-3 sm:gap-4 lg:flex-col lg:gap-1.5 lg:px-4 lg:text-center">
                <MailLineIcon className="size-5 shrink-0 text-white" />
                <div className="min-w-0">
                  <p className="text-[13px] leading-5 font-bold tracking-[0.04em] text-white/90 uppercase">{label}</p>
                  <a
                    href={mailtoWithDetails(inbox)}
                    className="block text-[15px] leading-6 font-semibold wrap-anywhere text-white hover:underline max-[359px]:text-sm"
                  >
                    {inboxes[inbox].address}
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col items-center border-t border-white/20 pt-5 text-center lg:hidden">
            <GlobeIcon className="size-5 text-white" />
            <h2 className="mt-2 text-[13px] leading-5 font-bold tracking-[0.04em] text-white/90 uppercase">Regions</h2>
            <p className="mt-1 text-[15px] leading-6 font-semibold text-white">{site.regions.join(" · ")}</p>
            <ComingSoon className="mt-3" />
          </div>
        </div>

        <p className="mt-10 border-t border-white/20 pt-8 text-sm leading-5 text-white/90">
          © {year} {site.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function ComingSoon({ className }: { className?: string }) {
  return (
    <p
      className={`w-fit rounded-full border border-white/70 px-3 py-0.5 text-[13px] leading-5 font-semibold text-white ${className ?? ""}`}
    >
      Coming Soon
    </p>
  );
}
