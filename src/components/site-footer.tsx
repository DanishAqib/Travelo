import { cacheLife } from "next/cache";
import Link from "next/link";

import { FacebookLogo, GlobeIcon, InstagramLogo, MailLineIcon, TikTokLogo } from "@/components/brand-icons";
import { LogoMark } from "@/components/site-header";
import { inboxes, mailtoWithDetails } from "@/lib/contact";
import { footerColumns, site } from "@/lib/site";

const socialIcons = { facebook: FacebookLogo, instagram: InstagramLogo, tiktok: TikTokLogo };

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
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <LogoMark />
              <span className="text-base leading-6 font-extrabold tracking-[-0.025em]">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-[349px] text-[15px] leading-relaxed text-white/90">
              The next-generation taxi and private hire platform, coming soon to the UK, Malta and Pakistan.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/90">Based in {site.contact.location}</p>
            {profiles.length > 0 ? (
              <ul className="flex gap-2.5 py-6" aria-label="Social media">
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
        </div>

        <ul className="mt-16 grid gap-6 rounded-2xl border border-white/20 p-6 text-center sm:grid-cols-3">
          <FooterContact icon={<MailLineIcon className="size-5" />} label="General enquiries">
            <a href={mailtoWithDetails("info")} className="break-all hover:underline">
              {inboxes.info.address}
            </a>
          </FooterContact>
          <FooterContact icon={<MailLineIcon className="size-5" />} label="Customer support">
            <a href={mailtoWithDetails("support")} className="break-all hover:underline">
              {inboxes.support.address}
            </a>
          </FooterContact>
          <FooterContact icon={<GlobeIcon className="size-5" />} label="Regions">
            {site.regions.join(" · ")}
          </FooterContact>
        </ul>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-5 text-white/90">
            © {year} {site.legalName}. All rights reserved.
          </p>
          <a
            href={mailtoWithDetails("drivers")}
            className="inline-block py-2 text-sm leading-5 text-white/90 hover:underline sm:py-0"
          >
            Driver enquiries: {inboxes.drivers.address}
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterContact({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-col items-center">
      <span className="flex h-7 items-center text-white">{icon}</span>
      <p className="mt-1.5 text-[13px] leading-5 font-bold tracking-[0.04em] text-white/90 uppercase">{label}</p>
      <p className="mt-1 text-[15px] leading-5 font-semibold text-white">{children}</p>
    </li>
  );
}
