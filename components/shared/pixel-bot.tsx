import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type PixelBotKind = "claude" | "grok" | "cursor" | "codex" | "gemini" | "copilot";

/** 14×14 maps. A = accent, K = ink, W = white, E = eye, S = screen, . = empty. */
const BOT_MAPS: Record<PixelBotKind, string[]> = {
  claude: [
    "......AA......",
    "..A...AA...A..",
    "...A..AA..A...",
    "....AAAAAA....",
    "AAAAAAKKAAAAAA",
    "....AAAAAA....",
    "...A..AA..A...",
    "..A...AA...A..",
    "......AA......",
    "...KKKKKKKK...",
    "...KWWKKWWK...",
    "...KKKKKKKK...",
    "....K....K....",
    "...KK....KK...",
  ],
  grok: [
    "..KKKKKKKKKK..",
    ".KSSSSSSSSSSK.",
    ".KSWSSSSSSWSK.",
    ".KSSWSSSSWSSK.",
    ".KSSSWSSWSSSK.",
    ".KSSSSWWSSSSK.",
    ".KSSSWSSWSSSK.",
    ".KSSWSSSSWSSK.",
    ".KSSSSSSSSSSK.",
    "..KKKKKKKKKK..",
    "....KAAAAK....",
    "..KKKKKKKKKK..",
    "..K..K..K..K..",
    ".KK.......KK..",
  ],
  cursor: [
    ".....KKKK.....",
    "...KKSSSSKK...",
    "..KSSSAASSSK..",
    ".KSSSAAAASSSK.",
    ".KSSAAAAAASSK.",
    ".KSSSAAAASSSK.",
    "..KSSSAASSSK..",
    "...KKSSSSKK...",
    ".....KKKK.....",
    "....KKKKKK....",
    "...KWWKKWWK...",
    "....KKKKKK....",
    "....K....K....",
    "...KK....KK...",
  ],
  codex: [
    "......K.......",
    "......A.......",
    "..KKKKKKKKKK..",
    ".KWWWWWWWWWWK.",
    ".KWEEWWWWEEWK.",
    ".KWEEWWWWEEWK.",
    ".KWWWWWWWWWWK.",
    ".KWWAAAAAAWWK.",
    "..KKKKKKKKKK..",
    "...KKAAAAKK...",
    "AAKKKKKKKKKKAA",
    "...KKKKKKKK...",
    "...K......K...",
    "..KK......KK..",
  ],
  gemini: [
    "......AA......",
    ".....AAAA.....",
    "....AAAAAA....",
    "..AAAAWWAAAA..",
    "AAAAAWWWWAAAAA",
    "..AAAAWWAAAA..",
    "....AAAAAA....",
    ".....AAAA.....",
    "......AA......",
    "...KKKKKKKK...",
    "...KEEKKEEK...",
    "...KKKKKKKK...",
    "....K....K....",
    "...KK....KK...",
  ],
  copilot: [
    "...KKKKKKKK...",
    "..KAAAAAAAAK..",
    ".KAKKKKKKKKAK.",
    ".KAKWWKKWWKAK.",
    ".KAKWWKKWWKAK.",
    ".KAKKKKKKKKAK.",
    ".KAAAAAAAAAAK.",
    "..KKKAAAAKKK..",
    "....KKKKKK....",
    "..KKKKKKKKKK..",
    ".K.KKKKKKKK.K.",
    "...KKKKKKKK...",
    "...K......K...",
    "..KK......KK..",
  ],
};

const ACCENT: Record<PixelBotKind, string> = {
  claude: "#d97757",
  grok: "#f4efe6",
  cursor: "#8ec5ff",
  codex: "#10a37f",
  gemini: "#7b8cff",
  copilot: "#c084fc",
};

export const BOT_LABEL: Record<PixelBotKind, string> = {
  claude: "Claude",
  grok: "Grok",
  cursor: "Cursor",
  codex: "Codex",
  gemini: "Gemini",
  copilot: "Copilot",
};

export function PixelBot({
  kind,
  size = 42,
  className,
  style,
}: {
  kind: PixelBotKind;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const map = BOT_MAPS[kind];
  const colors: Record<string, string> = {
    A: ACCENT[kind],
    K: "#0b0b0b",
    W: "#f4efe6",
    E: "#0b0b0b",
    S: "#1c1f24",
  };
  return (
    <svg
      viewBox="-1 -1 16 16"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
      data-no-ink=""
      className={cn("pixel-bot shrink-0", className)}
      style={style}
    >
      {map.flatMap((row, y) =>
        [...row].map((ch, x) =>
          ch === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={colors[ch]} />,
        ),
      )}
    </svg>
  );
}
