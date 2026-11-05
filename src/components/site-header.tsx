import Image from "next/image";
import Link from "next/link";

import { MobileMenu } from "@/components/mobile-menu";
import { Button } from "@/components/ui";
import { nav, site } from "@/lib/site";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`block shrink-0 ${className ?? ""}`}>
      {/* White lettering: only use on black surfaces. */}
      <Image src="/images/logo.png" alt={site.name} width={900} height={296} priority className="h-12 w-auto" />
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
