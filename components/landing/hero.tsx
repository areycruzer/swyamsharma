"use client";

import { AboutIllustration } from "@/components/landing/about-illustration";
import { HeroName } from "@/components/landing/hero-name";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { SiteSticker } from "@/components/shared/site-sticker";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { heroConfig } from "@/config/hero";
import { personalClientConfig } from "@/config/site-client";
import { trackEvent } from "@/lib/analytics";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useHaptic } from "react-haptic";

import styles from "./hero.module.css";

const locationTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: personalClientConfig.location.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

export function Hero() {
  const { vibrate } = useHaptic();
  const vibrateAudio = useRef<HTMLAudioElement>(null);
  const lastWaveTrackRef = useRef<number>(0);
  const [isLocationTooltipOpen, setIsLocationTooltipOpen] = useState(false);
  const [locationTime, setLocationTime] = useState<string | null>(null);

  const [beforeHighlight, afterHighlight] = heroConfig.description.split(
    heroConfig.descriptionHighlight,
  );
  const headlineAfter = heroConfig.headlineAfter
    ? /^[.,!?;:]/.test(heroConfig.headlineAfter)
      ? heroConfig.headlineAfter
      : ` ${heroConfig.headlineAfter}`
    : "";

  const handleWaveAudio = (play: boolean, interactionType: "hover" | "touch" = "hover") => {
    const audio = vibrateAudio.current;
    if (!audio) {
      return;
    }

    if (play) {
      const now = Date.now();
      if (now - lastWaveTrackRef.current > 5000) {
        trackEvent("hero_wave_hovered", { interaction_type: interactionType });
        lastWaveTrackRef.current = now;
      }
      audio.currentTime = 0;
      audio.playbackRate = 1;
      audio.volume = 0.6;
      audio.play().catch(() => {});
      return;
    }

    audio.pause();
    audio.currentTime = 0;
  };

  useEffect(() => {
    if (!isLocationTooltipOpen) return;

    const updateLocationTime = () => {
      setLocationTime(locationTimeFormatter.format(new Date()));
    };

    updateLocationTime();
    const intervalId = window.setInterval(updateLocationTime, 1000);

    return () => window.clearInterval(intervalId);
  }, [isLocationTooltipOpen]);

  useEffect(() => {
    const vibrate = vibrateAudio.current;

    return () => {
      vibrate?.pause();
    };
  }, []);

  return (
    <section className="relative z-20 space-y-4 px-6 pt-0">
      <div className="flex flex-col items-start gap-2">
        <div className="w-full min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 max-sm:justify-between">
            <div className="flex min-w-0 items-center gap-1 text-xl  font-mono font-semibold tracking-wide sm:text-2xl">
            <HeroName name={heroConfig.greeting} alias={heroConfig.alias} />
            <span className={`${styles.wave} no-js-visible flex items-center`}>
              <span
                className="inline-block text-xl leading-none"
                onMouseEnter={() => {
                  vibrate();
                  handleWaveAudio(true, "hover");
                }}
                onMouseLeave={() => handleWaveAudio(false)}
                onFocus={() => handleWaveAudio(true, "hover")}
                onBlur={() => handleWaveAudio(false)}
                onTouchStart={() => handleWaveAudio(true, "touch")}
                onTouchEnd={() => handleWaveAudio(false)}
              >
                {typeof heroConfig.waveEmoji === "string" ? (
                  <span
                    className="inline-block hover:animate-wave"
                    style={{ transformOrigin: "70% 70%" }}
                  >
                    {heroConfig.waveEmoji}
                  </span>
                ) : (
                  <heroConfig.waveEmoji
                    size="1em"
                    loading="eager"
                    style={{ display: "block" }}
                    className="transition-transform duration-200 ease-out motion-safe:hover:scale-110 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                )}
              </span>
            </span>
            </div>
            <span
              aria-hidden="true"
              className={`${styles.dot} no-js-visible size-2 rounded-full bg-muted ring-1 ring-inset ring-muted max-sm:hidden`}
            />
            <Tooltip onOpenChange={setIsLocationTooltipOpen}>
              <TooltipTrigger
                className="group micro-transition flex min-h-4 shrink-0 items-center whitespace-nowrap rounded-sm text-xs text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20 hover:text-foreground sm:text-sm"
              >
                <span className={`${styles.location} no-js-visible flex items-center gap-1.5`}>
                  <SiteSticker
                    name="earth"
                    size={18}
                    loading="eager"
                    style={{ display: "block" }}
                    className="shrink-0 transition-transform duration-300 ease-out motion-safe:group-hover:rotate-12 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:rotate-12 motion-safe:group-focus-visible:scale-110 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                  <span className="inline-block font-sans">
                    {personalClientConfig.location.label}
                  </span>
                </span>
              </TooltipTrigger>
              <TooltipContent>
                <span className="font-sans text-xs tracking-wider">
                  {locationTime ?? "--:--:--"}
                </span>
              </TooltipContent>
            </Tooltip>
          </div>

          <h1
            className={`${styles.headline} no-js-visible text-lg sm:text-sm md:text-lg font-semibold leading-[1.05] tracking-tight text-balance`}
          >
            <span className="whitespace-nowrap">
              {heroConfig.headlineBefore} {heroConfig.highlightedPhrases[0]}
            </span>{" "}
            <span className="whitespace-nowrap">
              in {heroConfig.highlightedPhrases[1]}
            </span>
            {headlineAfter}
          </h1>

          <p
            className={`${styles.description} no-js-visible mt-2 text-sm text-muted-foreground max-sm:text-xs`}
          >
            {afterHighlight === undefined ? (
              heroConfig.description
            ) : (
              <>
                {beforeHighlight}
                <a href={heroConfig.descriptionHref} className="underline decoration-border underline-offset-4 hover:text-foreground focus-visible:text-foreground">
                  {heroConfig.descriptionHighlight}
                </a>
                {afterHighlight}
              </>
            )}
          </p>
          <ul aria-label="Recognition highlights" className="space-y-2 border-t border-dashed pt-3 text-pretty text-xs leading-relaxed text-muted-foreground sm:text-sm">
            <li className="flex items-start gap-2">
              <span className="shrink-0"><AboutIllustration kind="plane" /></span>
              <span>
                <strong className="font-medium text-foreground">AICTE selected me to represent India</strong>{" "}
                at the Singapore–India Hackathon. Our six-person team built{" "}
                <Link href="/project/lore" target="_blank" rel="noopener noreferrer" prefetch={false} className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-current">Lore</Link>{" "}
                at Singapore Management University and placed in the Singtel track’s top five.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex w-12 shrink-0 justify-center pt-0.5">
                <PortfolioSticker name="activity-competing" size={26} />
              </span>
              <span>
                <strong className="font-medium text-foreground">National winner, Smart India Hackathon 2025.</strong>{" "}
                I led development of{" "}
                <Link href="/project/shree-anna" target="_blank" rel="noopener noreferrer" prefetch={false} className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-current">Shree Anna</Link>,{" "}
                Team LifelineX’s mobile marketplace for the millet supply chain.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="shrink-0"><AboutIllustration kind="browser" /></span>
              <span>
                <strong className="font-medium text-foreground">Earned $3,000+ in bug bounties</strong>{" "}
                across programs including Axon Ivy, Hunter, and Reown.
              </span>
            </li>
          </ul>
        </div>
      </div>

      <audio src="/vibration.mp3" ref={vibrateAudio} loop preload="none" />
    </section>
  );
}
