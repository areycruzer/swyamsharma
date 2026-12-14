"use client";

import { HeaderActions } from "@/components/shared/header-actions";
import { Logo } from "@/components/shared/logo";
import { MangaGlyph } from "@/components/shared/manga-glyph";
import { isNavigationItemActive, SiteNavigationMenu } from "@/components/shared/site-navigation";
import { onHomeNavigate } from "@/lib/page-scroll";
import { navigationConfig, navigationItems } from "@/config/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "motion/react";
import { revealOnMount } from "@/lib/motion";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="pointer-events-none sticky top-3 z-40 mx-auto -mb-11 flex h-11 w-full max-w-[var(--frame-max-w)] items-center justify-between gap-2 px-4 min-[360px]:px-6 sm:top-4 md:gap-4">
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
          className={styles.homeLink}
        >
          <Logo size={40} />
        </Link>

        <div className="md:hidden">
          <SiteNavigationMenu key={pathname} />
        </div>
        <div className="hidden items-center gap-1.5 md:flex">
          {navigationItems.filter((item) => item.id !== "home").map((item) => {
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
                className={styles.tab}
              >
                <span className={styles.label}>
                  <MangaGlyph kind={item.icon} size={22} />
                  {item.label}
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
