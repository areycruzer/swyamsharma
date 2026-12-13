import type { Project } from "@/config/types";
import type { ProjectExplorerItem } from "@/components/project-explorer";

export const projectsSectionConfig = {
  title: "Projects",
  liveButtonLabel: "Live site",
  sourceButtonLabel: "Source code",
};

export interface ProjectStudy extends Project {
  /** A separate current walkthrough when the case also includes an earlier demo. */
  walkthrough?: { src: string; caption: string };
  links: { label: string; href: string; kind?: "source" | "live" }[];
  story: { heading: string; text: string; chart?: { src: string; alt: string; caption: string } }[];
  media: { src: string; alt: string; video?: string; caption: string };
}

const caseStudies: ProjectStudy[] = [
  {
    id: "lore",
    walkthrough: {
      src: "/videos/lore.mp4",
      caption: "Ask Lore about a synthetic customer account, inspect its pipeline, and follow the citations behind a recommendation.",
    },
    title: "Lore",
    tagline: "Cited account histories for Singtel",
    description: "A cited customer history for Singtel’s account teams, built with a six-person team in Singapore.",
    image: "/project-art/lore-cover.webp",
    imageAlt: "A Lore account record connecting CRM, meeting notes and operations reports",
    imageTone: "dark",
    year: 2026,
    status: "shipped",
    category: "Enterprise AI",
    tags: [
      "Python",
      "MCP",
      "Salesforce",
      "Git"
    ],
    order: 1,
    links: [
      {
        label: "Source code",
        kind: "source",
        href: "https://github.com/areycruzer/lore"
      },
      {
        label: "Hackathon at SMU",
        href: "https://iie.smu.edu.sg/singapore-india-hackathon-2026"
      }
    ],
    story: [
      {
        heading: "One customer, many records",
        text: "A support engineer might hear something an account manager needs to know. The useful detail could be in a transcript, a CRM field, or an operations thread. Our team built Lore to bring those records together and let an account manager follow an answer back to its source."
      },
      {
        heading: "Keep the source attached",
        text: "I built the initial two-layer MCP prototype. The assistant sees a permission-checked interface, while a separate set of tools handles records and actions. The account wiki keeps a history of changes, so a later update can supersede an earlier one without erasing the original evidence. I also built the Connect Lore page to guide a teammate through setup."
      },
      {
        heading: "The Singtel track",
        text: "AICTE selected me to represent India at the Singapore–India Hackathon. Three teammates from India and three from Singapore built the prototype at Singapore Management University. We finished in the Top 5 of the Singtel track. The public demo uses synthetic customer records."
      }
    ],
    media: {
      src: "/project-art/lore.webp",
      alt: "Connect Lore setup page rendered with a synthetic demo account",
      caption: "The Connect Lore page guides an account manager through adding the prototype to ChatGPT. Shown with demo data."
    }
  },
  {
    id: "kwik-112",
    walkthrough: {
      src: "/videos/kwik-112.mp4",
      caption: "The AssemblyAI prototype follows a scripted caller through intake and displays synthetic incidents on the dispatcher’s board.",
    },
    title: "Kwik 112",
    tagline: "Multilingual emergency intake",
    description: "A multilingual emergency-intake prototype that keeps the dispatcher in control of severity and dispatch.",
    image: "/project-art/kwik-console.webp",
    imageAlt: "Incident map and responder locations on the Kwik 112 dispatch console",
    imageTone: "dark",
    year: 2026,
    status: "shipped",
    category: "Voice AI",
    tags: [
      "TypeScript",
      "React",
      "WebSockets",
      "AssemblyAI"
    ],
    order: 2,
    links: [
      {
        label: "Live prototype",
        kind: "live",
        href: "https://kwik112-assemblyai.vercel.app"
      },
      {
        label: "Current source",
        kind: "source",
        href: "https://github.com/areycruzer/kwik112-assemblyai"
      },
      {
        label: "Original build",
        kind: "source",
        href: "https://github.com/areycruzer/Kwik"
      },
      {
        label: "Original demo",
        href: "https://www.youtube.com/watch?v=Ka1ObWIoYsI"
      }
    ],
    story: [
      {
        heading: "Taking the first call",
        text: "We built the original Kwik for Ride Hack 2025. The current prototype handles Hindi, Hinglish, and English. While a caller speaks, the agent can propose incident updates and the dispatcher can see them in the console."
      },
      {
        heading: "Who can lower severity?",
        text: "Before building the triage flow, I asked what should happen if an agent flags a situation as critical and then changes its mind. The application now enforces a severity floor in code. The agent can raise severity, and a human dispatcher owns the final decision."
      },
      {
        heading: "A browser-only failure",
        text: "Our TypeScript build passed, but the browser rejected the audio worklet. I traced the error to type annotations inside a string that the browser executed as JavaScript. We removed the annotations and added a parse test to catch the same failure earlier."
      }
    ],
    media: {
      src: "/videos/kwik.jpg",
      video: "/videos/kwik.mp4",
      alt: "Dispatch map in the original Kwik prototype",
      caption: "An excerpt from the original hackathon demo. The linked prototype shows the newer AssemblyAI voice station."
    }
  },
  {
    id: "substrate-friction",
    title: "Substrate Friction",
    tagline: "Test selection for coding agents",
    description: "A CI benchmark that asks when a coding agent has enough evidence to skip tests.",
    image: "/project-art/substrate-cover.webp",
    imageAlt: "Substrate Friction project artwork",
    imageTone: "dark",
    year: 2026,
    status: "shipped",
    category: "Developer tools",
    tags: [
      "Python",
      "HydraDB",
      "Pyright",
      "GitHub Actions"
    ],
    order: 3,
    links: [
      {
        label: "Project site",
        kind: "live",
        href: "https://areycruzer.github.io/substrate-friction/"
      },
      {
        label: "Benchmark and code",
        kind: "source",
        href: "https://github.com/areycruzer/substrate-friction"
      },
      {
        label: "Demo video",
        href: "https://www.youtube.com/watch?v=5RH1bvMIUKo"
      },
      {
        label: "Benchmark write-up on X",
        href: "https://x.com/areyswyam/status/2091572843175649598"
      }
    ],
    story: [
      {
        heading: "Could the graph find the right test?",
        text: "Jayati Ahuja and I built a CI gate for coding agents. I tested whether walking a Python call graph from a changed function would reach a test known to catch the bug. We used 172 labeled SWE-bench fixes from seven repositories."
      },
      {
        heading: "A result that changed the tool",
        text: "The type-resolved graph reached the guarding test for 72 of 172 fixes, about 42%. That fell well below our 95% threshold. I made the tool fall back to the full test suite whenever the evidence was too weak to justify skipping tests.",
        chart: {
          src: "/project-art/substrate-chart.webp",
          alt: "Guarding-test recall by graph class compared with a 0.95 threshold.",
          caption: "Measured recall for each graph class. The chart reports a separate sample size for each comparison."
        }
      },
      {
        heading: "Inspect the benchmark",
        text: "The repository includes the data, commands, and comparison between extractors. A later tracing study reports results on a smaller subset, with its own sample size. Our team earned third place overall and a $1,500 team prize at HackHydra."
      }
    ],
    media: {
      src: "/videos/substrate-friction.jpg",
      video: "/videos/substrate-friction.mp4",
      alt: "Substrate Friction benchmark demo",
      caption: "An excerpt from our project demo. The repository contains the benchmark and its labels."
    }
  },
  {
    id: "shree-anna",
    title: "Shree Anna",
    tagline: "Mobile millet marketplace",
    description: "A mobile millet marketplace connecting farmers, producer organizations, self-help groups, and consumers.",
    image: "/videos/shree-anna.jpg",
    imageAlt: "Shree Anna project identity and mobile artwork",
    imageTone: "dark",
    year: 2025,
    status: "shipped",
    category: "Mobile",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js"
    ],
    order: 4,
    links: [
      {
        label: "Mobile source",
        kind: "source",
        href: "https://github.com/areycruzer/ShreeAnnaMobile"
      },
      {
        label: "Hackathon write-up",
        href: "https://www.linkedin.com/posts/areyswyam_sih2025-smartindiahackathon-innovation-activity-7404868108923875328-hwF5"
      }
    ],
    story: [
      {
        heading: "Following the millet supply chain",
        text: "I was lead developer on the team building Shree Anna for Smart India Hackathon 2025. A producer listing a batch and a consumer looking it up need different information. We designed role-based mobile flows around batch tracking, traceability, and market access."
      },
      {
        heading: "Smart India Hackathon 2025",
        text: "Our team won for problem statement SIH25265, the digital marketplace for the millet value chain. The mobile repository and my write-up document what we presented."
      }
    ],
    media: {
      src: "/videos/shree-anna.jpg",
      video: "/videos/shree-anna.mp4",
      alt: "Shree Anna project artwork",
      caption: "Filter the sample millet marketplace by category and search the catalog for Bajra in our Smart India Hackathon prototype."
    }
  },
  {
    id: "deltakit",
    title: "Deltakit noise benchmark",
    tagline: "Quantum simulation benchmarks",
    description: "A 56-trial pilot measuring how much of a quantum simulation budget gets spent finding a useful range.",
    image: "/project-art/deltakit-counts.webp",
    imageAlt: "Observed logical failure counts for the Deltakit pilot runs",
    imageTone: "dark",
    year: 2026,
    status: "shipped",
    category: "Research",
    tags: [
      "Python",
      "Stim",
      "PyMatching",
      "Deltakit"
    ],
    order: 5,
    links: [
      {
        label: "Raw counts and method",
        href: "https://github.com/Deltakit/deltakit/issues/420#issuecomment-7316679083"
      },
      {
        label: "Deltakit issue #420",
        href: "https://github.com/Deltakit/deltakit/issues/420"
      }
    ],
    story: [
      {
        heading: "Searching costs simulations too",
        text: "For Deltakit issue #420, I built an AI-assisted harness that gives range selection and model fitting the same overall budget. I compared manually fixed bounds with automatic bounds while counting every shot toward a cap of 600,000."
      },
      {
        heading: "When the search came back empty",
        text: "In five of six shared-noise runs with 40,000 shots per pilot circuit, the center check passed. Each of those five runs spent 400,000 shots probing the range and still returned no bounds. Doubling the calibration rates changed the outcome in two follow-up runs, so the result depends on the simulation settings."
      },
      {
        heading: "Reproducing the result",
        text: "I posted the settings, raw shot counts, and logical-failure counts in the maintainers’ issue. The note identifies the exact revision and separates the repeated base experiments from the smaller sensitivity check."
      }
    ],
    media: {
      src: "/project-art/deltakit-counts.webp",
      video: "/videos/deltakit.mp4",
      alt: "Pilot failure counts grouped by noise setting and number of shots",
      caption: "Walk through my benchmark note on Deltakit issue #420 and open the raw shot and failure counts for the pilot."
    }
  },
  {
    id: "hire",
    title: "Hire",
    tagline: "Student job search workspace",
    description: "A student-built job search workspace that brings role discovery and application tracking into one place.",
    image: "/project-art/hire.webp",
    imageAlt: "Hire’s public product homepage",
    imageTone: "dark",
    year: 2026,
    status: "building",
    category: "Product engineering",
    tags: [
      "Web application",
      "AI-assisted workflows"
    ],
    order: 6,
    links: [
      {
        label: "Visit Hire",
        kind: "live",
        href: "https://hire-autonomous-job-platform.vercel.app/"
      }
    ],
    story: [
      {
        heading: "Built from our own job search",
        text: "Jayati Ahuja and I were applying for roles while in college. We kept re-entering the same details and switching between job boards, email, and spreadsheets to remember what came next. We built Hire around that experience and demonstrated it to students at our college."
      },
      {
        heading: "Keep the applicant in the loop",
        text: "The product brings résumé information, projects, role matches, and application status together. We designed assisted application flows so the applicant can review their details and stay in control of what is sent. Jayati recorded the product demo."
      }
    ],
    media: {
      src: "/project-art/hire.webp",
      video: "/videos/hire.mp4",
      alt: "Public landing page of Hire",
      caption: "Jayati Ahuja and I built Hire. With demo listings, the walkthrough shows a role match, saving a job, an assisted application form, and the tracking board."
    }
  },
  {
    id: "dreamspace",
    title: "DreamSpace",
    tagline: "Multi-agent interior design",
    description: "A multi-agent interior-design assistant built with a four-person hackathon team.",
    image: "/videos/dreamspace.jpg",
    imageAlt: "DreamSpace interior-design demo",
    imageTone: "dark",
    year: 2025,
    status: "shipped",
    category: "Applied AI",
    tags: [
      "CrewAI",
      "AutoGen",
      "Python",
      "React"
    ],
    order: 7,
    links: [
      {
        label: "Watch the demo",
        href: "https://www.youtube.com/watch?v=bx4HNeQsdbE"
      }
    ],
    story: [
      {
        heading: "A design brief through an agent pipeline",
        text: "Our team of four built an interior-design assistant with CrewAI and AutoGen behind a React interface. The demo follows a request through the product and shows the design output in the same workspace."
      },
      {
        heading: "The hackathon result",
        text: "DreamSpace earned first place at the KIET AI Hackathon. The video captures the prototype we presented."
      }
    ],
    media: {
      src: "/videos/dreamspace.jpg",
      video: "/videos/dreamspace.mp4",
      alt: "DreamSpace product demonstration",
      caption: "An excerpt from our interior-design assistant demo."
    }
  },
  {
    id: "dishedit",
    title: "DishEdit",
    tagline: "Ingredient editing on iOS",
    description: "An iOS ordering prototype that lets diners edit ingredients directly on a dish.",
    image: "/videos/dishedit.jpg",
    imageAlt: "The DishEdit iOS prototype",
    imageTone: "dark",
    year: 2026,
    status: "shipped",
    category: "Mobile",
    tags: [
      "Swift",
      "SwiftUI",
      "iOS"
    ],
    order: 8,
    links: [
      {
        label: "iOS source",
        kind: "source",
        href: "https://github.com/areycruzer/DishEdit"
      },
      {
        label: "Watch the demo",
        href: "https://youtube.com/shorts/_dE1RKzX3zs"
      }
    ],
    story: [
      {
        heading: "Tap the ingredient",
        text: "Vansh Nagpal, Shray Dobhal, and I built DishEdit to make a restaurant customization easier to communicate. A diner can tap an ingredient to remove it, add a restaurant-approved extra, and preview the order before sending it to the kitchen."
      },
      {
        heading: "From preview to order",
        text: "Keeping changes tied to the restaurant’s available options gives the kitchen a clear order. The SwiftUI source and the short demo show the interaction from the diner’s side."
      }
    ],
    media: {
      src: "/videos/dishedit.jpg",
      video: "/videos/dishedit.mp4",
      alt: "DishEdit interface for customizing an order",
      caption: "Ingredient selection and the order preview in SwiftUI."
    }
  },
  {
    id: "skinai",
    title: "SkinAI",
    tagline: "Self-hosted skincare assistant",
    description: "A self-hosted skincare assistant for product search, article retrieval, and photo-based queries.",
    image: "/videos/skinai.jpg",
    imageAlt: "The SkinAI assistant in the public demo",
    imageTone: "dark",
    year: 2026,
    status: "shipped",
    category: "Applied AI",
    tags: [
      "Python",
      "FastAPI",
      "Gemini",
      "Weaviate",
      "Docker"
    ],
    order: 9,
    links: [
      {
        label: "Watch the demo",
        href: "https://youtu.be/EaOpcie9nKY"
      }
    ],
    story: [
      {
        heading: "Three ways to ask a question",
        text: "For a take-home project, I extended Weaviate’s Elysia agent framework with product search, retrieval over a skincare company’s blog posts, and a Gemini 2.5 Flash image-analysis flow. Different questions can be answered using different tools."
      },
      {
        heading: "Running it end to end",
        text: "I self-hosted the assistant with Docker and Caddy. The public video shows the application and its responses."
      }
    ],
    media: {
      src: "/videos/skinai.jpg",
      video: "/videos/skinai.mp4",
      alt: "Search and chat in SkinAI",
      caption: "An excerpt from the public demonstration of the self-hosted assistant."
    }
  },
  {
    id: "hajiri",
    title: "Hajiri",
    tagline: "Attendance on a construction site",
    description: "A foreman can take a crew’s attendance on a phone, even when the site has no signal.",
    image: "/videos/hajiri.jpg",
    imageAlt: "Hajiri construction-site attendance prototype",
    imageTone: "light",
    year: 2025,
    status: "shipped",
    category: "Field software",
    tags: ["React", "IndexedDB", "Express", "SQLite"],
    order: 10,
    links: [
      { label: "Source code", kind: "source", href: "https://github.com/areycruzer/erp_v0" },
    ],
    story: [
      {
        heading: "Taking attendance at the site",
        text: "Hajiri means attendance in Hindi. I built a mobile-first prototype around the people who keep that record. The foreman selects a site and marks the workers present. The site supervisor reviews those entries and can approve or reject them.",
      },
      {
        heading: "When the connection drops",
        text: "An entry can stay on the phone in IndexedDB until the app can reach the server again. Once submitted, the attendance record and its review are available to the office. An audit log lets an administrator follow later changes.",
      },
    ],
    media: {
      src: "/videos/hajiri.jpg",
      video: "/videos/hajiri.mp4",
      alt: "The Hajiri web app running with demo records",
      caption: "The foreman’s dashboard and attendance form with sample site data.",
    },
  },
  {
    id: "godown",
    title: "Godown",
    tagline: "Permissions for a multi-tenant API",
    description: "A Django service that lets each organization define roles, grant permissions and see who changed them.",
    image: "/videos/godown.jpg",
    imageAlt: "Godown’s roles and access console for a demonstration organization",
    imageTone: "light",
    year: 2026,
    status: "shipped",
    category: "Backend engineering",
    tags: ["Django REST Framework", "Python", "Celery"],
    order: 11,
    links: [
      { label: "Source code", kind: "source", href: "https://github.com/areycruzer/godown-rbac-system" },
    ],
    story: [
      {
        heading: "Who can create a purchase order?",
        text: "Two organizations can use the same API and give different people permission to place an order. I built Godown so an administrator can create a procurement role, choose its permissions and assign it within one organization.",
      },
      {
        heading: "Following a change",
        text: "A feature can be enabled for one tenant before it reaches the others. The service checks both the feature flag and the person’s role. When an administrator changes access, the audit trail records the before and after values.",
      },
    ],
    media: {
      src: "/videos/godown.jpg",
      video: "/videos/godown.mp4",
      alt: "Roles, feature flags and audit records in the Godown console",
      caption: "Creating a role, opening feature flags and inspecting the audit trail in a local demo tenant.",
    },
  },
  {
    id: "hackhalt",
    title: "HackHalt",
    tagline: "Cyber awareness for schools and communities",
    description: "Our team built a website for workshops on recognizing scams and practicing safer habits online.",
    image: "/videos/hackhalt.jpg",
    imageAlt: "HackHalt’s cybersecurity awareness website",
    imageTone: "dark",
    year: 2025,
    status: "shipped",
    category: "Security education",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    order: 12,
    links: [
      { label: "Source code", kind: "source", href: "https://github.com/areycruzer/hackhalt" },
    ],
    story: [
      {
        heading: "Talking about scams in everyday language",
        text: "I worked with the HackHalt team on a public site for its cyber-awareness initiative. A school or community organizer can see what a workshop covers, from spotting phishing messages to using social media more safely.",
      },
      {
        heading: "Showing what a session looks like",
        text: "The site brings workshop descriptions, photographs from outreach sessions and the team behind them into one place. Visitors can see how the program changes for students, teachers and working professionals.",
      },
    ],
    media: {
      src: "/videos/hackhalt.jpg",
      video: "/videos/hackhalt.mp4",
      alt: "HackHalt’s program and outreach pages",
      caption: "A recording of the team’s public awareness website.",
    },
  },
  {
    id: "lazorkit",
    title: "LazorKit Starter",
    tagline: "A passkey wallet on Solana devnet",
    description: "A React starter for exploring a wallet that uses a device passkey to sign messages and send test transactions.",
    image: "/videos/lazorkit.jpg",
    imageAlt: "The LazorKit Starter site and its interactive playground",
    imageTone: "dark",
    year: 2025,
    status: "shipped",
    category: "Developer tools",
    tags: ["React", "TypeScript", "LazorKit", "Solana"],
    order: 13,
    links: [
      { label: "Devnet playground", kind: "live", href: "https://lazorkit-starter-hero.vercel.app" },
      { label: "Source code", kind: "source", href: "https://github.com/areycruzer/lazorkit-starter-hero" },
    ],
    story: [
      {
        heading: "From passkey to first signature",
        text: "I built a starter around the LazorKit SDK to make its wallet flow easier to try. The playground walks a developer from creating a passkey on their device to signing a message or sending a transaction with test SOL.",
      },
      {
        heading: "Seeing what the wallet did",
        text: "The playground keeps a debug console alongside the actions. After a transfer, a developer can open the signature in the explorer to check the result on Solana devnet.",
      },
    ],
    media: {
      src: "/videos/lazorkit.jpg",
      video: "/videos/lazorkit.mp4",
      alt: "Navigating the LazorKit Starter app",
      caption: "The starter’s landing page, tutorials and passkey setup guide.",
    },
  },
  {
    id: "swyf",
    title: "SWYF",
    tagline: "Virtual fitting room",
    description: "An early team prototype for trying on clothes digitally and using computer vision to suggest outfit colors.",
    image: "/videos/swyf.jpg",
    imageAlt: "The SWYF virtual fitting room demo",
    imageTone: "dark",
    year: 2025,
    status: "shipped",
    category: "Computer vision",
    tags: ["React", "Python", "OpenCV"],
    order: 14,
    links: [
      { label: "Code Rush award", href: "https://devpost.com/software/swyf-see-what-you-fit-f7wyrj" },
      { label: "Devpost submission", href: "https://devpost.com/software/swyf-see-what-you-fit-w1vm25" },
      { label: "Full team demo", href: "https://www.youtube.com/watch?v=Jifin_dZOWk" },
    ],
    story: [
      {
        heading: "Trying clothes on before buying",
        text: "Our team built SWYF, short for See What You Fit, to explore how shoppers could preview clothes online. The prototype used garment overlays to show what an item might look like.",
      },
      {
        heading: "Suggesting colors from a photo",
        text: "We also built a computer-vision tool that estimates skin tone from an uploaded photo and suggests a color palette. The team demo shows how that feature fit alongside the virtual try-on prototype.",
      },
    ],
    media: {
      src: "/videos/swyf.jpg",
      video: "/videos/swyf.mp4",
      alt: "The SWYF prototype opening its color analyzer and showing suggested colors",
      caption: "An excerpt from the team’s hackathon demo.",
    },
  },
  {
    id: "orbix",
    title: "Orbix",
    tagline: "VAT refund and payroll prototype on Aptos",
    description: "A team prototype for preparing VAT refund claims and organizing batch payroll transfers.",
    image: "/videos/orbix.jpg",
    imageAlt: "The Orbix VAT refund form",
    imageTone: "light",
    year: 2025,
    status: "shipped",
    category: "Blockchain",
    tags: ["Aptos", "Move", "React", "Supabase"],
    order: 15,
    links: [
      { label: "Team submission", href: "https://devpost.com/software/orbix" },
      { label: "Team repository", kind: "source", href: "https://github.com/somewherelostt/Orbix" },
      { label: "Full team demo", href: "https://www.youtube.com/watch?v=EjJfqjZ_piI" },
    ],
    story: [
      {
        heading: "Preparing a VAT refund",
        text: "I worked on Orbix’s wallet-native refund flow. The prototype lets a user attach invoice evidence and review the claim before submitting it.",
      },
      {
        heading: "Grouping payments",
        text: "The team also built a payroll dashboard and an Aptos Move contract for grouping transfers. The demo walks through both workflows using test data.",
      },
    ],
    media: {
      src: "/videos/orbix.jpg",
      video: "/videos/orbix.mp4",
      alt: "The Orbix demo showing the refund form, refund history and invoice upload",
      caption: "The team demo shows the invoice upload and refund history.",
    },
  },
  {
    id: "vita",
    title: "VITA Protocol",
    tagline: "Mantle concept for pledging future work hours",
    description: "A Web3 prototype exploring how a developer could link a GitHub profile and represent pledged work hours on Mantle.",
    image: "/videos/vita.jpg",
    imageAlt: "The VITA Protocol prototype on Mantle",
    imageTone: "dark",
    year: 2026,
    status: "shipped",
    category: "Blockchain",
    tags: ["Mantle", "Next.js", "TypeScript"],
    order: 16,
    links: [
      { label: "Live prototype", kind: "live", href: "https://vita-ashy.vercel.app/" },
    ],
    story: [
      {
        heading: "From a GitHub profile to pledged hours",
        text: "I built a prototype that walks through linking a developer profile, choosing how many hours to pledge, and reviewing the associated token concept.",
      },
      {
        heading: "Showing the workflow",
        text: "The landing page explains the three steps, and the docs describe how the concept uses Mantle. The walkthrough covers the prototype and its documentation.",
      },
    ],
    media: {
      src: "/videos/vita.jpg",
      video: "/videos/vita.mp4",
      alt: "Scrolling through VITA’s three-step overview and documentation",
      caption: "A walkthrough of the deployed prototype and its docs.",
    },
  },
];

export const projectsConfig = caseStudies.map((project) => ({
  ...project,
  previewVideo: project.walkthrough?.src ?? project.media.video,
  previewCaption: project.walkthrough?.caption ?? project.media.caption,
  liveUrl: project.links.find((link) => link.kind === "live")?.href,
  githubUrl: project.links.find((link) => link.kind === "source")?.href,
}));

const featuredStudyIds = new Set([
  "lore", "substrate-friction", "deltakit", "hire", "dishedit", "shree-anna", "hajiri",
]);

export const featuredProjects: ProjectExplorerItem[] = projectsConfig
  .filter((project) => featuredStudyIds.has(project.id))
  .map((project) => ({
    id: project.id,
    href: `/project/${project.id}`,
    title: project.title,
    subtitle: project.tagline,
    year: project.year,
    order: project.order,
    image: project.image,
    imageAlt: project.imageAlt,
    video: project.previewVideo,
  }));

// The original Ride Hack prototype predates the AssemblyAI build in the archive.
featuredProjects.push({
  id: "kwik-ride-hack",
  href: "/project/kwik-112#demo",
  title: "Kwik",
  subtitle: "Ride Hack dispatch prototype",
  year: 2025,
  order: 3,
  image: "/videos/kwik.jpg",
  video: "/videos/kwik.mp4",
  imageAlt: "Dispatch map in the original Kwik prototype",
});
