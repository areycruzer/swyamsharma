export const LINKS = {
  resume: {
    label: "Resume",
    href: "/Swyam-Sharma-Resume.pdf",
  },
  github: {
    label: "GitHub",
    href: "https://github.com/areycruzer",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/areyswyam/",
  },
} as const;

export type LinkSlug = keyof typeof LINKS;
