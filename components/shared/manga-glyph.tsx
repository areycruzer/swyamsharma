import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

const INK = "currentColor";
const PAPER = "var(--manga-paper, #f4efe6)";
const ORANGE = "#f6832e";

export type MangaGlyphKind =
  | "plane"
  | "trophy"
  | "bug"
  | "earth"
  | "coffee"
  | "sword"
  | "star"
  | "bolt"
  | "open-folder"
  | "document"
  | "sound-on"
  | "sound-off"
  | "search"
  | "moon"
  | "sun"
  | "folder"
  | "terminal"
  | "music"
  | "chat"
  | "home"
  | "badge"
  | "burst"
  | "spiral"
  | "scroll"
  | "shield"
  | "chip"
  | "eye";

const ink = {
  stroke: INK,
  strokeWidth: 2.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const speaker = (
  <>
    <path d="M5 18h8L25 8v32L13 30H5Z" fill={PAPER} {...ink} />
    <path d="M13 18 25 8v32L13 30Z" fill={ORANGE} {...ink} />
  </>
);

const GLYPHS: Record<MangaGlyphKind, ReactNode> = {
  plane: (
    <>
      <path d="M5 33c6 6 13 3 11-1" {...ink} strokeWidth={1.8} strokeDasharray="2 4" />
      <path d="M8 22 42 8 31 39l-8-11Z" fill={PAPER} {...ink} />
      <path d="M23 28 42 8M23 28l-2 9 6-5" {...ink} />
      <path d="M8 22 42 8 23 28Z" fill={ORANGE} opacity={0.9} />
    </>
  ),
  trophy: (
    <>
      <path d="M15 8h18v9c0 7-4 12-9 12s-9-5-9-12Z" fill={ORANGE} {...ink} />
      <path d="M15 12H9c0 6 3 9 7 9M33 12h6c0 6-3 9-7 9" {...ink} />
      <path d="M24 29v6M16 41h16l-2-6H18Z" fill={PAPER} {...ink} />
      <path d="M20 12c0 4 1 7 3 9" {...ink} stroke={PAPER} strokeWidth={2} />
      <path d="M40 5l2-3M44 10h3M6 5 4 2" {...ink} strokeWidth={2} />
    </>
  ),
  bug: (
    <>
      <ellipse cx="24" cy="27" rx="9" ry="12" fill={PAPER} {...ink} />
      <path d="M24 15v24M15 26h18" {...ink} strokeWidth={2} />
      <circle cx="24" cy="13" r="5" fill={ORANGE} {...ink} />
      <path d="M15 21 8 17M15 29H7M16 35l-6 4M33 21l7-4M33 29h8M32 35l6 4M21 9l-3-5M27 9l3-5" {...ink} />
      <path d="M36 40 44 44" {...ink} stroke={ORANGE} />
    </>
  ),
  earth: (
    <>
      <circle cx="24" cy="24" r="16" fill={PAPER} {...ink} />
      <path d="M13 14c4 3 2 7 6 8s3 6 0 9M30 9c-2 4 2 6 5 5s5 4 3 8M27 40c0-4 4-6 7-5" fill="none" {...ink} strokeWidth={2.2} />
      <path d="M6 30c10 4 26 4 37-3" {...ink} stroke={ORANGE} />
    </>
  ),
  coffee: (
    <>
      <path d="M10 18h22v12c0 6-5 10-11 10s-11-4-11-10Z" fill={PAPER} {...ink} />
      <path d="M32 21h4c4 0 4 8 0 8h-4" {...ink} />
      <path d="M12 22h18" {...ink} stroke={ORANGE} strokeWidth={4} />
      <path d="M16 13c-2-3 2-4 0-8M22 13c-2-3 2-4 0-8M28 13c-2-3 2-4 0-8" {...ink} strokeWidth={2} />
    </>
  ),
  sword: (
    <>
      <path d="M38 6 15 31l3 3L41 9l1-4Z" fill={PAPER} {...ink} />
      <path d="M12 28l9 9M10 38l5-5" {...ink} />
      <path d="M8 40l3 3" {...ink} stroke={ORANGE} strokeWidth={4} />
      <path d="M26 24 39 9" {...ink} strokeWidth={1.4} />
    </>
  ),
  star: (
    <>
      <path d="m24 5 5 12 13 1-10 8 4 13-12-7-12 7 4-13L6 18l13-1Z" fill={ORANGE} {...ink} />
      <path d="M21 16c-1 3-3 5-6 5" {...ink} stroke={PAPER} strokeWidth={2} />
    </>
  ),
  bolt: (
    <>
      <path d="M27 4 10 27h12l-3 17 18-25H25Z" fill={ORANGE} {...ink} />
      <path d="M6 10l4 2M40 36l4 2" {...ink} strokeWidth={2} />
    </>
  ),
  "open-folder": (
    <>
      <path d="M5 38V10h13l5 5h16v23Z" fill={ORANGE} {...ink} />
      <path d="M5 38l5-17 34-1-6 18Z" fill={PAPER} {...ink} />
      <path d="M15 28h11" {...ink} strokeWidth={3.5} />
    </>
  ),
  document: (
    <g transform="rotate(6 24 24)">
      <path d="M10 5h19l9 9v29H10Z" fill={PAPER} {...ink} />
      <path d="M29 5v10h9" {...ink} />
      <path d="M16 23h16M16 30h10" {...ink} />
      <path d="M15 5h8v11l-4-3-4 3Z" fill={ORANGE} {...ink} strokeWidth={2} />
    </g>
  ),
  "sound-on": (
    <>
      {speaker}
      <path d="M32 17q6 7 0 14M38 11q11 13 0 26" {...ink} />
    </>
  ),
  "sound-off": (
    <>
      {speaker}
      <path d="m33 19 10 10m0-10L33 29" {...ink} strokeWidth={3.5} />
    </>
  ),
  search: (
    <>
      <path d="m29 33 10 10 5-5-10-10Z" fill={ORANGE} {...ink} />
      <circle cx="20" cy="20" r="14.5" fill={PAPER} {...ink} />
      <path d="M12 19q1-6 7-7" {...ink} />
    </>
  ),
  moon: (
    <>
      <path d="M24 6a18 18 0 1 0 18 23A16 16 0 0 1 24 6Z" fill={PAPER} {...ink} />
      <path d="m36 5 2.5 7L45 15l-6.5 2.5L36 24l-3-6.5-6-2.5 6-3Z" fill={ORANGE} {...ink} strokeWidth={2} />
    </>
  ),
  sun: (
    <>
      <circle cx="24" cy="24" r="11" fill={ORANGE} {...ink} />
      <path d="M24 3v5m0 32v5M3 24h5m32 0h5M9 9l4 4m22 22 4 4M9 39l4-4m22-22 4-4" {...ink} strokeWidth={3.2} />
    </>
  ),
  folder: (
    <>
      <path d="M6 13h13l4 4h19v21H6Z" fill={PAPER} {...ink} />
      <path d="M6 21h36" {...ink} />
      <path d="M12 28h14" {...ink} stroke={ORANGE} strokeWidth={3.4} />
    </>
  ),
  terminal: (
    <>
      <rect x="5" y="9" width="38" height="30" rx="3" fill="#0b0b0b" {...ink} />
      <path d="m12 19 6 5-6 5" {...ink} stroke={ORANGE} strokeWidth={3} />
      <path d="M22 30h10" {...ink} stroke={PAPER} strokeWidth={3} />
    </>
  ),
  music: (
    <>
      <path d="M18 34V10l20-5v24" {...ink} />
      <ellipse cx="13" cy="35" rx="6" ry="5" fill={ORANGE} {...ink} />
      <ellipse cx="33" cy="30" rx="6" ry="5" fill={PAPER} {...ink} />
      <path d="M18 16l20-5" {...ink} />
    </>
  ),
  chat: (
    <>
      <path d="M6 10h36v22H22l-9 8v-8H6Z" fill={PAPER} {...ink} />
      <path d="M13 18h22M13 25h13" {...ink} strokeWidth={2.2} />
      <path d="M35 25h1" {...ink} stroke={ORANGE} strokeWidth={4} />
    </>
  ),
  home: (
    <>
      <path d="M6 23 24 7l18 16" {...ink} />
      <path d="M11 20v20h26V20" fill={PAPER} {...ink} />
      <path d="M20 40V29h8v11" fill={ORANGE} {...ink} />
    </>
  ),
  badge: (
    <>
      <path d="M24 4 41 10v13c0 10-7 17-17 21C14 40 7 33 7 23V10Z" fill={PAPER} {...ink} />
      <path d="m16 24 6 6 11-12" {...ink} stroke={ORANGE} strokeWidth={3.4} />
    </>
  ),
  burst: (
    <>
      <path d="m24 3 4 10 9-6-2 11 11 1-9 7 7 9-11-2-1 11-7-8-8 7 1-11-11 1 8-8-8-8 11 1-1-11 8 7Z" fill={ORANGE} {...ink} />
      <circle cx="24" cy="24" r="5" fill={PAPER} {...ink} strokeWidth={2} />
    </>
  ),
  spiral: (
    <path d="M24 24c0-2 3-2 3 0 0 4-6 4-6 0 0-6 9-6 9 0 0 8-12 8-12 0 0-10 15-10 15 0 0 12-18 12-18 0" {...ink} />
  ),
  scroll: (
    <>
      <path d="M12 8h24v32H12Z" fill={PAPER} {...ink} />
      <path d="M8 8h32M8 40h32" {...ink} strokeWidth={4} />
      <path d="M18 16h12M18 22h12M18 28h7" {...ink} strokeWidth={2} />
      <circle cx="30" cy="31" r="3" fill={ORANGE} {...ink} strokeWidth={1.6} />
    </>
  ),
  shield: (
    <>
      <path d="M24 4 41 10v13c0 10-7 17-17 21C14 40 7 33 7 23V10Z" fill="#0b0b0b" {...ink} />
      <path d="M24 12v24M15 21h18" {...ink} stroke={ORANGE} strokeWidth={3} />
    </>
  ),
  chip: (
    <>
      <rect x="12" y="12" width="24" height="24" rx="3" fill={PAPER} {...ink} />
      <rect x="18" y="18" width="12" height="12" fill={ORANGE} {...ink} strokeWidth={2} />
      <path d="M18 6v6M24 6v6M30 6v6M18 36v6M24 36v6M30 36v6M6 18h6M6 24h6M6 30h6M36 18h6M36 24h6M36 30h6" {...ink} strokeWidth={2} />
    </>
  ),
  eye: (
    <>
      <path d="M4 24c10-14 30-14 40 0-10 14-30 14-40 0Z" fill={PAPER} {...ink} />
      <circle cx="24" cy="24" r="7" fill="#0b0b0b" {...ink} />
      <circle cx="26" cy="22" r="2" fill={ORANGE} />
    </>
  ),
};

export function MangaGlyph({
  kind,
  size = 28,
  className,
  style,
}: {
  kind: MangaGlyphKind;
  size?: number | string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      fill="none"
      data-ink=""
      data-glyph={kind}
      className={cn("manga-glyph inline-block shrink-0 overflow-visible text-[#0b0b0b] dark:text-[#f4efe6]", className)}
      style={style}
    >
      {GLYPHS[kind]}
    </svg>
  );
}
