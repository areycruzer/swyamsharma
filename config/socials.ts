import type { SocialLink } from "@/config/types";

export const socialSectionConfig = { title: "Socials" };

export const socialsConfig: SocialLink[] = [
  {
    id: "github", platform: "GitHub", handle: "@areycruzer",
    href: "https://github.com/areycruzer", icon: "github", action: "external", order: 1,
  },
  {
    id: "x", platform: "X (Twitter)", handle: "@areyswyam",
    href: "https://x.com/areyswyam", icon: "x", action: "external", order: 2,
  },
  {
    id: "linkedin", platform: "LinkedIn", handle: "Swyam Sharma",
    href: "https://www.linkedin.com/in/areyswyam/", icon: "linkedin", action: "external", order: 3,
  },
  {
    id: "resume", platform: "Résumé", handle: "Download PDF",
    href: "/resume", icon: "resume", action: "external", order: 4,
  },
  {
    id: "email", platform: "Email", handle: "swyam7@gmail.com",
    href: "mailto:swyam7@gmail.com", icon: "gmail", action: "mailto", order: 5,
    copyValue: "swyam7@gmail.com", shortcutKey: "C", tooltipDefault: "Send email",
  },
  {
    id: "demo", platform: "YouTube", handle: "Kwik 112 demo",
    href: "https://www.youtube.com/watch?v=Ka1ObWIoYsI", icon: "youtube", action: "external", order: 6,
  },
];
