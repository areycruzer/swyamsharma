import type { SiteNavigationItem } from "@/config/types";

export const navigationConfig = {
  label: "Site navigation",
  menu: "Menu",
  close: "Close navigation",
  search: "Open command palette",
  backToTop: "Back to top",
};

export const navigationItems: SiteNavigationItem[] = [
  { id: "home", label: "Home", href: "/", icon: "home", order: 0 },
  { id: "projects", label: "Projects", href: "/projects", icon: "open-folder", order: 1 },
  { id: "resume", label: "Résumé", href: "/resume", icon: "document", order: 2 },
  { id: "contact", label: "Contact", href: "/contact", icon: "plane", order: 3 },
];
