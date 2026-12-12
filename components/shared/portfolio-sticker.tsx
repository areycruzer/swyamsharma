import { MangaGlyph, type MangaGlyphKind } from "@/components/shared/manga-glyph";
import type { ComponentIcon } from "@/config/types";

export type NavigationStickerName = "nav-home" | "nav-components" | "nav-testimonials" | "nav-sponsor";

export type DiscordActivityStickerName =
  | "activity-music"
  | "activity-watching"
  | "activity-playing"
  | "activity-streaming"
  | "activity-coding"
  | "activity-competing"
  | "activity-generic";

type PortfolioStickerName =
  | ComponentIcon
  | "work-open"
  | "work-closed"
  | NavigationStickerName
  | DiscordActivityStickerName;

const GLYPH_FOR: Record<string, MangaGlyphKind> = {
  usage: "chip",
  bookshelf: "scroll",
  testimonial: "chat",
  reactions: "burst",
  todo: "badge",
  globe: "earth",
  terminal: "terminal",
  git: "spiral",
  folder: "folder",
  blur: "eye",
  slider: "bolt",
  carousel: "star",
  models: "chip",
  channels: "chat",
  "work-open": "sword",
  "work-closed": "shield",
  "nav-home": "home",
  "nav-components": "bolt",
  "nav-testimonials": "chat",
  "nav-sponsor": "star",
  "activity-music": "music",
  "activity-watching": "eye",
  "activity-playing": "sword",
  "activity-streaming": "burst",
  "activity-coding": "terminal",
  "activity-competing": "trophy",
  "activity-generic": "star",
};

export function PortfolioSticker({
  name,
  size = 64,
  className,
}: {
  name: PortfolioStickerName;
  size?: number | string;
  className?: string;
}) {
  return <MangaGlyph kind={GLYPH_FOR[name] ?? "star"} size={size} className={className} />;
}
