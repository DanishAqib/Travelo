import { readFile } from "node:fs/promises";
import { join } from "node:path";

const dir = join(process.cwd(), "node_modules/@fontsource/plus-jakarta-sans/files");

/** Plus Jakarta Sans for ImageResponse (satori needs woff/ttf, not woff2). */
export async function ogFonts() {
  const [regular, extraBold] = await Promise.all([
    readFile(join(dir, "plus-jakarta-sans-latin-400-normal.woff")),
    readFile(join(dir, "plus-jakarta-sans-latin-800-normal.woff")),
  ]);
  return [
    { name: "Jakarta", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Jakarta", data: extraBold, weight: 800 as const, style: "normal" as const },
  ];
}
