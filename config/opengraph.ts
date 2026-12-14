import { personalClientConfig } from "./site-client";

export const portfolioShare = {
  name: personalClientConfig.fullName,
  role: "Software Engineer",
  description: "Voice agents, developer tools, and security research.",
};

export const openGraphConfig = {
  colors: {
    background: "rgb(0, 0, 0)",
    foreground: "rgb(242, 246, 252)",
  },
  artwork: "/images/og/clouds.png",
  routes: {
    projects: {
      title: "Projects",
      description: "Case studies, source code, and demos from Swyam Sharma’s work.",
    },
  },
};
