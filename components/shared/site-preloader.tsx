"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./site-preloader.module.css";

const ORANGE = "#f6832e";
const PAPER = "#f4efe6";

type IntroPhase = "draw" | "slash" | "hold" | "reveal" | "static";
type SoundState = "on" | "off" | "awaiting-gesture";

function Katana() {
  return (
    <svg className={styles.katana} viewBox="0 0 1000 80" aria-hidden="true">
      <defs>
        <linearGradient id="kt-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#dfe6ec" />
          <stop offset="0.62" stopColor="#9aa7b3" />
          <stop offset="1" stopColor="#5b6772" />
        </linearGradient>
        <linearGradient id="kt-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe3a3" />
          <stop offset="0.5" stopColor="#c8913a" />
          <stop offset="1" stopColor="#7a5216" />
        </linearGradient>
        <linearGradient id="kt-gleam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <pattern id="kt-wrap" width="22" height="26" patternUnits="userSpaceOnUse">
          <rect width="22" height="26" fill="#111" />
          <path d="M0 0 11 13 0 26M22 0 11 13 22 26" stroke="#2c2c2c" strokeWidth="6" fill="none" />
          <path d="M11 9 15 13 11 17 7 13Z" fill="#e9e1d3" />
        </pattern>
        <clipPath id="kt-blade">
          <path d="M318 30 C520 25 760 20 960 8 L992 14 C960 30 900 40 860 42 C700 47 500 50 318 50Z" />
        </clipPath>
      </defs>

      {/* Blade: steel body, shinogi ridge, hamon temper line, edge. */}
      <path
        d="M318 30 C520 25 760 20 960 8 L992 14 C960 30 900 40 860 42 C700 47 500 50 318 50Z"
        fill="url(#kt-steel)"
        stroke="#0b0b0b"
        strokeWidth="2.5"
      />
      <path d="M318 37 C520 33 760 28 955 14" stroke="#7d8a96" strokeWidth="1.4" fill="none" />
      <path
        d="M318 44 q12 -4 24 0 t24 0 t24 0 t24 -1 t24 0 t24 -1 t24 0 t24 -1 t24 0 t24 -1 t24 -1 t24 0 t24 -1 t24 -2 t24 -1 t24 -2 t24 -2 t24 -2 t24 -3 t24 -3 t24 -3 t24 -4 t24 -5 t24 -5 t20 -6"
        stroke="#ffffff"
        strokeWidth="2"
        fill="none"
        opacity="0.85"
        clipPath="url(#kt-blade)"
      />
      <path d="M330 49 C520 47 720 44 860 41 C905 39 950 30 990 15" stroke="#fff" strokeWidth="1.2" fill="none" />
      <g clipPath="url(#kt-blade)">
        <rect className={styles.gleam} x="-160" y="0" width="160" height="80" fill="url(#kt-gleam)" />
      </g>

      {/* Habaki collar. */}
      <path d="M296 27h24v26h-24Z" fill="url(#kt-gold)" stroke="#0b0b0b" strokeWidth="2.5" />
      <path d="M302 30v20M310 30v20" stroke="#fff6dc" strokeWidth="1" opacity="0.6" />

      {/* Tsuba guard. */}
      <ellipse cx="286" cy="40" rx="12" ry="34" fill="#141414" stroke="#0b0b0b" strokeWidth="2.5" />
      <ellipse cx="286" cy="40" rx="9" ry="30" fill="none" stroke="url(#kt-gold)" strokeWidth="2.5" />
      <path d="M282 18c4 6 4 10 0 14M282 48c4 6 4 10 0 14" stroke={ORANGE} strokeWidth="1.6" fill="none" />

      {/* Tsuka handle with diamond wrap. */}
      <path d="M40 28 L272 30 L272 50 L40 52 Q28 40 40 28Z" fill="url(#kt-wrap)" stroke="#0b0b0b" strokeWidth="2.5" />
      <path d="M250 30v20M70 29v22" stroke="url(#kt-gold)" strokeWidth="6" />
      <path d="M18 30h24v20H18Q8 40 18 30Z" fill="url(#kt-gold)" stroke="#0b0b0b" strokeWidth="2.5" />
      <path d="M14 40 C-10 46 -6 66 8 70" stroke={ORANGE} strokeWidth="3" fill="none" />
    </svg>
  );
}

/** Synthesised katana: a metallic draw ring, a filtered-noise whoosh, and a low cut thump. */
function playSlash(ac: AudioContext) {
  try {
    const now = ac.currentTime;
    const master = ac.createGain();
    master.gain.value = 0.55;
    master.connect(ac.destination);

    const noise = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource();
    src.buffer = noise;
    const band = ac.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 1.4;
    band.frequency.setValueAtTime(600, now);
    band.frequency.exponentialRampToValueAtTime(7000, now + 0.18);
    band.frequency.exponentialRampToValueAtTime(1200, now + 0.38);
    const whoosh = ac.createGain();
    whoosh.gain.setValueAtTime(0.0001, now);
    whoosh.gain.exponentialRampToValueAtTime(1, now + 0.1);
    whoosh.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    src.connect(band).connect(whoosh).connect(master);
    src.start(now);

    for (const [freq, level] of [[2637, 0.18], [3951, 0.1], [5274, 0.06]] as const) {
      const osc = ac.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      const ring = ac.createGain();
      ring.gain.setValueAtTime(0.0001, now + 0.16);
      ring.gain.exponentialRampToValueAtTime(level, now + 0.18);
      ring.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
      osc.connect(ring).connect(master);
      osc.start(now + 0.16);
      osc.stop(now + 1.2);
    }

    const thump = ac.createOscillator();
    thump.frequency.setValueAtTime(140, now + 0.36);
    thump.frequency.exponentialRampToValueAtTime(40, now + 0.6);
    const tg = ac.createGain();
    tg.gain.setValueAtTime(0.0001, now + 0.36);
    tg.gain.exponentialRampToValueAtTime(0.9, now + 0.38);
    tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    thump.connect(tg).connect(master);
    thump.start(now + 0.36);
    thump.stop(now + 0.75);
  } catch {
    // Keep the intro running if the sound effect fails.
  }
}

function NameCard({ hidden }: { hidden?: boolean }) {
  const lines = (
    <>
      <span className={styles.nameLine}>SWYAM</span>
      <span className={styles.nameLine}>SHARMA</span>
    </>
  );
  return (
    <div className={styles.content} aria-hidden={hidden || undefined}>
      <div className={styles.metaRow}>
        <span className={styles.metaDot} aria-hidden="true" />
        <span className={styles.meta}>VOL. 01 / SOFTWARE ENGINEER</span>
      </div>
      <div className={styles.nameGroup}>
        <div className={styles.nameMask}>
          {hidden ? (
            <div className={styles.name}>{lines}</div>
          ) : (
            <p className={styles.name}>{lines}</p>
          )}
        </div>
        <span className={styles.impact} aria-hidden="true">
          ZAN!
        </span>
      </div>
      <span className={styles.meta}>NEW DELHI · INK &amp; STEEL</span>
    </div>
  );
}

export function SitePreloader() {
  const pathname = usePathname();
  const skipRef = useRef<HTMLButtonElement>(null);
  const audio = useRef<{ context: AudioContext; played: boolean } | null>(null);
  const soundCueReached = useRef(false);
  const [phase, setPhase] = useState<IntroPhase>("draw");
  // The root layout persists across navigation. Only a document opened on Home starts the intro.
  const [visible, setVisible] = useState(pathname === "/");
  const [cutAngle, setCutAngle] = useState(27);
  const [sound, setSound] = useState<SoundState>("on");
  const awaitingGesture = sound === "awaiting-gesture";

  const stopAudio = useCallback(() => {
    const current = audio.current;
    audio.current = null;
    if (current) void current.context.close().catch(() => {});
  }, []);

  const playIntroSound = useCallback(() => {
    const current = audio.current;
    if (!soundCueReached.current || !current || current.played || current.context.state !== "running") return;

    current.played = true;
    playSlash(current.context);
  }, []);

  const resumeAudio = useCallback(() => {
    const AudioContextClass =
      window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      const context = audio.current?.context ?? new AudioContextClass();
      audio.current ??= { context, played: false };
      // An autoplay-blocked resume can stay pending until the visitor taps.
      queueMicrotask(() => {
        if (audio.current?.context === context && context.state !== "running") {
          setSound("awaiting-gesture");
        }
      });
      void context
        .resume()
        .then(() => {
          if (audio.current?.context !== context || context.state !== "running") return;
          setSound("on");
          playIntroSound();
        })
        .catch(() => {
          // The sound button can retry within a user gesture.
        });
    } catch {
      // Keep the intro visible when the browser cannot initialize audio.
    }
  }, [playIntroSound]);

  const toggleSound = () => {
    if (sound === "on") {
      stopAudio();
      setSound("off");
    } else {
      resumeAudio();
    }
  };

  const dismiss = useCallback(() => {
    stopAudio();
    setVisible(false);
  }, [stopAudio]);

  useEffect(() => {
    if (!visible) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    resumeAudio();
    skipRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    const angle =
      (Math.atan2(window.innerHeight * 0.58, window.innerWidth * 1.1) * 180) / Math.PI;
    const tAngle = window.setTimeout(() => setCutAngle(angle), 0);

    const showSoundCue = (nextPhase: "slash" | "static") => {
      soundCueReached.current = true;
      setPhase(nextPhase);
      playIntroSound();
    };

    const timers = reduced
      ? [window.setTimeout(() => showSoundCue("static"), 0), window.setTimeout(dismiss, 1400)]
      : [
          window.setTimeout(() => showSoundCue("slash"), 1150),
          window.setTimeout(() => setPhase("hold"), 1550),
          window.setTimeout(() => setPhase("reveal"), 2050),
          window.setTimeout(dismiss, 2700),
        ];

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(tAngle);
      timers.forEach((t) => window.clearTimeout(t));
      stopAudio();
    };
  }, [dismiss, playIntroSound, resumeAudio, stopAudio, visible]);

  if (!visible) return null;
  if (pathname !== "/") {
    setVisible(false);
    return null;
  }

  return (
    <div
      data-site-preloader=""
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-label="Swyam Sharma portfolio introduction"
      className={styles.preloader}
      style={{ "--cut-angle": `${cutAngle}deg` } as CSSProperties}
      onClick={(event) => {
        if (awaitingGesture && event.target instanceof Element && !event.target.closest("button")) {
          resumeAudio();
        }
      }}
    >
      {[0, 1].map((index) => (
        <div
          key={index}
          className={`${styles.half} ${index === 0 ? styles.halfUpper : styles.halfLower}`}
          aria-hidden={index === 1 || undefined}
        >
          <div className={styles.speedLines} aria-hidden="true" />
          <div className={styles.panelFrame} aria-hidden="true" />
          <NameCard hidden={index === 1} />
        </div>
      ))}
      <svg className={styles.cutLine} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="-5" y1="21" x2="105" y2="79" stroke={PAPER} strokeWidth="0.9" />
        <line x1="-5" y1="22" x2="105" y2="80" stroke={ORANGE} strokeWidth="0.5" />
      </svg>
      <div className={styles.flash} aria-hidden="true" />
      <div className={styles.katanaTrack} aria-hidden="true">
        <div className={styles.katanaSpin}>
          <Katana />
        </div>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label={awaitingGesture ? undefined : "Intro sound"}
          aria-pressed={awaitingGesture ? undefined : sound === "on"}
          onClick={toggleSound}
          className={styles.controlButton}
        >
          {awaitingGesture ? "Play sound" : `Sound ${sound}`}
        </button>
        <button ref={skipRef} type="button" onClick={dismiss} className={styles.controlButton}>
          Skip intro
        </button>
      </div>
    </div>
  );
}
