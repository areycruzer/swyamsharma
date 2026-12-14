"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "motion/react";
import { onHomeNavigate } from "@/lib/page-scroll";
import { MangaGlyph } from "@/components/shared/manga-glyph";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { navigationConfig, navigationItems } from "@/config/navigation";
import type { SiteNavigationItem } from "@/config/types";
import { revealDelay, revealOnMount } from "@/lib/motion";
import { cn } from "@/lib/utils";
import styles from "./site-header.module.css";

const MotionLink = m.create(Link);

export function isNavigationItemActive(item: SiteNavigationItem, pathname: string) {
  const path = item.href;
  return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
}

export function SiteNavigationMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={open ? navigationConfig.close : navigationConfig.menu}
          className={cn(styles.tab, styles.mobileTrigger, "cursor-pointer")}
        >
          <span className={styles.label}>{navigationConfig.menu}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent
        aria-label={navigationConfig.label}
        align="start"
        side="bottom"
        sideOffset={8}
        collisionPadding={16}
        className="z-[70] w-56 gap-0 rounded-xl bg-popover p-1.5 shadow-lg ring-inset ring-border/70 motion-reduce:animate-none md:hidden"
      >
        <nav aria-label={navigationConfig.label} className="flex flex-col gap-0.5">
          {navigationItems.map((item, index) => {
            const isActive = isNavigationItemActive(item, pathname);
            return (
              <MotionLink
                key={item.id}
                {...revealOnMount({ y: -6, delay: revealDelay(index, 0.04, 0.16) })}
                href={item.href}
                {...(item.id === "home"
                  ? { onNavigate: onHomeNavigate }
                  : { target: "_blank", rel: "noopener noreferrer" })}
                prefetch={false}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "group flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 text-sm micro-transition hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2",
                  isActive ? "bg-secondary text-foreground" : "text-muted-foreground",
                )}
              >
                <MangaGlyph kind={item.icon} size={24} />
                <span>{item.label}</span>
                {isActive && <span aria-hidden="true" className="ml-auto size-1 rounded-full bg-ichigo-orange" />}
              </MotionLink>
            );
          })}
        </nav>
      </PopoverContent>
    </Popover>
  );
}
