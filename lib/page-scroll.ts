import Lenis from "lenis";

export function scrollPageTo(target: HTMLElement | 0) {
  const lenis = Lenis.get(document.documentElement);
  if (lenis) {
    lenis.scrollTo(target);
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: "instant" });
  } else {
    target.scrollIntoView({ block: "start", behavior: "instant" });
  }
}

// A regular Home click on the landing page should not remount its sections.
export function onHomeNavigate(event: { preventDefault: () => void }) {
  if (window.location.pathname !== "/") return;
  event.preventDefault();
  scrollToHome();
}

export function scrollToHome() {
  if (window.location.hash) {
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  scrollPageTo(0);
}
