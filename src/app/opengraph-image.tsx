import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Swyam Sharma, software engineering, applied AI, and security.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const paper = "#f6f3eb";
const ink = "#21211e";
const orange = "#e55f31";

function Terrain() {
  const ridges = Array.from({ length: 40 }, (_, row) => {
    const points = Array.from({ length: 87 }, (_, column) => {
      const x = column * 6;
      const y =
        110 + row * 8 +
        56 * Math.sin(x / 98 + row * .053) +
        27 * Math.sin(x / 41 - row * .043) +
        18 * Math.cos(x / 76 + row * .13);
      return (column === 0 ? "M" : "L") + x + " " + y.toFixed(1);
    });
    return <path key={row} d={points.join(" ")} fill="none" stroke={ink} strokeWidth={2} />;
  });
  return (
    <svg width="480" height="370" viewBox="0 0 480 370" style={{ position: "absolute", right: 0, bottom: 105 }}>
      <circle cx="345" cy="80" r="63" fill={orange} />
      {ridges}
    </svg>
  );
}

export default async function OpenGraphImage() {
  const fonts = path.join(process.cwd(), "public", "fonts");
  const [body, display] = await Promise.all([
    readFile(path.join(fonts, "CabinetGrotesk-Medium.ttf")),
    readFile(path.join(fonts, "ClashDisplay-Semibold.ttf")),
  ]);

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", flexDirection: "column", overflow: "hidden", background: paper, color: ink, fontFamily: "Cabinet", padding: "52px 62px" }}>
      <Terrain />
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24 }}>
        <div style={{ width: 14, height: 14, background: orange, borderRadius: 7 }} />
        Engineering portfolio
      </div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: 36, fontFamily: "Clash", fontWeight: 600, fontSize: 117, letterSpacing: "-6px", lineHeight: .98 }}>
        <span>Swyam</span>
        <span>Sharma</span>
      </div>
      <div style={{ display: "flex", marginTop: 26, fontSize: 31 }}>
        Software engineering, applied AI, and security.
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #c7c3b8", paddingTop: 18, fontSize: 23, marginTop: "auto" }}>
        <span>swyamsharma.vercel.app</span>
        <span>Delhi NCR, India</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Cabinet", data: body, style: "normal", weight: 400 },
        { name: "Clash", data: display, style: "normal", weight: 600 },
      ],
    },
  );
}
