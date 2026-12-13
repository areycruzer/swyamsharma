"use client";

import { BOT_LABEL, PixelBot, type PixelBotKind } from "@/components/shared/pixel-bot";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { useState } from "react";

const CREW: { kind: PixelBotKind; role: string; quip: string }[] = [
  { kind: "claude", role: "Pair programmer", quip: "I refactored it. Again." },
  { kind: "grok", role: "Research sidekick", quip: "Found 3 papers & a meme." },
  { kind: "cursor", role: "Editor HQ", quip: "Tab. Tab. Tab. Shipped." },
  { kind: "codex", role: "Night-shift coder", quip: "PR is up. Go sleep." },
  { kind: "gemini", role: "Second opinion", quip: "Have you tried… tests?" },
  { kind: "copilot", role: "Autocomplete ninja", quip: "I guessed your next line." },
];

export function AiCrew() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<PixelBotKind | null>(null);

  return (
    <LazyMotion features={domAnimation}>
      <section className="border-t border-dashed px-6 pt-4" aria-labelledby="ai-crew-title">
        <h2 id="ai-crew-title">My bot crew</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          The agents I build with every day. Hover one to hear from it.
        </p>
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {CREW.map((bot, i) => (
            <li key={bot.kind} className="relative">
              <m.button
                type="button"
                className="manga-glyph-frame flex w-full flex-col items-center gap-1.5 px-1 pb-2 pt-3"
                onPointerEnter={() => setActive(bot.kind)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(bot.kind)}
                onBlur={() => setActive(null)}
                onClick={() => setActive((cur) => (cur === bot.kind ? null : bot.kind))}
                initial={reduce ? false : { opacity: 0, y: 14, rotate: i % 2 ? 4 : -4 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                whileHover={reduce ? undefined : { y: -4, rotate: i % 2 ? 3 : -3 }}
                whileTap={reduce ? undefined : { scale: 0.92 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: "spring", stiffness: 300, damping: 16, delay: reduce ? 0 : i * 0.05 }}
              >
                <m.span
                  animate={
                    reduce
                      ? undefined
                      : active === bot.kind
                        ? { y: [0, -10, 0, -5, 0] }
                        : { y: [0, -2, 0] }
                  }
                  transition={
                    active === bot.kind
                      ? { duration: 0.6 }
                      : { duration: 2.2 + i * 0.2, repeat: Infinity, ease: "easeInOut" }
                  }
                >
                  <PixelBot kind={bot.kind} size={44} />
                </m.span>
                <span className="font-manga text-base leading-none">{BOT_LABEL[bot.kind]}</span>
                <span className="text-center text-[10px] leading-tight text-muted-foreground">{bot.role}</span>
              </m.button>
              {active === bot.kind && (
                <m.span
                  role="status"
                  className="pointer-events-none absolute -top-9 left-1/2 z-10 w-max max-w-[11rem] -translate-x-1/2 rounded-[10px_14px_10px_12px] border-2 border-current bg-background px-2 py-1 text-[11px] font-medium shadow-[2px_2px_0_var(--ichigo-orange)]"
                  initial={{ opacity: 0, scale: 0.6, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                >
                  {bot.quip}
                </m.span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </LazyMotion>
  );
}
