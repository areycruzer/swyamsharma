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

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isDark = () => document.documentElement.classList.contains("dark");
    let dark = isDark();
    let image: ImageData;
    let radii: Float64Array;
    let angles: Float64Array;
    let raf = 0;
    let last = 0;

    const draw = (t: number) => {
      dark = isDark();
      const bg = dark ? [6, 14, 6] : [250, 246, 238];
      const fg = dark ? [150, 80, 10] : [246, 131, 46];
      const time = t / 1000;
      const { width: w, height: h, data } = image;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const pixel = y * w + x;
          const r = radii[pixel];
          const a = angles[pixel];
          const twist = a + Math.sin(r * 3 - time * 0.6) * 0.6 + time * 0.08;
          let v = 0.5 + 0.5 * Math.sin(twist * RAYS);
          v *= Math.min(1, r * 4) * (1 - r * 0.45);
          const on = v > BAYER[(y & 3) * 4 + (x & 3)];
          const c = on ? fg : bg;
          const i = pixel * 4;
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

    // Animated frames already read the theme. Only watch for changes while still.
    const themeObserver = new MutationObserver(() => {
      if (isDark() !== dark) draw(0);
    });
    const syncMotion = () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      if (reduced.matches) {
        draw(0);
        themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });
      } else {
        last = -Infinity;
        raf = requestAnimationFrame(loop);
      }
    };

    const resize = () => {
      const w = Math.ceil(window.innerWidth / PIXEL);
      const h = Math.ceil(window.innerHeight / PIXEL);
      if (image?.width === w && image.height === h) return;
      canvas.width = w;
      canvas.height = h;
      image = ctx.createImageData(w, h);

      // Polar coordinates depend only on the size of the low-resolution grid.
      const maxR = Math.hypot(w / 2, h / 2);
      radii = new Float64Array(w * h);
      angles = new Float64Array(w * h);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx = x - w / 2;
          const dy = y - h / 2;
          radii[y * w + x] = Math.hypot(dx, dy) / maxR;
          angles[y * w + x] = Math.atan2(dy, dx);
        }
      }
      syncMotion();
    };

    resize();
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", syncMotion);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      reduced.removeEventListener("change", syncMotion);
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
