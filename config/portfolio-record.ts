export type RecordLink = {
  label: string;
  href: string;
};

export type Role = {
  organization: string;
  title: string;
  period?: string;
  summary?: string;
};

export const work: Role[] = [
  {
    organization: "WheelOps · IraOra Solutions",
    title: "Software Development Engineer Intern",
    period: "Sep–Oct 2026",
    summary:
      "I built job-card autosave in Next.js for a platform used by 18+ repair shops. A job could close before its invoice reached PostgreSQL, so I changed the save order and added Playwright and SQL regression checks. I also shipped inventory tracking and customer account statements.",
  },
  {
    organization: "RevSage.ai",
    title: "Software Engineer Intern",
    period: "Jul–Sep 2026",
    summary:
      "I built audio capture for an Electron sales copilot. A Chrome extension captured the Meet tab, Deepgram transcribed the call, and an overlay surfaced relevant product notes. I integrated three model providers, packaged installers for macOS, Windows, and Linux, and shipped the React landing page with Vitest and GitHub Actions.",
  },
  {
    organization: "Enreach Solutions",
    title: "Digital Forensic Examiner Intern",
    period: "Sep 2025–Mar 2026",
    summary:
      "I supported on-site digital evidence collection for Income Tax Department searches and maintained chain of custody. My Python tools cut extraction time by about 40% across 15+ audits, using ISO 27001-aligned logging and acquisition procedures.",
  },
  {
    organization: "Digital Dreams Innovation Trust",
    title: "Full-Stack Developer Intern",
    period: "Jul–Sep 2025",
    summary:
      "I shipped five React and TypeScript front ends and three Node.js and Express API modules backed by MongoDB. Refactoring data fetching and lazy-loading the front end brought Lighthouse Performance scores above 95.",
  },
  {
    organization: "Haryana Police · Gurugram",
    title: "Cybersecurity Intern",
    period: "Jun–Jul 2025",
  },
  {
    organization: "Inblue",
    title: "Sustainability Advisor",
    period: "Jun–Jul 2024",
  },
];

export const leadership: Role[] = [
  {
    organization: "CyberCIA Forge",
    title: "Co-founder & Technical Lead",
    period: "Since Sep 2025",
    summary:
      "I helped grow our engineering community to 1,000+ members and ran workshops on REST APIs, CI/CD, and full-stack AI development.",
  },
  {
    organization: "Aarvak · VIPS",
    title: "Technical Head",
  },
  {
    organization: "Career Development Centre · VIPS-TC",
    title: "Core Member",
    period: "Jan–Dec 2025",
    summary:
      "I helped run workshops, student mentoring, and events connecting students with industry.",
  },
];

type Hackathon = {
  title: string;
  date: string;
  outcome?: string;
  summary?: string;
  links?: RecordLink[];
};

export const hackathons: Hackathon[] = [
  {
    title: "Singapore–India Hackathon",
    date: "2026",
    outcome: "Top 5 · Singtel track",
    summary:
      "AICTE selected me to represent India in Singapore. Our six-person team built Lore, a tool that answers account teams’ questions with citations to their customer records.",
    links: [
      { label: "Lore on GitHub", href: "https://github.com/areycruzer/lore" },
      { label: "SMU event recap", href: "https://news.smu.edu.sg/news/2026/11/15/singapore-india-hackathon-brings-together-120-student-innovators-and-opens-pathways" },
    ],
  },
  {
    title: "HackHydra · HydraDB",
    date: "2026",
    outcome: "3rd overall · $1,500 team prize",
    summary:
      "Jayati Ahuja and I built Substrate Friction to measure when a coding tool can safely skip tests on a real bug fix.",
    links: [
      { label: "HackHydra recap on X", href: "https://x.com/areyswyam/status/2095385383672664274" },
      { label: "Benchmark results", href: "https://areycruzer.github.io/substrate-friction" },
    ],
  },
  {
    title: "HydraDB Security Hackathon",
    date: "2026",
    outcome: "Top 10 · Bug bounty competition",
    summary: "The organizers placed my responsible disclosure in the top 10 of more than 20 submissions.",
  },
  {
    title: "AssemblyAI · Hack into Dictation",
    date: "Sep 2026",
    outcome: "One of 10 winners",
    summary: "AssemblyAI selected my entry in its Voice Hackathon Week dictation challenge.",
    links: [{ label: "AssemblyAI event page", href: "https://luma.com/qwckwa01" }],
  },
  {
    title: "Smart India Hackathon",
    date: "Dec 2025",
    outcome: "National winner · Team LifelineX",
    summary:
      "I led development of Shree Anna, our team’s mobile marketplace for India’s millet supply chain. Farmers and producer groups can trace batches through to the buyer.",
    links: [
      { label: "Shree Anna on GitHub", href: "https://github.com/areycruzer/ShreeAnnaMobile" },
      { label: "Our mentor’s account", href: "https://www.linkedin.com/posts/dr-shalini-gambhir-9b338b20_feeling-deeply-grateful-and-proud-to-have-activity-7420472947171311616-mLH1" },
      { label: "Team announcement", href: "https://www.linkedin.com/posts/areyswyam_sih2025-smartindiahackathon-innovation-activity-7404868108923875328-hwF5" },
    ],
  },
  {
    title: "KIET AI Hackathon",
    date: "2025",
    outcome: "1st place",
    summary: "Our team built DreamSpace, an interior-design assistant using CrewAI and AutoGen.",
    links: [{ label: "Watch the demo", href: "https://www.youtube.com/watch?v=bx4HNeQsdbE" }],
  },
  {
    title: "HashHacks 7.0",
    date: "2025",
    outcome: "1st place · University of Delhi",
    summary: "Arjun Negi, Vatsal Mishra, Rohit Papnai and I built our winning entry in 24 hours at the Cluster Innovation Centre’s Convoke festival.",
    links: [{ label: "Rohit’s team recap", href: "https://www.linkedin.com/posts/rohit-papnai-012875219_hackathonwinner-hashhacks-convoke2025-activity-7315050815335895040-jirS" }],
  },
  { title: "Hack2Hustle", date: "2025", outcome: "2nd place" },
  { title: "Nexathon", date: "2025", outcome: "2nd place" },
  {
    title: "LazorKit Bounty · Superteam Vietnam",
    date: "Dec 2025",
    summary: "I built a Solana starter template for smart wallets that use passkeys.",
    links: [
      { label: "Try the starter", href: "https://lazorkit-starter-hero.vercel.app" },
      { label: "Source code", href: "https://github.com/areycruzer/lazorkit-starter-hero" },
    ],
  },
  {
    title: "Ride Hack",
    date: "2025",
    summary: "We built Kwik, a prototype for multilingual emergency intake on India’s 112 line.",
    links: [
      { label: "Kwik on GitHub", href: "https://github.com/areycruzer/Kwik" },
      { label: "Watch the demo", href: "https://www.youtube.com/watch?v=Ka1ObWIoYsI" },
    ],
  },
  { title: "Monad Blitz Delhi", date: "2025" },
  {
    title: "Bay2BayHacks",
    date: "Sep 2025",
    outcome: "2nd place",
    summary: "Our Kwik emergency-intake prototype placed second.",
    links: [{ label: "Devpost award", href: "https://devpost.com/software/kwik-know-who-s-in-krisis" }],
  },
  {
    title: "Code Rush",
    date: "Sep 2025",
    outcome: "Best Team Award",
    summary: "Our SWYF virtual fitting room earned the Best Team Award.",
    links: [{ label: "Devpost award", href: "https://devpost.com/software/swyf-see-what-you-fit-f7wyrj" }],
  },
  {
    title: "NinjaHacks 2",
    date: "Dec 2025",
    outcome: "Winning project",
    summary: "The organizers recognized our Kwik submission.",
    links: [{ label: "Devpost award", href: "https://devpost.com/software/kwik-know-who-s-in-krisis-ejh2di" }],
  },
  {
    title: "AsterHacks",
    date: "2025",
    outcome: "Asters Achievement Award",
    summary: "Kwik earned the Asters Achievement Award.",
    links: [{ label: "Devpost award", href: "https://devpost.com/software/kwik-know-who-s-in-krisis" }],
  },
  {
    title: "HackNomics",
    date: "2025",
    outcome: "3rd place",
    summary: "Kwik placed third at HackNomics.",
    links: [{ label: "Devpost award", href: "https://devpost.com/software/kwik-know-who-s-in-krisis" }],
  },
  {
    title: "Hyperbloom September AI/ML",
    date: "2026",
    outcome: "3rd place · CodeCrafters prize",
    summary: "Jayati Ahuja and I entered Kwik 112 and earned a six-month CodeCrafters membership.",
    links: [{ label: "Winning Devpost entry", href: "https://devpost.com/software/kwik-know-who-s-in-krisis-jez50c" }],
  },
];

export const contributions = [
  {
    project: "Kubernetes Headlamp",
    change: "Added Gateway API views so operators can inspect TCP and UDP routes in the cluster UI.",
    ref: "#7002",
    href: "https://github.com/kubernetes-sigs/headlamp/pull/7002",
  },
  {
    project: "Agent Orchestrator",
    change: "Built a sidebar flow for reporting feedback from an agent session.",
    ref: "#2348",
    href: "https://github.com/OrchestratorInc/agent-orchestrator/pull/2348",
  },
  {
    project: "ReverbCode",
    change: "Fixed the frontend to show the Git branch the session is actually using.",
    ref: "#358",
    href: "https://github.com/aoagents/ReverbCode/pull/358",
  },
  {
    project: "Awesome Phone Call Agents",
    change: "Contributed a simulated emergency-intake practice call with an offline test suite.",
    ref: "#458",
    href: "https://github.com/CALLE-AI/awesome-phone-call-agents/pull/458",
  },
];

export const skills = [
  { name: "Languages", tools: "Python, TypeScript, JavaScript, SQL, Swift, C/C++" },
  { name: "Web", tools: "React, Next.js, Vite, Tailwind CSS, shadcn/ui" },
  { name: "Mobile", tools: "SwiftUI, React Native, Expo" },
  { name: "Backend & data", tools: "Node.js, Express, REST APIs, Django REST Framework, PostgreSQL, MongoDB, MySQL, Firebase, Supabase" },
  { name: "AI & agents", tools: "MCP, LangChain, CrewAI, AutoGen, Gemini API, OpenAI API, n8n" },
  { name: "Security", tools: "Digital forensics, ISO 27001, OSINT, Kali Linux" },
  { name: "Testing & delivery", tools: "Git, Docker, Playwright, pytest, GitHub Actions, CI/CD, Vercel, Render" },
];

export const securityCredits = [
  {
    organization: "Hunter",
    credit: "Hall of Fame · $300 listed",
    href: "https://hunter.io/security-bounty-program",
  },
  {
    organization: "JD Services",
    credit: "Hall of Fame",
    href: "https://jd-services.eu/vdp/#hall-of-fame",
  },
  {
    organization: "IronCore Labs",
    credit: "Security advisory credit",
    href: "https://ironcorelabs.com/trust-center/security-advisories/",
  },
];
