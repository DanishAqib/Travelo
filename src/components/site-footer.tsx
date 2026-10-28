import { cacheLife } from "next/cache";
import Link from "next/link";

import {
  FacebookLogo,
  GlobeIcon,
  InstagramLogo,
  LinkedInLogo,
  MailLineIcon,
  PhoneLineIcon,
  XLogo,
} from "@/components/brand-icons";
import { LogoMark } from "@/components/site-header";
import { inboxes, mailtoWithDetails } from "@/lib/contact";
import { footerColumns, site } from "@/lib/site";

const socialIcons = { x: XLogo, facebook: FacebookLogo, linkedin: LinkedInLogo, instagram: InstagramLogo };

const linkClass = "block py-2 text-sm leading-5 text-white/28 transition-colors hover:text-white/70 sm:inline sm:py-0";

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
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <LogoMark />
              <span className="text-base leading-6 font-extrabold tracking-[-0.025em]">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-[349px] text-sm leading-relaxed text-white/28">
              The next-generation taxi and private hire platform expanding across the UK, Malta, and Pakistan.
            </p>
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
                        className="flex size-8 items-center justify-center rounded-lg bg-white/5 text-white/35 transition-colors hover:bg-white/10 hover:text-white"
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
                    {link.href ? (
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    ) : (
                      <span className="block py-2 text-sm leading-5 text-white/28 sm:inline sm:py-0">{link.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <ul className="mt-16 grid gap-6 rounded-2xl border border-white/6 bg-white/[0.024] p-6 text-center sm:grid-cols-3">
          <FooterContact icon={<MailLineIcon className="size-5" />} label="Email">
            <a href={mailtoWithDetails("info")} className="hover:text-white">
              {inboxes.info.address}
            </a>
          </FooterContact>
          <FooterContact icon={<PhoneLineIcon className="size-5" />} label="Phone">
            <a href={`tel:${site.contact.phoneE164}`} className="hover:text-white">
              {site.contact.phone}
            </a>
          </FooterContact>
          <FooterContact icon={<GlobeIcon className="size-5" />} label="Regions">
            {site.regions.join(" · ")}
          </FooterContact>
        </ul>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/5.5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-4 text-white/22">
            © {year} {site.legalName}. All rights reserved.
          </p>
          <ul className="flex gap-6 text-xs leading-4">
            <li>
              <Link
                href="/privacy-policy"
                className="inline-block py-2 text-xs leading-4 text-white/22 hover:text-white/60 sm:py-0"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-and-conditions"
                className="inline-block py-2 text-xs leading-4 text-white/22 hover:text-white/60 sm:py-0"
              >
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterContact({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-col items-center">
      <span className="flex h-7 items-center text-pink/80">{icon}</span>
      <p className="mt-1.5 text-[10px] leading-[15px] font-bold tracking-[0.1em] text-white/22 uppercase">{label}</p>
      <p className="mt-1 text-sm leading-5 font-medium text-white/50">{children}</p>
    </li>
  );
}
