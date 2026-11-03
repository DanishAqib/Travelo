import { cacheLife } from "next/cache";
import Link from "next/link";

import { FacebookLogo, GlobeIcon, InstagramLogo, MailLineIcon, TikTokLogo } from "@/components/brand-icons";
import { LogoMark } from "@/components/site-header";
import { inboxes, mailtoWithDetails } from "@/lib/contact";
import { footerColumns, site } from "@/lib/site";

const socialIcons = { facebook: FacebookLogo, instagram: InstagramLogo, tiktok: TikTokLogo };

const linkClass = "block py-2 text-sm leading-5 text-white/55 transition-colors hover:text-white/70 sm:inline sm:py-0";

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
            <p className="mt-4 max-w-[349px] text-sm leading-relaxed text-white/55">
              The next-generation taxi and private hire platform, coming soon to the UK, Malta and Pakistan.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/55">Based in {site.contact.location}</p>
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
                        className="flex size-8 items-center justify-center rounded-lg bg-white/5 text-white/55 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <Icon className="size-3.5" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-sm leading-5 font-extrabold tracking-[0.02em]">{column.title}</h2>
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

        <ul className="mt-16 grid gap-6 rounded-2xl border border-white/6 bg-white/[0.024] p-6 text-center sm:grid-cols-3">
          <FooterContact icon={<MailLineIcon className="size-5" />} label="General enquiries">
            <a href={mailtoWithDetails("info")} className="break-all hover:text-white">
              {inboxes.info.address}
            </a>
          </FooterContact>
          <FooterContact icon={<MailLineIcon className="size-5" />} label="Customer support">
            <a href={mailtoWithDetails("support")} className="break-all hover:text-white">
              {inboxes.support.address}
            </a>
          </FooterContact>
          <FooterContact icon={<GlobeIcon className="size-5" />} label="Regions">
            {site.regions.join(" · ")}
          </FooterContact>
        </ul>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/5.5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-4 text-white/55">
            © {year} {site.legalName}. All rights reserved.
          </p>
          <a
            href={mailtoWithDetails("drivers")}
            className="inline-block py-2 text-xs leading-4 text-white/55 hover:text-white/60 sm:py-0"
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
      <span className="flex h-7 items-center text-pink/80">{icon}</span>
      <p className="mt-1.5 text-[10px] leading-[15px] font-bold tracking-[0.1em] text-white/55 uppercase">{label}</p>
      <p className="mt-1 text-sm leading-5 font-medium text-white/65">{children}</p>
    </li>
  );
}
