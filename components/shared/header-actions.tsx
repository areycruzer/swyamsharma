"use client";

import { Kbd } from "@/components/ui/kbd";
import { AnimationSoundButton } from "@/components/shared/animation-sound-button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { m } from "motion/react";
import { revealOnMount } from "@/lib/motion";
import dynamic from "next/dynamic";
import { bannerClientConfig } from "@/config/site-client";
import { trackEvent } from "@/lib/analytics";
import { MangaGlyph } from "@/components/shared/manga-glyph";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState } from "react";
import { navigationConfig } from "@/config/navigation";
import styles from "./site-header.module.css";

const SiteCommandPalette = dynamic(
  () =>
    import("@/components/shared/site-command-palette").then(
      (mod) => mod.SiteCommandPalette,
    ),
  { ssr: false },
);

export function HeaderActions({ showAnimationSound }: { showAnimationSound: boolean }) {
  const { setTheme, resolvedTheme } = useTheme();
  const themeAudioRef = useRef<HTMLAudioElement>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteMounted, setPaletteMounted] = useState(false);

  const playThemeAudio = () => {
    if (themeAudioRef.current) {
      themeAudioRef.current.currentTime = 0;
      themeAudioRef.current.play().catch(() => {});
    }
  };

  const toggleTheme = useCallback((method: "button" | "shortcut_key" = "button") => {
    playThemeAudio();
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    trackEvent("theme_toggled", {
      theme: nextTheme,
      method,
    });
    setTheme(nextTheme);
  }, [resolvedTheme, setTheme]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement).isContentEditable
      ) {
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteMounted(true);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (
        e.key.toLowerCase() === bannerClientConfig.themeShortcut.toLowerCase()
      ) {
        e.preventDefault();
        toggleTheme("shortcut_key");
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [toggleTheme]);

  useEffect(() => {
    const themeAudio = themeAudioRef.current;
    return () => {
      themeAudio?.pause();
    };
  }, []);

  return (
    <>
      <m.div
        {...revealOnMount({ y: -10 })}
        className="pointer-events-auto flex shrink-0 items-center"
      >
        {showAnimationSound && <AnimationSoundButton />}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label={navigationConfig.search}
              onClick={() => {
                setPaletteMounted(true);
                setPaletteOpen(true);
              }}
              className={`${styles.utility} cursor-pointer`}
            >
              <span className={styles.utilityFace}><MangaGlyph kind="search" size={22} /></span>
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p className="flex items-center gap-1">{navigationConfig.search} <Kbd>Ctrl / ⌘</Kbd> <Kbd>K</Kbd></p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label={bannerClientConfig.themeToggleLabel}
              className={`${styles.utility} cursor-pointer`}
              onClick={() => toggleTheme("button")}
            >
              <span className={styles.utilityFace}>
                <span className={styles.sun}><MangaGlyph kind="sun" size={22} /></span>
                <span className={styles.moon}><MangaGlyph kind="moon" size={22} /></span>
              </span>
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{bannerClientConfig.themeTooltip} <Kbd>{bannerClientConfig.themeShortcut}</Kbd></p>
          </TooltipContent>
        </Tooltip>
      </m.div>

      <audio
        ref={themeAudioRef}
        src={bannerClientConfig.switchAudioSrc}
        preload="none"
      />

      {paletteMounted && (
        <SiteCommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      )}
    </>
  );
}
