"""Generate src/components/icons.tsx from Figma-exported SVGs.

Each icon is cropped to its glyph, the container background shape is dropped
(the box is drawn in CSS), and single-colour icons switch to currentColor.
"""
import re, sys, os

SRC = sys.argv[1]
OUT = sys.argv[2]

# name: (figma node id, keep original colours?)
ICONS = {
    'Star': ('1-1092', False),
    'MapPin': ('1-1130', False),
    'MessageSquareText': ('1-1158', False),
    'ListChecks': ('1-1187', False),
    'CircleCheck': ('1-1206', False),
    'StarOutline': ('1-1389', False),
    'Check': ('1-1531', False),
    'X': ('1-1528', False),
    'Zap': ('1-1586', False),
    'Sliders': ('1-1615', False),
    'ChevronsUpDown': ('1-1737', False),
    'ListCheck': ('1-1451', False),
    'Apple': ('1-1849', False),
    'Car': ('1-1944', False),
    'Route': ('1-1960', False),
    'User': ('1-1974', False),
    'PlaneTakeoff': ('1-1987', False),
    'Briefcase': ('1-2001', False),
    'ShieldCheck': ('1-2015', False),
    'Users': ('1-2190', False),
    'Command': ('1-2219', False),
    'Clock': ('1-2246', False),
    'Tablet': ('1-2260', False),
    'ArrowRight': ('1-2494', False),
    'Mail': ('4-3583', False),
    'Phone': ('4-3596', False),
    'Building': ('4-3623', False),
    'Info': ('4-3652', False),
    'Search': ('7-189', False),
}

NUM = re.compile(r'-?\d*\.?\d+(?:e-?\d+)?')


def path_bbox(d):
    """Bounding box of an absolute-command path (Figma exports M/L/H/V/C/Q/Z only)."""
    xs, ys = [], []
    x = y = 0.0
    for cmd, args in re.findall(r"([MLHVCQSTZmlhvcqstz])([^MLHVCQSTZmlhvcqstz]*)", d):
        nums = [float(n) for n in NUM.findall(args)]
        if cmd == "H":
            for x in nums:
                xs.append(x); ys.append(y)
        elif cmd == "V":
            for y in nums:
                xs.append(x); ys.append(y)
        elif cmd in "MLCQST":
            for i in range(0, len(nums) - 1, 2):
                x, y = nums[i], nums[i + 1]
                xs.append(x); ys.append(y)
    return min(xs), min(ys), max(xs), max(ys)


def convert(svg, keep):
    w = float(re.search(r'width="([\d.]+)"', svg).group(1))
    h = float(re.search(r'height="([\d.]+)"', svg).group(1))
    body = re.sub(r'^<svg[^>]*>|</svg>\s*$', '', svg.strip(), flags=re.S).strip()
    defs = re.search(r'<defs>.*?</defs>', body, re.S)
    body = re.sub(r'<defs>.*?</defs>', '', body, flags=re.S)
    vb = None
    if defs:
        r = re.search(r'<rect width="([\d.]+)" height="([\d.]+)"[^>]*/>', defs.group(0))
        if r:
            t = re.search(r'translate\(([-\d.]+) ([-\d.]+)\)', r.group(0))
            tx, ty = (float(t.group(1)), float(t.group(2))) if t else (0.0, 0.0)
            vb = (tx, ty, float(r.group(1)), float(r.group(2)))
            if vb[2] >= w - 0.5 and vb[3] >= h - 0.5 and len(re.findall(r'<path', body)) > 1:
                vb = None  # clip is the whole box; crop to the glyph instead
    # unwrap clip groups
    body = re.sub(r'<g clip-path="[^"]*">', '', body).replace('</g>', '')
    elems = re.findall(r'<(?:path|rect|circle|ellipse|line|polyline|polygon)\b[^>]*/>', body, re.S)
    # drop container background: a filled shape starting at the origin covering (almost) the full box
    def bb(e):
        d = re.search(r' d="([^"]+)"', e)
        return path_bbox(d.group(1)) if d else None

    def is_bg(e):
        # a filled shape that encloses every other shape with a margin is a container background/border
        if 'stroke=' in e or bb(e) is None:
            return False
        x0, y0, x1, y1 = bb(e)
        others = [bb(o) for o in elems if o is not e and bb(o)]
        others = [o for o in others if not (abs(o[0] - x0) < 1.5 and abs(o[2] - x1) < 1.5 and abs(o[1] - y0) < 1.5)]
        return bool(others) and all(o[0] >= x0 + 2 and o[1] >= y0 + 2 and o[2] <= x1 - 2 and o[3] <= y1 - 2 for o in others)

    kept = [e for e in elems if not is_bg(e)]
    if kept:
        elems = kept
    # list-check bullets: drop the filled circle, keep the tick (circle drawn in CSS)
    if not vb:
        boxes = [path_bbox(re.search(r' d="([^"]+)"', e).group(1)) for e in elems if ' d="' in e]
        x0 = min(b[0] for b in boxes); y0 = min(b[1] for b in boxes)
        x1 = max(b[2] for b in boxes); y1 = max(b[3] for b in boxes)
        size = max(x1 - x0, y1 - y0)
        # snap to a square box centred on the glyph, padded like a 24px lucide grid
        pad = size / 10
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        s = size + pad * 2
        vb = (cx - s / 2, cy - s / 2, s, s)
    out = '\n'.join(elems)
    colours = set(re.findall(r'(?:stroke|fill)="(#[0-9A-Fa-f]{6}|white|black)"', out))
    if not keep and len(colours) <= 1:
        out = re.sub(r'(stroke|fill)="(#[0-9A-Fa-f]{6}|white|black)"', r'\1="currentColor"', out)
        out = re.sub(r' (?:stroke|fill)-opacity="[\d.]+"', '', out)
    # JSX attribute names
    for a in ['stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-opacity', 'fill-opacity', 'fill-rule', 'clip-rule', 'stroke-miterlimit']:
        camel = re.sub(r'-(\w)', lambda m: m.group(1).upper(), a)
        out = out.replace(a + '=', camel + '=')
    vbs = ' '.join(f'{v:.4g}' for v in vb)
    return vbs, out


lines = [
    '// Generated from the Figma file by scripts/gen-icons (do not edit by hand).',
    'import type { SVGProps } from "react";',
    '',
    'type IconProps = SVGProps<SVGSVGElement>;',
    '',
]
for name, (nid, keep) in ICONS.items():
    svg = open(os.path.join(SRC, nid + '.svg')).read()
    vb, inner = convert(svg, keep)
    inner = '\n'.join('      ' + l for l in inner.splitlines())
    lines.append(f'export function {name}Icon(props: IconProps) {{')
    lines.append('  return (')
    lines.append(f'    <svg viewBox="{vb}" fill="none" aria-hidden="true" focusable="false" {{...props}}>')
    lines.append(inner)
    lines.append('    </svg>')
    lines.append('  );')
    lines.append('}')
    lines.append('')
open(OUT, 'w').write('\n'.join(lines))
print('wrote', len(ICONS), 'icons')
