import type { CSSProperties } from "react";
import { MangaGlyph, type MangaGlyphKind } from "@/components/shared/manga-glyph";
import { cn } from "@/lib/utils";

const SITE_GLYPHS: Record<string, MangaGlyphKind> = {
  "sun-burst": "burst",
  "solid-star": "star",
  starfish: "star",
  "lightning-bolt": "bolt",
  "flower-red": "burst",
  "six-star": "star",
  "pink-dino": "bug",
  "flower-yellow": "burst",
  "red-crab": "bug",
  spiral: "spiral",
  asterisk: "burst",
  "star-outline": "star",
  earth: "earth",
  "peace-hand": "sword",
  coffee: "coffee",
  "app-badge": "badge",
};

const STICKER_DIMENSIONS = {
  "sun-burst": { width: 256, height: 256 },
  "solid-star": { width: 256, height: 256 },
  starfish: { width: 256, height: 256 },
  "lightning-bolt": { width: 256, height: 256 },
  "flower-red": { width: 256, height: 256 },
  "six-star": { width: 256, height: 256 },
  "pink-dino": { width: 256, height: 256 },
  "flower-yellow": { width: 256, height: 256 },
  "red-crab": { width: 256, height: 256 },
  spiral: { width: 256, height: 256 },
  asterisk: { width: 256, height: 256 },
  "star-outline": { width: 256, height: 256 },
  earth: { width: 256, height: 256 },
  "peace-hand": { width: 289, height: 301 },
  coffee: { width: 464, height: 464 },
  "app-badge": { width: 505, height: 246 },
} as const;

export type SiteStickerName = keyof typeof STICKER_DIMENSIONS;

export interface SiteStickerProps {
  name: SiteStickerName;
  size?: number | string;
  width?: number | string;
  height?: number | string;
  loading?: "eager" | "lazy";
  className?: string;
  style?: CSSProperties;
  "aria-hidden"?: boolean | "true" | "false";
}

export function SiteSticker({
  name,
  size,
  height,
  className,
  style,
}: SiteStickerProps) {
  const resolvedHeight = height ?? size ?? STICKER_DIMENSIONS[name].height;

  return (
    <MangaGlyph
      kind={SITE_GLYPHS[name]}
      size={resolvedHeight}
      className={cn("select-none", className)}
      style={{ width: resolvedHeight, height: resolvedHeight, ...style }}
    />
  );
}

export function PeaceHandSticker({
  loading = "eager",
  ...props
}: Omit<SiteStickerProps, "name">) {
  return <SiteSticker name="peace-hand" loading={loading} {...props} />;
}
