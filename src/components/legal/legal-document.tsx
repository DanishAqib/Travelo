import { Fragment } from "react";

import { LegalSearch } from "@/components/legal/legal-search";
import { Pill } from "@/components/ui";
import { site } from "@/lib/site";

export type LegalBlock =
  | { type: "title"; text: string }
  | { type: "h2" | "h3"; text: string; id: string }
  | { type: "p"; text: string }
  | { type: "hr" }
  | { type: "list"; alpha: boolean; items: { text: string; marker?: string }[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type LegalDocumentData = {
  kind: string;
  version?: string;
  toc: { id: string; text: string }[];
  blocks: LegalBlock[];
};

const DATE_TOKEN = /\{\{date\}\}/g;

/** Fills the effective-date placeholders the PDF converter leaves in the copy. */
function withDate(blocks: LegalBlock[], date: string): LegalBlock[] {
  return JSON.parse(JSON.stringify(blocks).replace(DATE_TOKEN, date));
}

/** Splits blocks into sections at each h2 so search can show/hide whole sections. */
function toSections(blocks: LegalBlock[]) {
  const sections: { id: string; blocks: LegalBlock[] }[] = [{ id: "preamble", blocks: [] }];
  for (const block of blocks) {
    if (block.type === "h2") sections.push({ id: block.id, blocks: [] });
    sections[sections.length - 1].blocks.push(block);
  }
  return sections.filter((section) => section.blocks.length > 0);
}

const EMAIL = "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}";
const LINK = "https?:\\/\\/[^\\s)]+";
const SPLIT = new RegExp(`(${EMAIL}|${LINK})`);
const IS_EMAIL = new RegExp(`^${EMAIL}$`);
const IS_LINK = new RegExp(`^${LINK}$`);

/** Turns e-mail addresses and URLs inside legal copy into links. */
function Rich({ text }: { text: string }) {
  const parts = text.split(SPLIT);
  return (
    <>
      {parts.map((part, index) => {
        if (IS_EMAIL.test(part)) {
          return (
            <a key={index} href={`mailto:${part}`} className="text-pink underline-offset-2 hover:underline">
              {part}
            </a>
          );
        }
        if (IS_LINK.test(part)) {
          return (
            <a key={index} href={part} className="text-pink underline-offset-2 hover:underline">
              {part}
            </a>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

function Block({ block, previous }: { block: LegalBlock; previous?: LegalBlock }) {
  switch (block.type) {
    case "title":
      return (
        <p className="mt-12 flex gap-2 text-lg leading-[27px] font-extrabold tracking-[-0.02em] sm:text-[22px] sm:leading-[33px]">
          <span aria-hidden="true" className="text-maroon">
            —
          </span>
          {block.text}
        </p>
      );
    case "h2":
      return (
        <h2
          id={block.id}
          className="mt-12 flex scroll-mt-28 gap-2 text-lg leading-[27px] font-extrabold tracking-[-0.02em] sm:text-[22px] sm:leading-[33px]"
        >
          <span aria-hidden="true" className="text-maroon">
            —
          </span>
          <a href={`#${block.id}`} className="hover:text-white/80">
            {block.text}
          </a>
        </h2>
      );
    case "h3":
      return (
        <h3
          id={block.id}
          className={`scroll-mt-28 text-[15px] leading-[22.5px] font-bold text-white/75 ${previous?.type === "hr" ? "mt-10" : "mt-8"}`}
        >
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p
          className={`text-sm leading-[22.75px] break-words text-white/45 ${previous?.type === "h3" ? "mt-3" : "mt-4"}`}
        >
          <Rich text={block.text} />
        </p>
      );
    case "hr":
      return <hr className="mt-10 border-white/7" />;
    case "list":
      return (
        <ul className="mt-4 flex flex-col gap-2 text-sm leading-[22.75px] text-white/45">
          {block.items.map((item, index) => (
            <li key={index} className="flex gap-3">
              {item.marker ? (
                <span className="shrink-0 text-white/30">({item.marker})</span>
              ) : (
                <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-maroon" />
              )}
              <span className="min-w-0 break-words">
                <Rich text={item.text} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-white/7">
          <table
            className={`w-full text-left text-sm leading-[22.75px] ${block.head.length > 2 ? "min-w-[480px]" : ""}`}
          >
            <thead className="bg-white/[0.03] text-[11px] leading-4 font-extrabold tracking-[0.08em] text-white/50 uppercase">
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-3 font-extrabold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, index) => (
                <tr key={index} className="border-t border-white/6 align-top">
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th
                        key={cellIndex}
                        scope="row"
                        className="px-4 py-3 font-semibold text-white/70 sm:whitespace-nowrap"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td key={cellIndex} className="px-4 py-3 text-white/45">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function LegalDocument({ title, document }: { title: string; document: LegalDocumentData }) {
  const date = site.legal.effectiveDate;
  const sections = toSections(withDate(document.blocks, date ?? "to be confirmed"));
  const meta = [`Version ${document.version ?? "1.0"}`, ...(date ? [`Effective ${date}`] : [])];

  return (
    <div className="relative bg-night-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[861px] bg-[radial-gradient(70%_60%_at_50%_0%,rgb(107_15_26/0.1)_0%,transparent_60%)]"
      />
      <div className="relative mx-auto w-full max-w-legal px-5 pt-32 pb-24 sm:px-8 lg:pt-36">
        <header className="reveal flex flex-col items-center text-center">
          <Pill className="px-4 text-[11px] leading-[16.5px] tracking-[0.1em]">Legal Documentation</Pill>
          <h1 className="mt-6 text-4xl leading-[1.5] font-extrabold tracking-[-0.025em] sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm leading-5 text-white/40">{meta.join(" · ")}</p>
        </header>

        <LegalSearch label={`Search ${title.toLowerCase()}`} toc={document.toc}>
          <article className="mt-8 rounded-[32px] border border-white/7 bg-[linear-gradient(180deg,#131313_0%,#0e0e0e_100%)] p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.05),0_40px_80px_rgb(0_0_0/0.5)] sm:p-14">
            {sections.map((section) => (
              <section key={section.id} data-legal-section="">
                {section.blocks.map((block, index) => (
                  <Block key={index} block={block} previous={section.blocks[index - 1]} />
                ))}
              </section>
            ))}
          </article>
        </LegalSearch>
      </div>
    </div>
  );
}
