"use client";

import { VerseText } from "@/components/verse-text";
import { useState, type CSSProperties } from "react";
import styles from "./hero-name.module.css";

const nameInk = {
  "--vt-ink": "var(--foreground)",
  "--vt-blend": "var(--verse-text-blend, multiply)",
  "--vt-leading": "inherit",
} as CSSProperties;

export function HeroName({ name, alias }: { name: string; alias: string }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className={styles.nameplate} data-revealed={revealed}>
      <div className={styles.name} aria-hidden="true">
        <VerseText text={name} className="font-serif" style={nameInk} />
      </div>
      <span className={styles.alias} aria-hidden="true">{alias}</span>
      <span className={styles.speedLines} aria-hidden="true" />
      <span className={styles.cut} aria-hidden="true" />
      <span className={styles.spark} aria-hidden="true" />
      <button
        type="button"
        className={styles.trigger}
        aria-label={`${name}, also known as ${alias}`}
        aria-pressed={revealed}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setRevealed(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse" && !event.currentTarget.matches(":focus-visible")) {
            setRevealed(false);
          }
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) setRevealed(true);
        }}
        onBlur={() => setRevealed(false)}
        onClick={() => setRevealed((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setRevealed(false);
        }}
      />
    </div>
  );
}
