export interface PortfolioProject {
  id: string;
  title: string;
  year: number;
  category: string;
  summary: string;
  cover: string;
  coverAlt: string;
  technologies: string[];
  story: {
    heading: string;
    text: string;
    chart?: { src: string; alt: string; caption: string };
  }[];
  links: { label: string; href: string }[];
  media: { src: string; alt: string; video?: string; caption: string };
}

export const projects: PortfolioProject[] = [
  {
    id: "lore", title: "Lore", year: 2026, category: "Enterprise AI",
    summary: "A cited customer history for Singtel’s account teams, built with a six-person team in Singapore.",
    cover: "/project-art/lore-cover.webp", coverAlt: "A Lore account record connecting CRM, meeting notes and operations reports",
    technologies: ["Python", "MCP", "Salesforce", "Git"],
    story: [
      { heading: "One customer, many records", text: "A support engineer might hear something an account manager needs to know. The useful detail could be in a transcript, a CRM field, or an operations thread. Our team built Lore to bring those records together and let an account manager follow an answer back to its source." },
      { heading: "Keep the source attached", text: "I built the initial two-layer MCP prototype. The assistant sees a permission-checked interface, while a separate set of tools handles records and actions. The account wiki keeps a history of changes, so a later update can supersede an earlier one without erasing the original evidence. I also built the Connect Lore page to guide a teammate through setup." },
      { heading: "The Singtel track", text: "AICTE selected me to represent India at the Singapore–India Hackathon. Three teammates from India and three from Singapore built the prototype at Singapore Management University. We finished in the Top 5 of the Singtel track. The public demo uses synthetic customer records." },
    ],
    links: [{ label: "Source code", href: "https://github.com/areycruzer/lore" }, { label: "Hackathon at SMU", href: "https://iie.smu.edu.sg/singapore-india-hackathon-2026" }],
    media: { src: "/project-art/lore.webp", alt: "Connect Lore setup page rendered with a synthetic demo account", caption: "The Connect Lore page guides an account manager through adding the prototype to ChatGPT. Shown with demo data." },
  },
  {
    id: "kwik-112", title: "Kwik 112", year: 2026, category: "Voice AI",
    summary: "A multilingual emergency-intake prototype that keeps the dispatcher in control of severity and dispatch.",
    cover: "/project-art/kwik-console.webp", coverAlt: "Incident map and responder locations on the Kwik 112 dispatch console",
    technologies: ["TypeScript", "React", "WebSockets", "AssemblyAI"],
    story: [
      { heading: "Taking the first call", text: "We built the original Kwik for Ride Hack 2025. The current prototype handles Hindi, Hinglish, and English. While a caller speaks, the agent can propose incident updates and the dispatcher can see them in the console." },
      { heading: "Who can lower severity?", text: "Before building the triage flow, I asked what should happen if an agent flags a situation as critical and then changes its mind. The application now enforces a severity floor in code. The agent can raise severity, and a human dispatcher owns the final decision." },
      { heading: "A browser-only failure", text: "Our TypeScript build passed, but the browser rejected the audio worklet. I traced the error to type annotations inside a string that the browser executed as JavaScript. We removed the annotations and added a parse test to catch the same failure earlier." },
    ],
    links: [{ label: "Live prototype", href: "https://kwik112-assemblyai.vercel.app" }, { label: "Current source", href: "https://github.com/areycruzer/kwik112-assemblyai" }, { label: "Original build", href: "https://github.com/areycruzer/Kwik" }, { label: "Original demo", href: "https://www.youtube.com/watch?v=Ka1ObWIoYsI" }],
    media: { src: "/videos/kwik.jpg", video: "/videos/kwik.mp4", alt: "Dispatch map in the original Kwik prototype", caption: "An excerpt from the original hackathon demo. The linked prototype shows the newer AssemblyAI voice station." },
  },
  {
    id: "substrate-friction", title: "Substrate Friction", year: 2026, category: "Developer tools",
    summary: "A CI benchmark that asks when a coding agent has enough evidence to skip tests.",
    cover: "/project-art/substrate-cover.webp", coverAlt: "Substrate Friction project artwork",
    technologies: ["Python", "HydraDB", "Pyright", "GitHub Actions"],
    story: [
      { heading: "Could the graph find the right test?", text: "Jayati Ahuja and I built a CI gate for coding agents. I tested whether walking a Python call graph from a changed function would reach a test known to catch the bug. We used 172 labeled SWE-bench fixes from seven repositories." },
      { heading: "A result that changed the tool", text: "The type-resolved graph reached the guarding test for 72 of 172 fixes, about 42%. That fell well below our 95% threshold. I made the tool fall back to the full test suite whenever the evidence was too weak to justify skipping tests.", chart: {
        src: "/project-art/substrate-chart.webp",
        alt: "Guarding-test recall by graph class compared with a 0.95 threshold.",
        caption: "Measured recall for each graph class. The chart reports a separate sample size for each comparison.",
      } },
      { heading: "Inspect the benchmark", text: "The repository includes the data, commands, and comparison between extractors. A later tracing study reports results on a smaller subset, with its own sample size. Our team earned third place overall and a $1,500 team prize at HackHydra." },
    ],
    links: [{ label: "Project site", href: "https://areycruzer.github.io/substrate-friction/" }, { label: "Benchmark and code", href: "https://github.com/areycruzer/substrate-friction" }, { label: "Demo video", href: "https://www.youtube.com/watch?v=5RH1bvMIUKo" }],
    media: { src: "/videos/substrate-friction.jpg", video: "/videos/substrate-friction.mp4", alt: "Substrate Friction benchmark demo", caption: "An excerpt from our project demo. The repository contains the benchmark and its labels." },
  },
  {
    id: "shree-anna", title: "Shree Anna", year: 2025, category: "Mobile",
    summary: "A mobile millet marketplace connecting farmers, producer organizations, self-help groups, and consumers.",
    cover: "/videos/shree-anna.jpg", coverAlt: "Shree Anna project identity and mobile artwork",
    technologies: ["React Native", "Expo", "TypeScript", "Node.js"],
    story: [
      { heading: "Following the millet supply chain", text: "I was lead developer on the team building Shree Anna for Smart India Hackathon 2025. A producer listing a batch and a consumer looking it up need different information. We designed role-based mobile flows around batch tracking, traceability, and market access." },
      { heading: "Smart India Hackathon 2025", text: "Our team won for problem statement SIH25265, the digital marketplace for the millet value chain. The mobile repository and my write-up document what we presented." },
    ],
    links: [{ label: "Mobile source", href: "https://github.com/areycruzer/ShreeAnnaMobile" }, { label: "Hackathon write-up", href: "https://www.linkedin.com/posts/areyswyam_sih2025-smartindiahackathon-innovation-activity-7404868108923875328-hwF5" }],
    media: { src: "/videos/shree-anna.jpg", alt: "Shree Anna project artwork", caption: "Shree Anna, built for Smart India Hackathon 2025." },
  },
  {
    id: "deltakit", title: "Deltakit noise benchmark", year: 2026, category: "Research",
    summary: "A 56-trial pilot measuring how much of a quantum simulation budget gets spent finding a useful range.",
    cover: "/project-art/deltakit-counts.webp", coverAlt: "Observed logical failure counts for the Deltakit pilot runs",
    technologies: ["Python", "Stim", "PyMatching", "Deltakit"],
    story: [
      { heading: "Searching costs simulations too", text: "For Deltakit issue #420, I built an AI-assisted harness that gives range selection and model fitting the same overall budget. I compared manually fixed bounds with automatic bounds while counting every shot toward a cap of 600,000." },
      { heading: "When the search came back empty", text: "In five of six shared-noise runs with 40,000 shots per pilot circuit, the center check passed. Each of those five runs spent 400,000 shots probing the range and still returned no bounds. Doubling the calibration rates changed the outcome in two follow-up runs, so the result depends on the simulation settings." },
      { heading: "Reproducing the result", text: "I posted the settings, raw shot counts, and logical-failure counts in the maintainers’ issue. The note identifies the exact revision and separates the repeated base experiments from the smaller sensitivity check." },
    ],
    links: [{ label: "Raw counts and method", href: "https://github.com/Deltakit/deltakit/issues/420#issuecomment-7316679083" }, { label: "Deltakit issue #420", href: "https://github.com/Deltakit/deltakit/issues/420" }],
    media: { src: "/project-art/deltakit-counts.webp", alt: "Pilot failure counts grouped by noise setting and number of shots", caption: "Observed logical failures from the pilot. The linked reproduction note includes counts for individual probes." },
  },
  {
    id: "hire", title: "Hire", year: 2026, category: "Product engineering",
    summary: "A student-built job search workspace that brings role discovery and application tracking into one place.",
    cover: "/project-art/hire.webp", coverAlt: "Hire’s public product homepage",
    technologies: ["Web application", "AI-assisted workflows"],
    story: [
      { heading: "Built from our own job search", text: "Jayati Ahuja and I were applying for roles while in college. We kept re-entering the same details and switching between job boards, email, and spreadsheets to remember what came next. We built Hire around that experience and demonstrated it to students at our college." },
      { heading: "Keep the applicant in the loop", text: "The product brings résumé information, projects, role matches, and application status together. We designed assisted application flows so the applicant can review their details and stay in control of what is sent. Jayati recorded the product demo." },
    ],
    links: [{ label: "Visit Hire", href: "https://hire-autonomous-job-platform.vercel.app/" }],
    media: { src: "/project-art/hire.webp", alt: "Public landing page of Hire", caption: "The public Hire site. This was a joint project with Jayati Ahuja." },
  },
  {
    id: "dreamspace", title: "DreamSpace", year: 2025, category: "Applied AI",
    summary: "A multi-agent interior-design assistant built with a four-person hackathon team.",
    cover: "/videos/dreamspace.jpg", coverAlt: "DreamSpace interior-design demo",
    technologies: ["CrewAI", "AutoGen", "Python", "React"],
    story: [
      { heading: "A design brief through an agent pipeline", text: "Our team of four built an interior-design assistant with CrewAI and AutoGen behind a React interface. The demo follows a request through the product and shows the design output in the same workspace." },
      { heading: "The hackathon result", text: "DreamSpace earned first place at the KIET AI Hackathon. The video captures the prototype we presented." },
    ],
    links: [{ label: "Watch the demo", href: "https://www.youtube.com/watch?v=bx4HNeQsdbE" }],
    media: { src: "/videos/dreamspace.jpg", video: "/videos/dreamspace.mp4", alt: "DreamSpace product demonstration", caption: "An excerpt from our interior-design assistant demo." },
  },
  {
    id: "dishedit", title: "DishEdit", year: 2026, category: "Mobile",
    summary: "An iOS ordering prototype that lets diners edit ingredients directly on a dish.",
    cover: "/videos/dishedit.jpg", coverAlt: "The DishEdit iOS prototype",
    technologies: ["Swift", "SwiftUI", "iOS"],
    story: [
      { heading: "Tap the ingredient", text: "Vansh Nagpal, Shray Dobhal, and I built DishEdit to make a restaurant customization easier to communicate. A diner can tap an ingredient to remove it, add a restaurant-approved extra, and preview the order before sending it to the kitchen." },
      { heading: "From preview to order", text: "Keeping changes tied to the restaurant’s available options gives the kitchen a clear order. The SwiftUI source and the short demo show the interaction from the diner’s side." },
    ],
    links: [{ label: "iOS source", href: "https://github.com/areycruzer/DishEdit" }, { label: "Watch the demo", href: "https://youtube.com/shorts/_dE1RKzX3zs" }],
    media: { src: "/videos/dishedit.jpg", video: "/videos/dishedit.mp4", alt: "DishEdit interface for customizing an order", caption: "Ingredient selection and the order preview in SwiftUI." },
  },
  {
    id: "skinai", title: "SkinAI", year: 2026, category: "Applied AI",
    summary: "A self-hosted skincare assistant for product search, article retrieval, and photo-based queries.",
    cover: "/videos/skinai.jpg", coverAlt: "The SkinAI assistant in the public demo",
    technologies: ["Python", "FastAPI", "Gemini", "Weaviate", "Docker"],
    story: [
      { heading: "Three ways to ask a question", text: "For a take-home project, I extended Weaviate’s Elysia agent framework with product search, retrieval over a skincare company’s blog posts, and a Gemini 2.5 Flash image-analysis flow. Different questions can be answered using different tools." },
      { heading: "Running it end to end", text: "I self-hosted the assistant with Docker and Caddy. The public video shows the application and its responses." },
    ],
    links: [{ label: "Watch the demo", href: "https://youtu.be/EaOpcie9nKY" }],
    media: { src: "/videos/skinai.jpg", video: "/videos/skinai.mp4", alt: "Search and chat in SkinAI", caption: "An excerpt from the public demonstration of the self-hosted assistant." },
  },
];

export function projectPath(project: PortfolioProject) {
  return `/project/${project.id}`;
}
