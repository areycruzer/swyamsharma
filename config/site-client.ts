import type {
  FooterConfig,
  PersonalInfo,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";

export const siteUrl = "https://swyamsharma.vercel.app";

export const personalClientConfig: PersonalInfo = {
  fullName: "Swyam Sharma",
  firstName: "Swyam",
  avatar: {
    src: "/swyam-portrait.webp",
    alt: "Portrait of Swyam Sharma",
    fallback: "SS",
  },
  location: {
    label: "Delhi NCR, India",
    timeZone: "Asia/Kolkata",
  },
  githubUsername: "areycruzer",
};

export const bannerClientConfig: PortfolioConfig["banner"] = {
  imageSrc: "/swyam-portrait.webp",
  imageAlt: "Swyam Sharma",
  openSourceUrl: "https://github.com/areycruzer/swyamsharma",
  openSourceTooltip: "This project is open source!",
  themeToggleLabel: "Toggle theme",
  themeShortcut: "D",
  themeTooltip: "Toggle theme",
  switchAudioSrc: "/switch.mp3",
};

export const footerClientConfig: FooterConfig = {
  quote: "Skipping a test that catches a bug is worse than waiting longer.",
  attribution: "Swyam Sharma",
  credit: "Made with <3 and lots of coffee.",
  artwork: {
    src: "/images/footer-garden-strip.webp",
    width: 1264,
    height: 600,
  },
};

export const trazoColophonConfig: TrazoColophonConfig = {
  label: "Explore the Trazo sticker library",
  ctaLabel: "Stickers by Trazo",
  href: "https://trazo.akoder.xyz/library",
};

export const hackathonWins = 16;
