"use client";

import Link from "next/link";
import { scrollPageTo } from "@/lib/page-scroll";
import styles from "./section-rail.module.css";
import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useMemo,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export type RailItem = {
  id: string;
  label: string;
  /** With an href the item navigates to another page instead of scrolling. */
  href?: string;
  /** Rich hover preview; without it the tooltip shows the plain label. */
  card?: {
    title: string;
    description?: string;
    icon?: ReactNode;
  };
};

export type SectionRailProps = {
  items: RailItem[];
  /** Pin the active item (link rails). Omit it to follow scroll position. */
  activeId?: string;
  /** Use contained mode when the rail belongs to an embedded scroll area. */
  variant?: "viewport" | "contained";
  /** Scroll area that owns the target sections in contained mode. */
  scrollRootRef?: RefObject<HTMLElement | null>;
  /** Optional callback fired when a section rail item is clicked. */
  onSectionClick?: (targetSectionId: string, currentSectionId?: string) => void;
  className?: string;
};

const RailMark = memo(function RailMark({
  item,
  isActive,
  scrollTo,
}: {
  item: RailItem;
  isActive: boolean;
  scrollTo: (id: string) => void;
}) {
  // The dash stays 2px tall; a 14px row around it (offset by -my-1.5 so
  // the visible gap is unchanged) is what you actually click.
  const rowClass = cn(
    styles.mark,
    "group/rail-mark -my-1.5 flex w-14 cursor-pointer items-center py-1.5",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
  );
  const dash = (
    <span
      aria-hidden
      className={cn(
        styles.dash,
        "pointer-events-none block h-0.5 w-full origin-left rounded-full",
        isActive
          ? "bg-foreground motion-safe:group-hover/rail-mark:translate-x-1.5"
          : "bg-muted-foreground/40 group-hover/rail-mark:bg-muted-foreground motion-safe:group-hover/rail-mark:scale-x-125"
      )}
    />
  );
  // Give each label its own pointer grace area so it stays hoverable
  // without delaying the next label when crossing rows.
  return (
    <TooltipProvider delayDuration={0} skipDelayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          {item.href ? (
            <Link
              href={item.href}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className={rowClass}
            >
              {dash}
            </Link>
          ) : (
            <button
              type="button"
              aria-label={item.label}
              aria-current={isActive ? "location" : undefined}
              onClick={() => scrollTo(item.id)}
              className={rowClass}
            >
              {dash}
            </button>
          )}
        </TooltipTrigger>
        <TooltipContent
          side="right"
          sideOffset={10}
          hideArrow={Boolean(item.card)}
          style={{ animation: "none" }}
          className={cn(
            item.card &&
              "block w-60 rounded-xl bg-card p-3 text-card-foreground ring-1 ring-inset ring-foreground/10"
          )}
        >
          {item.card ? (
            <div className="text-left">
              <div className="flex items-center gap-1">
                {item.card.icon ? (
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-sm bg-background text-muted-foreground ring-1 ring-inset ring-muted-foreground/10">
                    {item.card.icon}
                  </span>
                ) : null}
                <p className="text-sm font-medium leading-snug">
                  {item.card.title}
                </p>
              </div>
              {item.card.description ? (
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {item.card.description}
                </p>
              ) : null}
            </div>
          ) : (
            <p>{item.label}</p>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
});

export function SectionRail({
  items,
  activeId,
  variant = "viewport",
  scrollRootRef,
  onSectionClick,
  className,
}: SectionRailProps) {
  const [tracked, setTracked] = useState(() => items[0]?.id ?? "");
  const active = activeId ?? tracked;
  const currentSection = useRef(active);

  useEffect(() => {
    currentSection.current = active;
  }, [active]);

  const scrollIds = useMemo(
    () => items.filter((item) => !item.href).map((item) => item.id),
    [items]
  );

  useEffect(() => {
    if (scrollIds.length === 0) return;

    const startTracking = () => {
      const scrollRoot = scrollRootRef?.current ?? null;
      const findTarget = (id: string) => {
        const target = document.getElementById(id);
        if (!target) return null;
        return scrollRoot && !scrollRoot.contains(target) ? null : target;
      };

      // A narrow band below the header marks the section being read. A jump
      // and a smooth scroll now agree, even when several sections fit on screen.
      const observer = new IntersectionObserver(
        (entries) => {
          const current = entries.find((entry) => entry.isIntersecting);
          if (current) setTracked(current.target.id);
        },
        { root: scrollRoot, rootMargin: "-20% 0px -79% 0px" }
      );

      for (const id of scrollIds) {
        const element = findTarget(id);
        if (element) observer.observe(element);
      }

      // The last section can be too short to cross the center band at max scroll.
      const onScroll = () => {
        const remaining = scrollRoot
          ? scrollRoot.scrollHeight - scrollRoot.scrollTop - scrollRoot.clientHeight
          : document.documentElement.scrollHeight -
            window.scrollY -
            window.innerHeight;
        if (remaining < 4) setTracked(scrollIds[scrollIds.length - 1]);
      };
      const scrollSource: Window | HTMLElement = scrollRoot ?? window;
      scrollSource.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        observer.disconnect();
        scrollSource.removeEventListener("scroll", onScroll);
      };
    };

    // Contained rails are always visible and always track. The viewport rail
    // is display:none below the lg breakpoint, so its observer and scroll
    // listener stay parked until the breakpoint shows the rail.
    if (variant !== "viewport") return startTracking();

    const query = window.matchMedia("(min-width: 64rem)");
    let teardown: (() => void) | null = null;
    const syncTracking = () => {
      if (query.matches && !teardown) {
        teardown = startTracking();
      } else if (!query.matches && teardown) {
        teardown();
        teardown = null;
      }
    };
    syncTracking();
    query.addEventListener("change", syncTracking);

    return () => {
      query.removeEventListener("change", syncTracking);
      teardown?.();
    };
  }, [scrollIds, scrollRootRef, variant]);

  const scrollTo = useCallback((id: string) => {
    const scrollRoot = scrollRootRef?.current ?? null;
    const element = document.getElementById(id);
    if (!element || (scrollRoot && !scrollRoot.contains(element))) return;

    onSectionClick?.(id, currentSection.current);

    setTracked(id);
    if (scrollRoot) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const rootRect = scrollRoot.getBoundingClientRect();
      const targetRect = element.getBoundingClientRect();
      scrollRoot.scrollTo({
        top: scrollRoot.scrollTop + targetRect.top - rootRect.top,
        behavior: reduced ? "auto" : "smooth",
      });
      return;
    }

    scrollPageTo(element);
  }, [onSectionClick, scrollRootRef]);

  return (
    <nav
      aria-label="Sections"
      className={cn(
        "top-1/2 left-0 z-30 -translate-y-1/2 flex-col items-start gap-2",
        variant === "contained" ? "absolute flex" : "fixed hidden lg:flex",
        className
      )}
    >
      <div
        aria-hidden
        className="absolute inset-y-1 left-0 border-l border-dashed border-border/60"
      />
      {items.map((item) => (
        <RailMark
          key={item.id}
          item={item}
          isActive={active === item.id}
          scrollTo={scrollTo}
        />
      ))}
    </nav>
  );
}
