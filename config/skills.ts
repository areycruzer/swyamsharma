import JSIcon from "@/public/stacks/js";
import NextjsIcon from "@/public/stacks/nextjs";
import ReactIcon from "@/public/stacks/react";
import ShadcnIcon from "@/public/stacks/shadcn";
import TailwindIcon from "@/public/stacks/tailwind";
import TSIcon from "@/public/stacks/ts";
import type { ComponentType } from "react";
import { BsClaude } from "react-icons/bs";
import { MdOutlineTheaterComedy } from "react-icons/md";
import {
  SiDeepgram,
  SiDocker,
  SiElectron,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithubactions,
  SiGo,
  SiGooglechrome,
  SiGooglegemini,
  SiKubernetes,
  SiLighthouse,
  SiModelcontextprotocol,
  SiMongodb,
  SiNodedotjs,
  SiOpenai,
  SiOpenjdk,
  SiPostgresql,
  SiPytest,
  SiPython,
  SiSqlite,
  SiSupabase,
  SiSwift,
  SiVercel,
  SiVite,
  SiVitest,
} from "react-icons/si";

type Skill = {
  name: string;
  icon?: ComponentType<{ size: string }>;
};

type SkillGroup = {
  label: string;
  skills: Skill[];
};

export const skillsSectionConfig: { title: string; categories: SkillGroup[] } = {
  title: "Stack",
  categories: [
    {
      label: "Languages",
      skills: [
        { name: "Python", icon: SiPython },
        { name: "TypeScript", icon: TSIcon },
        { name: "JavaScript", icon: JSIcon },
        { name: "SQL" },
        { name: "Swift", icon: SiSwift },
        { name: "Go (open source)", icon: SiGo },
        { name: "Java (project work)", icon: SiOpenjdk },
        { name: "C/C++ fundamentals" },
      ],
    },
    {
      label: "Web frontend",
      skills: [
        { name: "React", icon: ReactIcon },
        { name: "Next.js", icon: NextjsIcon },
        { name: "Vite", icon: SiVite },
        { name: "Tailwind CSS", icon: TailwindIcon },
        { name: "shadcn/ui", icon: ShadcnIcon },
        { name: "Lighthouse", icon: SiLighthouse },
      ],
    },
    {
      label: "Mobile & desktop",
      skills: [
        { name: "React Native", icon: ReactIcon },
        { name: "Expo", icon: SiExpo },
        { name: "SwiftUI", icon: SiSwift },
        { name: "Electron", icon: SiElectron },
        { name: "Chrome extensions", icon: SiGooglechrome },
      ],
    },
    {
      label: "Backend & data",
      skills: [
        { name: "Node.js", icon: SiNodedotjs },
        { name: "Express", icon: SiExpress },
        { name: "FastAPI", icon: SiFastapi },
        { name: "REST APIs" },
        { name: "PostgreSQL", icon: SiPostgresql },
        { name: "MongoDB", icon: SiMongodb },
        { name: "SQLite", icon: SiSqlite },
        { name: "Supabase", icon: SiSupabase },
        { name: "Row-level security" },
        { name: "Offline sync" },
      ],
    },
    {
      label: "AI & voice",
      skills: [
        { name: "Model Context Protocol (MCP)", icon: SiModelcontextprotocol },
        { name: "OpenAI API", icon: SiOpenai },
        { name: "Gemini API", icon: SiGooglegemini },
        { name: "CrewAI" },
        { name: "AutoGen" },
        { name: "Deepgram", icon: SiDeepgram },
        { name: "AssemblyAI Voice Agent API" },
        { name: "Web Audio & AudioWorklet" },
        { name: "Retrieval with citations" },
        { name: "Claude Code", icon: BsClaude },
        { name: "Codex" },
      ],
    },
    {
      label: "Testing & delivery",
      skills: [
        { name: "Playwright", icon: MdOutlineTheaterComedy },
        { name: "pytest", icon: SiPytest },
        { name: "Vitest", icon: SiVitest },
        { name: "Test selection & benchmarks" },
        { name: "Git", icon: SiGit },
        { name: "GitHub Actions", icon: SiGithubactions },
        { name: "Docker & Compose", icon: SiDocker },
        { name: "Vercel", icon: SiVercel },
        { name: "Kubernetes Gateway API (Headlamp)", icon: SiKubernetes },
      ],
    },
    {
      label: "Security & forensics",
      skills: [
        { name: "Web & API security" },
        { name: "Access-control testing" },
        { name: "Responsible disclosure" },
        { name: "OSINT" },
        { name: "Digital forensics" },
        { name: "Digital evidence acquisition" },
        { name: "Chain of custody" },
      ],
    },
  ],
};
