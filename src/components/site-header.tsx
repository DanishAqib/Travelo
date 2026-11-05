import Link from "next/link";

import { MobileMenu } from "@/components/mobile-menu";
import { Button } from "@/components/ui";
import { nav, site } from "@/lib/site";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-9 items-center justify-center rounded-xl bg-maroon text-lg leading-7 font-extrabold text-white ${className ?? ""}`}
    >
      T
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <LogoMark />
      <span className="text-base leading-6 font-extrabold tracking-[-0.025em] text-white">{site.name}</span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="header-scroll fixed inset-x-0 top-0 z-50" style={{ viewTransitionName: "site-header" }}>
      <div className="container-site flex h-[72px] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.primary.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[15px] leading-5 font-semibold text-white transition-colors hover:text-white/80"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href={nav.driver.href}
            className="text-[15px] leading-5 font-semibold text-white transition-colors hover:text-white/80"
          >
            {nav.driver.label}
          </Link>
          <Button
            href={nav.download.href}
            size="sm"
            className="shadow-[0_4px_20px_rgb(107_15_26/0.38)]"
            variant="solid"
          >
            {nav.download.label}
          </Button>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
