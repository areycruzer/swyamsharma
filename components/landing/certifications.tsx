import { ArrowUpRight } from "@/components/shared/site-icons";
import { ExpandableGrid } from "@/components/landing/expandable-grid";
import { MangaGlyph, type MangaGlyphKind } from "@/components/shared/manga-glyph";
import { siteConfig } from "@/config/site";
import type { Certification } from "@/config/types";
import Link from "next/link";

const DEFAULT_VISIBLE_ITEMS = 4;

function credentialGlyph(title: string): MangaGlyphKind {
  const t = title.toLowerCase();
  if (/iso|27001|security associate/.test(t)) return "shield";
  if (/hackathon|winner/.test(t)) return "trophy";
  if (/green|chapter|wiley/.test(t)) return "scroll";
  if (/cyber/.test(t)) return "bug";
  if (/cloud|aws|azure/.test(t)) return "chip";
  return "badge";
}

function renderCertificationItem(item: Certification) {
  return (
    <div key={item.id} className="group relative">
      <Link
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full items-stretch px-4 py-5 transition-colors hover:bg-muted/10"
      >
        <div className="relative z-10 flex min-w-0 flex-1 items-center gap-4">
          <span className="manga-glyph-frame flex size-12 shrink-0 items-center justify-center transition-transform group-hover:-rotate-6">
            <MangaGlyph kind={credentialGlyph(item.title)} size={34} />
          </span>

          <div className="flex min-w-0 grow flex-col">
            <h3 className="truncate text-sm font-medium tracking-tight text-muted-foreground transition-colors group-hover:text-foreground">
              {item.title}
            </h3>
            <p className="truncate font-mono text-[10px] tracking-wider text-muted-foreground/60">
              {item.domain}
              {item.date ? ` • ${item.date}` : ""}
            </p>
          </div>

          <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground/30 transition-all group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[var(--ichigo-orange)]" />
        </div>
      </Link>
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-muted-foreground/5" />
      <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-50 transition-opacity group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-foreground/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
    </div>
  );
}

export function Certifications() {
  const { title, items } = siteConfig.certifications;

  if (!items || items.length === 0) return null;

  const initialItems = items
    .slice(0, DEFAULT_VISIBLE_ITEMS)
    .map(renderCertificationItem);
  const extraItems =
    items.length > DEFAULT_VISIBLE_ITEMS
      ? items.slice(DEFAULT_VISIBLE_ITEMS).map(renderCertificationItem)
      : null;

  // The `#certifications` anchor is owned by the section wrapper in
  // `app/page.tsx`, which renders `<div id={sectionId}>` for every entry in
  // `sectionOrder`. Setting it again here produced a duplicate id: invalid HTML,
  // and the anchor resolved unpredictably.
  return (
    <section className="border-t border-dashed pt-8">
      <h2 className="no-js-visible section-heading mb-3">{title}</h2>

      <ExpandableGrid
        initialItems={initialItems}
        extraItems={extraItems}
        totalCount={items.length}
        itemLabel="credentials"
      />
      <details id="education" className="scroll-mt-20 border-y px-6 text-sm">
        <summary className="cursor-pointer list-none py-4 text-center text-xs text-muted-foreground hover:text-foreground">Education &amp; background <ArrowUpRight className="ml-1 inline size-3.5" /></summary>
        <div className="pb-4 text-muted-foreground">
          <h3 className="font-medium text-foreground">B.Tech, Computer Science and Engineering</h3>
          <p>VIPS Technical Campus, Guru Gobind Singh Indraprastha University.</p>
          <p className="mt-1 font-mono text-xs">Aug 2023–May 2027 (expected) · CGPA 8.9/10</p>
          <p className="mt-2">Coursework includes algorithms, operating systems, databases, computer networks, and object-oriented programming.</p>
          <a href="https://www.ipu.ac.in" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block underline">University</a>
        </div>
      </details>
    </section>
  );
}
