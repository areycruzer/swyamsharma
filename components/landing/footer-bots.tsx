"use client";

import { MangaGlyph } from "@/components/shared/manga-glyph";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { FluffyBot, type FluffyMood } from "./fluffy-bot";
import styles from "./footer-bots.module.css";

type BotKind = "claude" | "grok" | "codex" | "gemini";
type Act =
  | "hop" | "spin" | "flip" | "dance" | "stretch" | "shake" | "faint"
  | "grow" | "tiny" | "sneeze" | "moonwalk" | "wobble" | "rocket" | "squish";
type Line = { text: string; act: Act };

const KINDS: BotKind[] = ["grok", "claude", "codex", "gemini"];
const SIZE = 54;

const LOOK: Record<BotKind, { tint: string; mood: FluffyMood }> = {
  claude: { tint: "#f6b48a", mood: "excited" },
  grok: { tint: "#e8e8ee", mood: "focused" },
  codex: { tint: "#b9f0d8", mood: "sleepy" },
  gemini: { tint: "#c9c4ff", mood: "happy" },
};

const SHARED: Line[] = [
  { text: "Watch me backflip!", act: "flip" },
  { text: "I'm a helicopter now", act: "spin" },
  { text: "Robot dance break!", act: "dance" },
  { text: "Stretchy mode: ON", act: "stretch" },
  { text: "TOO MUCH CAFFEINE", act: "shake" },
  { text: "*faints dramatically*", act: "faint" },
  { text: "Behold my final form!", act: "grow" },
  { text: "Shrink ray, pew pew", act: "tiny" },
  { text: "Achoo! Dust in my fans", act: "sneeze" },
  { text: "Moonwalking on the README", act: "moonwalk" },
  { text: "To the moooon!", act: "rocket" },
  { text: "Jelly physics engaged", act: "wobble" },
];

const OWN: Record<BotKind, Line[]> = {
  claude: [{ text: "Where did that bug go?!", act: "spin" }, { text: "Bug hunting is cardio", act: "hop" }],
  grok: [{ text: "git push --force… kidding", act: "shake" }, { text: "It works on my machine", act: "dance" }],
  codex: [{ text: "5 more minutes…", act: "faint" }, { text: "I was NOT sleeping", act: "rocket" }],
  gemini: [{ text: "Juggling 3 PRs", act: "wobble" }, { text: "Ta-daaa!", act: "grow" }],
};

const WALK_LINES = ["Exploring…", "Nice grid line", "Ooh, a heading!", "Parkour!", "Hello down there"];
const THROW_LINES = ["WHEEEE!", "AAAAAH!", "I can fly?!", "Put me dooown!"];
const ROLL_LINES = ["Rolling rolling rolling", "Dizzy…", "Weeeee~"];
const CLIMB_LINES = ["Climbing the frame!", "Wall run!", "Almost there…"];
const LAND_LINES = ["Nailed it.", "Ouch!", "Ten out of ten landing", "Again! Again!"];

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

type Platform = { y: number; l: number; r: number };
type Mode = "idle" | "walk" | "fall" | "roll" | "climb" | "drag";
type Body = {
  x: number; y: number; vx: number; vy: number; rot: number;
  mode: Mode; dir: 1 | -1; plat: Platform | null; wall: -1 | 1;
  timer: number; clicks: number[];
};
type View = { line: string | null; act: Act | null; mode: Mode; dir: 1 | -1 };

const GRAVITY = 0.6;
const noopSubscribe = () => () => {};

function collectPlatforms(): { plats: Platform[]; wallL: number; wallR: number } {
  const sx = window.scrollX;
  const sy = window.scrollY;
  const surface = document.querySelector("[data-site-surface]")?.getBoundingClientRect();
  const wallL = surface ? surface.left + sx : 0;
  const wallR = surface ? surface.right + sx : document.documentElement.clientWidth;
  const plats: Platform[] = [];
  document
    .querySelectorAll("[data-site-surface] section, [data-site-surface] h2, [data-site-surface] li, [data-bot-ground]")
    .forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 40 || r.height === 0) return;
      plats.push({ y: r.top + sy, l: Math.max(r.left + sx, wallL), r: Math.min(r.right + sx, wallR) });
    });
  const ground = document.querySelector("[data-bot-ground]")?.getBoundingClientRect();
  plats.push({
    y: ground ? ground.top + sy : document.documentElement.scrollHeight - 2,
    l: wallL,
    r: wallR,
  });
  return { plats, wallL, wallR };
}

export function FooterBots() {
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [views, setViews] = useState<View[]>(() =>
    KINDS.map(() => ({ line: null, act: null, mode: "idle", dir: 1 })),
  );
  const bodies = useRef<Body[]>([]);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const timers = useRef<number[]>([]);
  const dragInfo = useRef<{ i: number; pointerId: number; dx: number; dy: number; lx: number; ly: number; lt: number; moved: boolean } | null>(null);

  const setView = (i: number, patch: Partial<View>) =>
    setViews((prev) => prev.map((v, j) => (j === i ? { ...v, ...patch } : v)));

  const say = (i: number, line: string, act: Act | null = null, ms = 1800) => {
    window.clearTimeout(timers.current[i]);
    setView(i, { line, act });
    if (act === "rocket") {
      const b = bodies.current[i];
      b.vy = -16;
      b.vx = (Math.random() - 0.5) * 4;
      b.mode = "fall";
      b.plat = null;
    }
    timers.current[i] = window.setTimeout(() => setView(i, { line: null, act: null }), ms);
  };

  useEffect(() => {
    if (!mounted) return;
    const groundEl = document.querySelector("[data-bot-ground]");
    const ground = groundEl?.getBoundingClientRect();
    const gy = ground ? ground.top + window.scrollY : document.documentElement.scrollHeight - 40;
    const gl = ground ? ground.left + window.scrollX : 0;
    const gw = ground ? ground.width : 600;
    bodies.current = KINDS.map((_, i) => ({
      x: gl + gw * (0.16 + i * 0.22), y: gy - 40, vx: 0, vy: 0, rot: 0,
      mode: "fall", dir: i % 2 ? -1 : 1, plat: null, wall: 1, timer: 60 + i * 40, clicks: [],
    }));

    const visible = new Set<Element>();
    const speechTimers = timers.current;
    let world: ReturnType<typeof collectPlatforms> | undefined;
    let groundY = gy;
    let refreshAt = 0;
    let raf = 0;
    const step = (now: number) => {
      if (!visible.size && !dragInfo.current) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(step);
      if (!world || now >= refreshAt) {
        world = collectPlatforms();
        refreshAt = now + 900;
        // Expanding a section can move the floor while the simulation is asleep.
        const floorY = world.plats[world.plats.length - 1].y;
        for (const body of bodies.current) {
          if (body.y === groundY && body.mode !== "drag") body.y = floorY;
        }
        groundY = floorY;
      }
      const { plats, wallL, wallR } = world;
      bodies.current.forEach((b, i) => {
        const prevY = b.y;
        const prevMode = b.mode;

        if (b.mode === "fall") {
          b.vy = Math.min(b.vy + GRAVITY, 22);
          b.x += b.vx;
          b.y += b.vy;
          b.rot += b.vx * 2;
          if (b.x < wallL + 16 || b.x > wallR - 16) {
            const side = b.x < wallL + 16 ? -1 : 1;
            b.x = side < 0 ? wallL + 16 : wallR - 16;
            if (b.vy > -4 && Math.random() < 0.6) {
              b.mode = "climb";
              b.wall = side;
              b.timer = 90 + Math.random() * 160;
              b.rot = 0;
              say(i, pick(CLIMB_LINES));
            } else {
              b.vx = -b.vx * 0.5;
            }
          }
          if (b.vy > 0) {
            const hit = plats
              .filter((p) => b.x > p.l && b.x < p.r && prevY <= p.y && b.y >= p.y)
              .sort((a, c) => a.y - c.y)[0];
            if (hit) {
              b.y = hit.y;
              b.plat = hit;
              b.vy = 0;
              if (Math.abs(b.vx) > 3) {
                b.mode = "roll";
                say(i, pick(ROLL_LINES));
              } else {
                b.mode = "idle";
                b.rot = 0;
                b.timer = 40 + Math.random() * 80;
                if (prevY < hit.y - 4 && Math.random() < 0.5) say(i, pick(LAND_LINES), "squish");
              }
            }
          }
        } else if (b.mode === "roll") {
          b.vx *= 0.96;
          b.x += b.vx;
          b.rot += b.vx * 3;
          if (b.plat && (b.x < b.plat.l || b.x > b.plat.r)) {
            b.mode = "fall";
            b.plat = null;
          } else if (Math.abs(b.vx) < 0.4) {
            b.mode = "idle";
            b.rot = 0;
            b.vx = 0;
            b.timer = 60;
            say(i, "Dizzy…", "wobble");
          }
          if (b.x < wallL + 16 || b.x > wallR - 16) b.vx = -b.vx;
        } else if (b.mode === "climb") {
          b.y -= 1.4;
          b.timer -= 1;
          const ledge = plats.find((p) => prevY >= p.y && b.y < p.y && b.x >= p.l - 20 && b.x <= p.r + 20 && Math.random() < 0.35);
          if (ledge) {
            b.y = ledge.y;
            b.plat = ledge;
            b.x += -b.wall * 18;
            b.mode = "walk";
            b.dir = (-b.wall) as 1 | -1;
            b.timer = 80;
          } else if (b.timer <= 0 || b.y < 40) {
            b.mode = "fall";
            b.vx = -b.wall * 3;
            b.vy = -3;
          }
        } else if (b.mode === "walk" || b.mode === "idle") {
          const under = plats.find((p) => Math.abs(p.y - b.y) < 3 && b.x > p.l && b.x < p.r);
          if (!under) {
            b.mode = "fall";
            b.vy = 0;
            b.plat = null;
            return;
          }
          b.plat = under;
          b.y = under.y;
          b.timer -= 1;
          if (b.mode === "walk") {
            b.x += b.dir * 0.9;
            if (b.plat && (b.x < b.plat.l + 8 || b.x > b.plat.r - 8)) {
              if (Math.random() < 0.3) {
                b.mode = "fall";
                b.vx = b.dir * 1.5;
                b.vy = -2;
                b.plat = null;
              } else {
                b.dir = (-b.dir) as 1 | -1;
              }
            }
            if (b.x < wallL + 16 || b.x > wallR - 16) {
              b.mode = "climb";
              b.wall = b.x < wallL + 16 ? -1 : 1;
              b.timer = 120;
            }
          }
          if (b.timer <= 0) {
            const r = Math.random();
            if (r < 0.45) {
              b.mode = "walk";
              b.dir = Math.random() < 0.5 ? -1 : 1;
              b.timer = 120 + Math.random() * 200;
              if (Math.random() < 0.3) say(i, pick(WALK_LINES));
            } else if (r < 0.6) {
              b.mode = "fall";
              b.vy = -9;
              b.vx = (Math.random() - 0.5) * 4;
              b.plat = null;
            } else if (r < 0.75) {
              const l = pick([...SHARED, ...OWN[KINDS[i]]]);
              say(i, l.text, l.act);
              b.mode = "idle";
              b.timer = 140;
            } else {
              b.mode = "idle";
              b.timer = 80 + Math.random() * 160;
            }
          }
        }

        const floor = plats[plats.length - 1];
        if (floor && b.mode !== "drag") {
          b.x = Math.max(wallL + 16, Math.min(wallR - 16, b.x));
          if (b.y > floor.y) {
            b.y = floor.y;
            b.vy = 0;
            if (b.mode === "fall") {
              b.mode = "idle";
              b.rot = 0;
              b.timer = 60;
            }
          }
          b.y = Math.max(SIZE, b.y);
        }

        const el = els.current[i];
        if (el) {
          const rot = b.mode === "climb" ? b.wall * -90 : b.rot;
          el.style.transform = `translate(${b.x - SIZE / 2}px, ${b.y - SIZE}px) rotate(${rot}deg)`;
        }
        if (b.mode !== prevMode || el?.dataset.dir !== String(b.dir)) {
          if (el) el.dataset.dir = String(b.dir);
          setView(i, { mode: b.mode, dir: b.dir });
        }
      });
    };
    // Bots can be thrown or climb far above their original footer.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      if (visible.size && !raf) {
        refreshAt = 0;
        raf = requestAnimationFrame(step);
      }
    }, { rootMargin: "80px" });
    if (groundEl) observer.observe(groundEl);
    els.current.forEach((el, i) => {
      if (!el) return;
      const b = bodies.current[i];
      el.style.transform = `translate(${b.x - SIZE / 2}px, ${b.y - SIZE}px)`;
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      speechTimers.forEach((id) => window.clearTimeout(id));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted]);

  const onDown = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragInfo.current || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const b = bodies.current[i];
    dragInfo.current = {
      i, pointerId: e.pointerId, dx: b.x - e.pageX, dy: b.y - e.pageY,
      lx: e.pageX, ly: e.pageY, lt: performance.now(), moved: false,
    };
  };

  const onMove = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragInfo.current;
    if (!d || d.i !== i || d.pointerId !== e.pointerId) return;
    const b = bodies.current[i];
    if (!d.moved && Math.hypot(e.pageX - d.lx, e.pageY - d.ly) > 5) {
      d.moved = true;
      b.mode = "drag";
      b.plat = null;
      setView(i, { mode: "drag" });
      say(i, pick(THROW_LINES), null, 1200);
    }
    if (!d.moved) return;
    const now = performance.now();
    const dt = Math.max(16, now - d.lt);
    b.vx = ((e.pageX - d.lx) / dt) * 16;
    b.vy = ((e.pageY - d.ly) / dt) * 16;
    d.lx = e.pageX;
    d.ly = e.pageY;
    d.lt = now;
    b.x = e.pageX + d.dx;
    b.y = e.pageY + d.dy;
    b.rot = Math.max(-30, Math.min(30, b.vx * 3));
  };

  const poke = (i: number) => () => {
    if (dragInfo.current?.i === i) return;
    const b = bodies.current[i];
    const now = performance.now();
    b.clicks = [...b.clicks.filter((t) => now - t < 1500), now];
    if (b.clicks.length >= 5) {
      b.clicks = [];
      b.mode = "fall";
      b.plat = null;
      b.vx = (Math.random() < 0.5 ? -1 : 1) * (10 + Math.random() * 8);
      b.vy = -18;
      say(i, "OKAY THAT'S IT, I'M OUTTA HERE", "spin");
      return;
    }
    const l = pick([...SHARED, ...OWN[KINDS[i]]]);
    say(i, b.clicks.length >= 3 ? `${l.text} (stop poking!)` : l.text, l.act);
  };

  const endPointer = (i: number, e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const drag = dragInfo.current;
    if (!drag || drag.i !== i || drag.pointerId !== e.pointerId) return;
    dragInfo.current = null;
    if (!drag.moved) {
      if (!cancelled) poke(i)();
      return;
    }

    const b = bodies.current[i];
    b.vx = cancelled ? 0 : Math.max(-26, Math.min(26, b.vx));
    b.vy = cancelled ? 0 : Math.max(-26, Math.min(26, b.vy));
    b.mode = "fall";
    setView(i, { mode: "fall" });
  };

  return (
    <div className={styles.scene}>
      <span className={styles.moon} aria-hidden="true" />
      <span className={styles.bugRun} aria-hidden="true">
        <MangaGlyph kind="bug" size={20} />
      </span>
      <div className={styles.ground} data-bot-ground="" aria-hidden="true" />
      {mounted &&
        createPortal(
          <div className={styles.layer}>
            {KINDS.map((kind, i) => {
              const v = views[i];
              return (
                <div
                  key={kind}
                  ref={(el) => {
                    els.current[i] = el;
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Poke the ${kind} bot`}
                  className={styles.actor}
                  data-mode={v.mode}
                  onPointerDown={onDown(i)}
                  onPointerMove={onMove(i)}
                  onPointerUp={(e) => endPointer(i, e)}
                  onPointerCancel={(e) => endPointer(i, e, true)}
                  onLostPointerCapture={(e) => endPointer(i, e, true)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") poke(i)();
                  }}
                >
                  {v.line && <span className={styles.bubble}>{v.line}</span>}
                  {v.mode === "idle" && kind === "codex" && !v.line && (
                    <span className={styles.zzz} aria-hidden="true">z Z z</span>
                  )}
                  <span className={styles.flipX} style={{ scale: `${v.dir} 1` }}>
                    <span className={styles.body} data-act={v.act ?? undefined}>
                      <FluffyBot {...LOOK[kind]} size={SIZE} />
                    </span>
                  </span>
                </div>
              );
            })}
          </div>,
          document.body,
        )}
    </div>
  );
}
