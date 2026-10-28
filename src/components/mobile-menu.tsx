"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { nav } from "@/lib/site";

const links = [
  ...nav.primary,
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  nav.driver,
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState<string | null>(null);
  const pathname = usePathname();
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the menu after navigating.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="relative z-10 flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5"
      >
        <span aria-hidden="true" className="relative block h-3 w-4">
          <span
            className={`absolute left-0 h-0.5 w-4 rounded bg-white transition-transform duration-200 ${open ? "top-[5px] rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute top-[5px] left-0 h-0.5 w-4 rounded bg-white transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`absolute left-0 h-0.5 w-4 rounded bg-white transition-transform duration-200 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`}
          />
        </span>
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="menu-panel fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto border-t border-white/5 bg-night-800/98 px-5 pt-6 pb-10 backdrop-blur-lg"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {links.map((item) => (
              <li key={item.href} className="border-b border-white/6">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="block py-4 text-lg font-semibold text-white/70 aria-[current=page]:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href={nav.download.href}
          className="mt-8 flex items-center justify-center rounded-full bg-maroon px-6 py-4 text-base font-bold text-white shadow-[0_8px_36px_rgb(107_15_26/0.33)]"
        >
          {nav.download.label}
        </Link>
      </div>
    </div>
  );
}
