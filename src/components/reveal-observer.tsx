"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const PENDING = "reveal-pending";

/**
 * Plays the `.reveal` fade-up once each element is properly on screen.
 * Fail-safe by design: an element is only hidden (`.reveal-pending`) once it is registered with the
 * observer, so anything missed, server-rendered for crawlers, or seen without JS / with reduced motion
 * simply stays visible. Content already in view on arrival is left as is (no flicker).
 */
export function RevealObserver() {
  const pathname = usePathname();
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    observer.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove(PENDING);
          observer.current?.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    return () => {
      observer.current?.disconnect();
      document.querySelectorAll(`.${PENDING}`).forEach((el) => el.classList.remove(PENDING));
    };
  }, []);

  // Scan after each navigation, once the page cross-fade has finished and the new page is at the top.
  useEffect(() => {
    const io = observer.current;
    if (!io) return;
    const timer = setTimeout(() => {
      for (const el of document.querySelectorAll<HTMLElement>("main .reveal:not([data-revealed])")) {
        el.dataset.revealed = "";
        const rect = el.getBoundingClientRect();
        const offscreen = rect.height > 0 && rect.top > innerHeight * 0.92;
        if (!offscreen) continue; // already visible (or not laid out): leave it alone
        el.classList.add(PENDING);
        io.observe(el);
      }
    }, 360);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
