"use client";

import { useEffect, useRef } from "react";

const PIXEL = 4;
const RAYS = 14;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(
  (v) => (v + 0.5) / 16,
);

export function SwirlBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let image: ImageData;
    let raf = 0;
    let last = 0;

    const resize = () => {
      w = Math.ceil(window.innerWidth / PIXEL);
      h = Math.ceil(window.innerHeight / PIXEL);
      canvas.width = w;
      canvas.height = h;
      image = ctx.createImageData(w, h);
    };

    const draw = (t: number) => {
      const dark = document.documentElement.classList.contains("dark");
      const bg = dark ? [6, 14, 6] : [250, 246, 238];
      const fg = dark ? [150, 80, 10] : [246, 131, 46];
      const time = t / 1000;
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.hypot(cx, cy);
      const data = image.data;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx = x - cx;
          const dy = y - cy;
          const r = Math.hypot(dx, dy) / maxR;
          const a = Math.atan2(dy, dx);
          const twist = a + Math.sin(r * 3 - time * 0.6) * 0.6 + time * 0.08;
          let v = 0.5 + 0.5 * Math.sin(twist * RAYS);
          v *= Math.min(1, r * 4) * (1 - r * 0.45);
          const on = v > BAYER[(y & 3) * 4 + (x & 3)];
          const c = on ? fg : bg;
          const i = (y * w + x) * 4;
          data[i] = c[0];
          data[i + 1] = c[1];
          data[i + 2] = c[2];
          data[i + 3] = 255;
        }
      }
      ctx.putImageData(image, 0, 0);
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 66) return;
      last = t;
      draw(t);
    };

    resize();
    window.addEventListener("resize", resize);
    if (reduced) draw(0);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-10 dark:opacity-20"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
