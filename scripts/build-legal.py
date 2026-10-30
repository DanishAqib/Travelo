#!/usr/bin/env python3
"""Convert the client's legal PDFs into structured JSON for the legal pages.

usage: python3 scripts/build-legal.py <privacy.pdf> <terms.pdf>
Requires poppler's `pdftotext` (brew install poppler).
Writes src/content/legal/privacy-policy.json and terms-and-conditions.json.
"""
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "src", "content", "legal")

# The PDFs reference a temporary Figma preview URL; the live domain replaces it.
REPLACEMENTS = {
    "https://gala-motion-22193860.figma.site/": "https://traveloservices.com",
    # Client: use the domain inboxes instead of the Gmail address.
    "traveloservices1@gmail.com": "support@traveloservices.com",
}
# Client: show only "Wirral, United Kingdom" as the location, and no phone number or registered address.
LOCATION = "Wirral, United Kingdom"
PHONE = "0151 650 0000"
ADDRESS_PARTS = {"CH49 4XL", "CH49 4XL, United Kingdom", "United Kingdom"}

H2 = re.compile(r"^(\d+)\.\s+([A-Z0-9][A-Z0-9 ,’'&()/\-–—.:]+)$")
H3 = re.compile(r"^(\d+\.\d+(?:\.\d+)?)\s+(\S.*)$")
ALPHA = re.compile(r"^\(([a-z]{1,4})\)\s+(.*)$")
END = re.compile(r"[.:;?!”\")]$")


def slug(text):
    s = re.sub(r"[“”\"'’]", "", text.lower())
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")[:80]


def paragraphs(text):
    text = text.replace("\f", "\n\n")
    blocks = [re.sub(r"\s*\n\s*", " ", b).strip() for b in re.split(r"\n\s*\n", text)]
    return [b for b in blocks if b]


# "[To be inserted]"-style placeholders become a token the site fills from config (site.ts → legal.effectiveDate).
PLACEHOLDER = re.compile(r"\[(?:To be inserted(?: upon publication)?|Insert Date)\]")
DATE_TOKEN = "{{date}}"
# A closing-section heading merged into its first sentence, e.g. "REGULATORY COMPLIANCE Travelo Services intends…".
MERGED_HEADING = re.compile(r"^((?:[A-Z][A-Z&’'-]+ ){0,6}[A-Z][A-Z&’'-]{4,}) ([A-Z][a-z].*)$")
DOC_CONTROL_KEYS = [
    "Document Title", "Company", "Version", "Status", "Effective Date", "Last Review Date",
    "Next Scheduled Review", "Approved By", "Applies To",
]


def layout_section(pdf, start, stop="⸻"):
    """Lines of a section from the layout-preserving text, which keeps table rows on one line."""
    text = subprocess.run(["pdftotext", "-layout", pdf, "-"], check=True, capture_output=True, text=True).stdout
    lines = text.splitlines()
    i = next(k for k, line in enumerate(lines) if line.strip() == start)
    out = []
    for line in lines[i + 1:]:
        if line.strip() == stop:
            break
        if line.strip() and not line.startswith("\f"):
            out.append(line.strip())
    return out


def doc_control_table(pdf):
    rows = []
    for line in layout_section(pdf, "DOCUMENT CONTROL")[1:]:  # skip the header row
        key = next((k for k in DOC_CONTROL_KEYS if line.startswith(k)), None)
        if key:
            rows.append([key, line[len(key):].strip()])
        elif rows:
            rows[-1][1] = f"{rows[-1][1]} {line}"
    return {"type": "table", "head": ["Document information", "Details"], "rows": rows}


def history_table(pdf, start, head):
    rows = []
    for line in layout_section(pdf, start):
        m = re.match(r"^(\d+\.\d+)\s+(\[[^\]]+\])\s+(.*)$", line)
        if m:
            rows.append(list(m.groups()))
        elif rows and not line.startswith(("Future", "Version")):
            rows[-1][2] = f"{rows[-1][2]} {line}"
        elif line.startswith("Future"):
            break
    return {"type": "table", "head": head, "rows": rows}


def tidy(blocks, pdf, heading):
    """Fixes for parts of the PDFs that don't survive plain-text extraction."""
    out = []
    skip = False
    for i, b in enumerate(blocks):
        text = b.get("text", "")
        if skip:  # drop flattened table rows / production notes up to the next divider
            if b["type"] == "hr":
                skip = False
                out.append(b)
            continue
        if text.startswith("TABLE OF CONTENTS (FINAL PDF)"):
            skip = True  # instructions for whoever typesets the PDF, not content
            continue
        if text in ("END OF PRIVACY POLICY", "End of Document"):
            continue
        if b["type"] == "hr" and out and out[-1]["type"] == "hr":
            continue
        if text == "Details" and out and out[-1].get("text", "").startswith("Users are encouraged"):
            out += [{"type": "hr"}, heading("h3", "Document Control"), doc_control_table(pdf)]
            skip = True
            continue
        if text == "REVISION HISTORY Version":
            out += [heading("h3", "Revision History"), history_table(pdf, "REVISION HISTORY", ["Version", "Date", "Description"])]
            out += [n for n in blocks[i + 1 :] if n.get("text", "").startswith("Future revisions")][:1]
            skip = True
            continue
        if text == "Version 1.0" and out and out[-1].get("text") == "73. VERSION CONTROL":
            out.append(history_table(pdf, "73. VERSION CONTROL", ["Version", "Effective date", "Description"]))
            skip = True
            continue
        # Headings merged into the first sentence of closing sections (only directly after a divider).
        m = MERGED_HEADING.match(text) if b["type"] == "p" and out and out[-1]["type"] == "hr" else None
        if m:
            body, *bullets = m.group(2).split(" • ")
            out += [heading("h2", m.group(1).title()), {"type": "p", "text": body.rstrip(":") + (":" if bullets else "")}]
            if bullets:
                out.append({"type": "list", "alpha": False, "items": [{"text": t} for t in bullets]})
            continue
        if b["type"] == "list" and out and out[-1]["type"] == "list" and not b["alpha"] and not out[-1]["alpha"]:
            out[-1]["items"].extend(b["items"])
            continue
        out.append(b)
    out = [b for i, b in enumerate(out) if not (b["type"] == "hr" and i and out[i - 1]["type"] == "hr")]
    return replace_placeholders(contact_details(out))


def contact_details(blocks):
    """Swaps the PDFs' phone number and registered address for the contact details the client approved."""
    out = []
    i = 0
    while i < len(blocks):
        b = blocks[i]
        text = b.get("text", "") if b["type"] == "p" else ""
        nxt = blocks[i + 1].get("text", "") if i + 1 < len(blocks) else ""
        if text.endswith("Telephone:") and nxt == PHONE:
            i += 2
            continue
        if text.endswith("Telephone: " + PHONE):
            i += 1
            continue
        if text == "Registered Address:":
            out.append({"type": "p", "text": "Location:"})
            out.append({"type": "p", "text": LOCATION})
            i += 1
            while i < len(blocks) and blocks[i].get("text") in ADDRESS_PARTS:
                i += 1
            continue
        if text.startswith("Registered Address: "):
            out.append({"type": "p", "text": "Location: " + LOCATION})
            i += 1
            continue
        out.append(b)
        i += 1
    return out


def replace_placeholders(value):
    if isinstance(value, str):
        return PLACEHOLDER.sub(DATE_TOKEN, value)
    if isinstance(value, list):
        return [replace_placeholders(v) for v in value]
    if isinstance(value, dict):
        return {k: replace_placeholders(v) for k, v in value.items()}
    return value


def convert(pdf, kind):
    raw = subprocess.run(["pdftotext", pdf, "-"], check=True, capture_output=True, text=True).stdout
    for old, new in REPLACEMENTS.items():
        raw = raw.replace(old, new)
    paras = paragraphs(raw)

    cleaned = []
    skip_toc = False
    for p in paras:
        if re.fullmatch(r"PART \d+ — .*", p) or (not cleaned and p.lower() in {"privacy policy"}):
            continue
        if p == "TABLE OF CONTENTS":
            skip_toc = True
            continue
        if skip_toc:
            if p == "⸻":
                skip_toc = False
            continue
        if p.startswith("(The remaining sections"):
            continue
        cleaned.append(p)

    # Re-join paragraphs split by page breaks (no terminal punctuation, next starts lowercase).
    merged = []
    for p in cleaned:
        if merged and merged[-1] not in ("⸻", "•") and not END.search(merged[-1]) and p[:1].islower():
            merged[-1] = f"{merged[-1]} {p}"
        else:
            merged.append(p)

    blocks = []
    pending_bullet = False
    used_ids = set()

    def heading(level, text):
        base = slug(text)
        hid, n = base, 2
        while hid in used_ids:
            hid, n = f"{base}-{n}", n + 1
        used_ids.add(hid)
        return {"type": level, "text": text, "id": hid}

    def add_heading(level, text):
        blocks.append(heading(level, text))

    def add_item(text, marker=None):
        item = {"text": text, **({"marker": marker} if marker else {})}
        if blocks and blocks[-1]["type"] == "list" and bool(blocks[-1].get("alpha")) == bool(marker):
            blocks[-1]["items"].append(item)
        else:
            blocks.append({"type": "list", "alpha": bool(marker), "items": [item]})

    for p in merged:
        if p == "⸻":
            if blocks and blocks[-1]["type"] != "hr":
                blocks.append({"type": "hr"})
            continue
        if p == "•":
            pending_bullet = True
            continue
        if pending_bullet:
            pending_bullet = False
            add_item(p)
            continue
        if p.startswith("• "):
            add_item(p[2:].strip())
            continue
        m = ALPHA.match(p)
        if m:
            add_item(m.group(2), m.group(1))
            continue
        if H2.match(p) and len(p) < 110:
            add_heading("h2", p)
            continue
        m = H3.match(p)
        if m and len(p) < 110 and not p.endswith((".", ";", ",")):
            add_heading("h3", p)
            continue
        # Uppercase title lines at the top of the document ("TRAVELO SERVICES", "PRIVACY POLICY").
        if p.isupper() and len(p) < 60 and not re.search(r"\d", p):
            if not any(b["type"] == "hr" for b in blocks):
                blocks.append({"type": "title", "text": p})  # document title lines, styled like headings
            else:
                add_heading("h2", p)
            continue
        blocks.append({"type": "p", "text": p})

    blocks = tidy(blocks, pdf, heading)

    while blocks and blocks[-1]["type"] == "hr":
        blocks.pop()

    meta = {}
    for b in blocks[:12]:
        if b["type"] == "p" and b["text"].startswith("Version:"):
            meta["version"] = b["text"][len("Version:"):].strip()

    toc = [
        {"id": b["id"], "text": b["text"]}
        for b in blocks
        if b["type"] == "h2" and (re.match(r"^(\d|APPENDIX)", b["text"]) or b["text"].istitle())
    ]
    return {"kind": kind, **meta, "toc": toc, "blocks": blocks}


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    os.makedirs(OUT_DIR, exist_ok=True)
    for pdf, name in ((sys.argv[1], "privacy-policy"), (sys.argv[2], "terms-and-conditions")):
        doc = convert(pdf, name)
        path = os.path.join(OUT_DIR, f"{name}.json")
        with open(path, "w", encoding="utf-8") as fh:
            json.dump(doc, fh, ensure_ascii=False, indent=1)
        counts = {}
        for b in doc["blocks"]:
            counts[b["type"]] = counts.get(b["type"], 0) + 1
        print(name, counts, "sections:", len(doc["toc"]))


if __name__ == "__main__":
    main()
