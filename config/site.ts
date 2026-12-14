import {
  bannerClientConfig,
  footerClientConfig,
  personalClientConfig,
  siteUrl,
  trazoColophonConfig as trazoColophon,
} from "@/config/site-client";
import { socialsConfig } from "@/config/socials";
import { portfolioShare } from "@/config/opengraph";
import type {
  AboutItem,
  FooterConfig,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";
import { BookmarkCheckIcon } from "@/components/shared/site-icons";

export const aboutItem: AboutItem = {
  lead: "I like questions I can test",
  illustration: "notebook",
  body: "against real bugs. For Substrate Friction, I checked a call graph against 172 fixes in seven Python repositories.",
};

export const footerConfig: FooterConfig = footerClientConfig;

export const trazoColophonConfig: TrazoColophonConfig = trazoColophon;

const portfolioTitle = `${portfolioShare.name}, ${portfolioShare.role}`;

export const siteConfig: PortfolioConfig = {
  meta: {
    url: siteUrl,
    title: portfolioTitle,
    titleTemplate: "%s | Swyam Sharma",
    shortTitle: "Swyam Sharma",
    description: "Software engineering, AI systems, and security research by Swyam Sharma. Explore shipped projects, benchmarks, open-source contributions, and the teams behind them.",
    keywords: ["Swyam Sharma", "areycruzer", "areyswyam", "software engineering", "AI agents", "security research", "open source", "India"],
    authors: [{ name: "Swyam Sharma", url: siteUrl }],
    creator: "Swyam Sharma",
    publisher: "Swyam Sharma",
    classification: "Portfolio",
    category: "technology",
    locale: "en_US",
    ogImage: {
      url: "/opengraph-image?v=katana-1",
      width: 1200,
      height: 630,
      alt: `${portfolioTitle}. ${portfolioShare.description}`,
    },
    twitterCreator: "@areyswyam",
    icon: "/favicon.svg?v=ink-1",
    appleIcon: "/apple-touch-icon.png?v=ink-1",
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    manifest: {
      name: portfolioTitle,
      short_name: "Swyam",
      description: "Projects and research by Swyam Sharma.",
      start_url: "/",
      display: "standalone",
      background_color: "#fafafa",
      theme_color: "#18181b",
      icons: [
        {
          src: "/favicon.ico?v=ink-1",
          sizes: "any",
          type: "image/x-icon",
        },
        {
          src: "/android-chrome-192x192.png?v=ink-1",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "/android-chrome-512x512.png?v=ink-1",
          sizes: "512x512",
          type: "image/png",
        },
      ],
    },
    robots: {
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      sitemap: `${siteUrl}/sitemap.xml`,
    },
    sitemap: [
      { url: siteUrl, changeFrequency: "monthly", priority: 1 },
      {
        url: `${siteUrl}/projects`,
        changeFrequency: "monthly",
        priority: 0.6,
      },
      {
        url: `${siteUrl}/resume`,
        changeFrequency: "monthly",
        priority: 0.6,
      },
    ],
  },
  personal: personalClientConfig,
  sectionOrder: [
    "projects",
    "security",
    "testimonials",
    "components",
    "socials",
    "skills",
    "about",
    "sponsors",
    "insights",
    "github",
    "bookshelf",
    "certifications",
  ],
  sectionFlags: {
    socials: true,
    security: true,
    skills: true,
    components: true,
    about: false,
    testimonials: true,
    projects: true,
    bookshelf: false,
    certifications: true,
    insights: false,
    sponsors: true,
    experience: false,
    services: false,
    workflow: false,
    github: true,
    contact: false,
  },
  banner: bannerClientConfig,
  about: {
    title: "How I work",
    body: `${aboutItem.lead} ${aboutItem.body}`,
  },
  services: {
    title: "What I build",
    items: ["Full-stack products and integrations", "Voice agents and developer tools", "Tests and benchmarks for software systems"],
  },
  workflow: {
    title: "How I work",
    items: [
      { label: "Scope", description: "Start with a specific problem and a user who can tell me when it is solved.", icon: "scope" },
      { label: "Test", description: "Trace a failure to its cause and turn the case into a regression test.", icon: "communication" },
      { label: "Ship", description: "Publish the implementation, record what failed, and share the evidence.", icon: "handoff" },
    ],
  },
  contact: {
    title: "Get in touch",
    description: "For engineering roles, open-source collaborations, or a question about a project.",
    pricing: [],
    channels: socialsConfig.filter((item) => ["email", "x", "linkedin"].includes(item.id)),
  },
  certifications: {
    title: "Credentials",
    items: [
      { id: "iso-27001", title: "ISO/IEC 27001 Information Security Associate", url: "https://www.skillfront.com/ISO-27001-Information-Security-Associate", domain: "SkillFront", icon: BookmarkCheckIcon },
      { id: "smart-india", title: "Smart India Hackathon · Winner", url: "https://www.linkedin.com/posts/areyswyam_sih2025-smartindiahackathon-innovation-activity-7404868108923875328-hwF5", domain: "Smart India Hackathon · 2025", icon: BookmarkCheckIcon },
      { id: "publication", title: "Green Computing Strategies", url: "https://doi.org/10.1002/9781394383658.ch5", domain: "Wiley · Co-authored chapter", icon: BookmarkCheckIcon },
      { id: "cisco-cyber", title: "Introduction to Cybersecurity", url: "https://www.netacad.com/courses/introduction-to-cybersecurity", domain: "Cisco Networking Academy", icon: BookmarkCheckIcon },
    ],
  },
};

export const portfolioOpenGraph = {
  type: "website" as const,
  locale: siteConfig.meta.locale,
  url: siteConfig.meta.url,
  title: siteConfig.meta.title,
  description: portfolioShare.description,
  siteName: siteConfig.meta.shortTitle,
  images: [siteConfig.meta.ogImage],
};
