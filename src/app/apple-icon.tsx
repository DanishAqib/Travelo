import { ImageResponse } from "next/og";

import { ogFonts } from "@/lib/og-fonts";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#6b0f1a",
        color: "#fff",
        fontFamily: "Jakarta",
        fontSize: 110,
        fontWeight: 800,
      }}
    >
      T
    </div>,
    { ...size, fonts: await ogFonts() },
  );
}
