"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";

export function SmoothScroll() {
  const pathname = usePathname();

  // A short route can otherwise swallow the first wheel input on a longer page
  // while the debounced resize observer still reports the old scroll limit.
  useLayoutEffect(() => {
    Lenis.get(document.documentElement)?.resize();
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;
    const modalOpen = () => document.body.hasAttribute("data-scroll-locked");
    const scrollLock = new MutationObserver(() => {
      // Stop any wheel momentum already in flight when a dialog opens.
      if (modalOpen()) lenis?.reset();
    });

    function syncMotion() {
      lenis?.destroy();
      if (reduced.matches) {
        lenis = undefined;
        return;
      }

      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.14,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        // Radix owns wheel and touch input while a modal is open.
        virtualScroll: ({ event }) =>
          !event.defaultPrevented && !modalOpen(),
      });
    }

    syncMotion();
    scrollLock.observe(document.body, { attributeFilter: ["data-scroll-locked"] });
    reduced.addEventListener("change", syncMotion);
    return () => {
      scrollLock.disconnect();
      reduced.removeEventListener("change", syncMotion);
      lenis?.destroy();
    };
  }, []);

  return null;
}
