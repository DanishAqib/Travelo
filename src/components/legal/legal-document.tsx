import { Fragment } from "react";

import { PageHeader } from "@/components/content-page";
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
            <a key={index} href={`mailto:${part}`} className="font-semibold text-maroon underline underline-offset-2">
              {part}
            </a>
          );
        }
        if (IS_LINK.test(part)) {
          return (
            <a key={index} href={part} className="font-semibold text-maroon underline underline-offset-2">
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
          <a href={`#${block.id}`} className="hover:text-maroon">
            {block.text}
          </a>
        </h2>
      );
    case "h3":
      return (
        <h3
          id={block.id}
          className={`scroll-mt-28 text-[17px] leading-6 font-bold text-ink ${previous?.type === "hr" ? "mt-10" : "mt-8"}`}
        >
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p className={`text-base leading-relaxed break-words text-slate ${previous?.type === "h3" ? "mt-3" : "mt-4"}`}>
          <Rich text={block.text} />
        </p>
      );
    case "hr":
      return <hr className="mt-10 border-line" />;
    case "list":
      return (
        <ul className="mt-4 flex flex-col gap-2 text-base leading-relaxed text-slate">
          {block.items.map((item, index) => (
            <li key={index} className="flex gap-3">
              {item.marker ? (
                <span className="shrink-0 font-semibold text-ink">({item.marker})</span>
              ) : (
                <span aria-hidden="true" className="mt-[10px] size-1.5 shrink-0 rounded-full bg-maroon" />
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
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
          <table className={`w-full text-left text-[15px] leading-6 ${block.head.length > 2 ? "min-w-[480px]" : ""}`}>
            <thead className="bg-maroon text-sm leading-5 font-bold text-white">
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
                <tr key={index} className="border-t border-line align-top">
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th key={cellIndex} scope="row" className="px-4 py-3 font-bold text-ink sm:whitespace-nowrap">
                        {cell}
                      </th>
                    ) : (
                      <td key={cellIndex} className="px-4 py-3 text-slate">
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
    <div className="bg-white text-ink">
      <PageHeader>
        <Pill>Legal Documentation</Pill>
        <h1 className="mt-5 text-4xl leading-[1.2] font-extrabold tracking-[-0.025em] sm:text-5xl">{title}</h1>
        <p className="mt-3 text-[15px] leading-6 font-medium text-white/90">{meta.join(" · ")}</p>
      </PageHeader>

      <div className="mx-auto w-full max-w-legal px-5 pb-20 scheme-light sm:px-8">
        <LegalSearch label={`Search ${title.toLowerCase()}`} toc={document.toc}>
          <article className="mt-4 sm:mt-8">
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
