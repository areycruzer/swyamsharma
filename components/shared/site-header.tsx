"use client";

import { HeaderActions } from "@/components/shared/header-actions";
import { Logo } from "@/components/shared/logo";
import { siteNavigationItems, isNavigationItemActive } from "@/components/shared/site-navigation";
import { onHomeNavigate } from "@/lib/page-scroll";
import { navigationConfig } from "@/config/navigation";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "motion/react";
import { revealOnMount } from "@/lib/motion";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="pointer-events-none sticky top-3 z-40 mx-auto -mb-11 flex h-11 w-full max-w-[var(--frame-max-w)] items-center justify-between gap-4 px-6 sm:top-4">
      <m.nav
        {...revealOnMount({ y: -10 })}
        aria-label={navigationConfig.label}
        className="pointer-events-auto flex items-center gap-2"
      >
        <Link
          href="/"
          onNavigate={onHomeNavigate}
          prefetch={false}
          aria-label="Home"
          aria-current={pathname === "/" ? "page" : undefined}
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            styles.homeLink,
          )}
        >
          <span aria-hidden="true" className={styles.logoStage}>
            <Logo size={34} />
          </span>
        </Link>

        <div className="hidden items-center gap-1.5 md:flex">
          {siteNavigationItems.filter((item) => item.id !== "home").map((item) => {
            const active = isNavigationItemActive(item, pathname);
            return (
              <Link
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                prefetch={false}
                aria-current={active ? "location" : undefined}
                data-active={active}
                data-tab={item.id}
                className={cn(styles.tab, item.id === "projects" && styles.accent)}
              >
                <span className={styles.label}>
                  <span aria-hidden="true" className={styles.chipIcon}>
                    <item.Icon />
                  </span>
                  <span className={styles.chipText}>{item.label}</span>
                  <span aria-hidden="true" className={styles.swoosh} />
                </span>
              </Link>
            );
          })}
        </div>
      </m.nav>
      <HeaderActions showAnimationSound={pathname === "/"} />
    </header>
  );
}
