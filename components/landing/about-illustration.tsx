import { MangaGlyph, type MangaGlyphKind } from "@/components/shared/manga-glyph";
import type { AboutItem } from "@/config/types";

type IllustrationKind = AboutItem["illustration"] | "trophy";

const GLYPH: Record<IllustrationKind, MangaGlyphKind> = {
  browser: "bug",
  notebook: "scroll",
  plane: "plane",
  trophy: "trophy",
};

/** Small inked panels that sit on the text baseline. */
export function AboutIllustration({ kind }: { kind: IllustrationKind }) {
  return (
    <span className="manga-glyph-frame mx-0.5 inline-flex size-10 items-center justify-center align-[-0.6em]">
      <MangaGlyph kind={GLYPH[kind]} size={30} />
    </span>
  );
}
