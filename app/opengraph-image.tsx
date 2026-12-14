import { portfolioShare } from "@/config/opengraph";
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import sharp from "sharp";

export const runtime = "nodejs";
export const alt = `${portfolioShare.name}, ${portfolioShare.role}. ${portfolioShare.description}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

const ink = "#0b0b0b";
const paper = "#fff1d8";
const orange = "#f6832e";
const artwork = readFileSync(join(process.cwd(), "public/images/og/katana-ink.jpg"), "base64");
const fonts = [
  {
    name: "Bangers",
    data: readFileSync(join(process.cwd(), "lib/fonts/Bangers-Regular.ttf")),
    weight: 400 as const,
  },
  {
    name: "DM Sans",
    data: readFileSync(join(process.cwd(), "lib/fonts/DM-Sans-Semibold.ttf")),
    weight: 600 as const,
  },
];

export default async function Image() {
  const card = new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", color: paper, background: ink }}>
        {createElement("img", {
          src: `data:image/jpeg;base64,${artwork}`,
          alt: "",
          ...size,
          style: { position: "absolute", inset: 0 },
        })}

        <div style={{ display: "flex", flexDirection: "column", position: "absolute", top: 82, left: 74, width: 525 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Bangers",
              fontSize: 148,
              letterSpacing: 2,
              lineHeight: 0.88,
              textShadow: "4px 5px #51280f",
            }}
          >
            {portfolioShare.name}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              marginTop: 30,
              background: orange,
              color: ink,
              padding: "8px 16px",
              fontFamily: "DM Sans",
              fontSize: 29,
              fontWeight: 600,
              letterSpacing: 1.6,
              textTransform: "uppercase",
              transform: "skewX(-6deg)",
            }}
          >
            {portfolioShare.role}
          </div>

          <div
            style={{
              display: "flex",
              maxWidth: 442,
              marginTop: 24,
              fontFamily: "DM Sans",
              fontSize: 30,
              fontWeight: 600,
              lineHeight: 1.28,
            }}
          >
            {portfolioShare.description}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );

  // Keep the illustrated card compact enough for messaging-app previews.
  const jpg = await sharp(Buffer.from(await card.arrayBuffer()))
    .jpeg({ quality: 87, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();

  return new Response(new Uint8Array(jpg), { headers: { "Content-Type": contentType } });
}
