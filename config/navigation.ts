import type { SiteNavigationItem } from "@/config/types";

export const navigationConfig = {
  label: "Site navigation",
  menu: "Menu",
  close: "Close navigation",
  search: "Open command palette",
  backToTop: "Back to top",
  githubLabel: "View source on GitHub (opens in a new tab)",
};

export const navigationItems: SiteNavigationItem[] = [
  { id: "home", label: "Home", href: "/", icon: "home", order: 0 },
  { id: "projects", label: "Projects", href: "/projects", icon: "stack", order: 1 },
  { id: "resume", label: "Résumé", href: "/resume", icon: "testimonial", order: 2 },
  { id: "contact", label: "Contact", href: "/#contact", icon: "sparkles", order: 3 },
];
