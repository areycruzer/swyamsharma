"use client";

import { MangaGlyph, type MangaGlyphKind } from "@/components/shared/manga-glyph";
import { work, type Role } from "@/config/portfolio-record";
import { ChevronDown } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";

function glyphFor(role: Role): MangaGlyphKind {
  const t = `${role.organization} ${role.title}`.toLowerCase();
  if (/forensic|police|cyber/.test(t)) return "shield";
  if (/sustainab/.test(t)) return "earth";
  if (/founder|lead|head/.test(t)) return "sword";
  if (/career|core member/.test(t)) return "chat";
  if (/electron|sales|revsage/.test(t)) return "bolt";
  if (/full-stack/.test(t)) return "chip";
  return "terminal";
}

function Entry({ role, index }: { role: Role; index: number }) {
  const reduce = useReducedMotion();
  return (
    <m.li
      className="relative"
      initial={reduce ? false : { opacity: 0, x: -18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22, delay: reduce ? 0 : Math.min(index, 4) * 0.04 }}
    >
      <details name="experience" className="group">
        <summary className="relative flex min-h-11 cursor-pointer list-none items-center gap-3 pl-14 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
          <m.span
            className="manga-glyph-frame absolute left-0 top-0 flex size-10 items-center justify-center bg-background"
            whileHover={reduce ? undefined : { rotate: -10, scale: 1.1 }}
          >
            <MangaGlyph kind={glyphFor(role)} size={28} />
          </m.span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-manga text-lg leading-tight">{role.organization}</span>
              {role.period && (
                <span className="rounded-sm bg-foreground px-1.5 py-px font-mono text-[10px] text-background">
                  {role.period}
                </span>
              )}
            </span>
            <span className="block text-xs font-semibold text-[var(--ichigo-orange)]">{role.title}</span>
          </span>
          <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-muted-foreground group-hover:text-foreground group-open:rotate-180 group-open:text-[var(--ichigo-orange)]" />
        </summary>
        <p className="mt-1.5 pl-14 text-sm leading-relaxed text-muted-foreground">{role.summary}</p>
      </details>
    </m.li>
  );
}

export function ExperienceTimeline() {
  return (
    <LazyMotion features={domAnimation}>
      <section className="border-t border-dashed pt-8" aria-labelledby="experience-title">
        <h2 id="experience-title" className="section-heading mb-3">Experience</h2>
        <div className="px-6">
        <ol className="relative mt-5 space-y-6 before:absolute before:bottom-2 before:left-5 before:top-2 before:w-0.5 before:bg-[repeating-linear-gradient(var(--foreground)_0_6px,transparent_6px_10px)]">
          {work.map((role, i) => (
            <Entry key={role.organization} role={role} index={i} />
          ))}
        </ol>
        </div>
      </section>
    </LazyMotion>
  );
}
