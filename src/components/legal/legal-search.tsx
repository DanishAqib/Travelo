"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { SearchIcon } from "@/components/icons";

/**
 * Search box for the legal pages. The document itself is server-rendered (so it is fully indexable);
 * this only hides sections that don't match the query.
 */
export function LegalSearch({
  label,
  toc,
  children,
}: {
  label: string;
  toc: { id: string; text: string }[];
  children: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState<number | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const inputId = useId();

  useEffect(() => {
    const sections = container.current?.querySelectorAll<HTMLElement>("[data-legal-section]");
    if (!sections) return;
    const term = query.trim().toLowerCase();
    let count = 0;
    sections.forEach((section) => {
      const show = !term || (section.textContent ?? "").toLowerCase().includes(term);
      section.hidden = !show;
      if (show) count += 1;
    });
    setMatches(term ? count : null);
  }, [query]);

  return (
    <div ref={container}>
      <div className="mt-12">
        <label htmlFor={inputId} className="sr-only">
          {label}
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/55" />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`${label.charAt(0).toUpperCase()}${label.slice(1)}…`}
            autoComplete="off"
            spellCheck={false}
            maxLength={80}
            className="h-[50px] w-full rounded-[14px] border border-white/10 bg-white/5 pr-5 pl-11 text-sm text-white placeholder:text-white/30 focus:border-maroon/60 focus:outline-none"
          />
        </div>
        <p aria-live="polite" className="mt-2 min-h-5 text-xs leading-5 text-white/60">
          {matches === null
            ? ""
            : matches === 0
              ? "No sections match your search."
              : `${matches} matching section${matches === 1 ? "" : "s"}`}
        </p>
      </div>

      <details className="group mt-2 rounded-2xl border border-white/7 bg-white/[0.02] px-5 py-4 text-sm">
        <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between font-semibold text-white/70 [&::-webkit-details-marker]:hidden">
          Contents ({toc.length} sections)
          <span aria-hidden="true" className="text-white/60 transition-transform group-open:rotate-180">
            ▾
          </span>
        </summary>
        <ol className="mt-3 grid gap-x-8 sm:grid-cols-2 sm:gap-y-2">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="block py-1.5 text-white/60 capitalize hover:text-pink sm:py-0">
                {item.text.toLowerCase()}
              </a>
            </li>
          ))}
        </ol>
      </details>

      {children}
    </div>
  );
}
