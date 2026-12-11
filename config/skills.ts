import NextjsIcon from "@/public/stacks/nextjs";
import ReactIcon from "@/public/stacks/react";
import TailwindIcon from "@/public/stacks/tailwind";
import TSIcon from "@/public/stacks/ts";
import type { ComponentType } from "react";
import { MdOutlineTheaterComedy } from "react-icons/md";
import {
  SiDeepgram,
  SiDocker,
  SiElectron,
  SiFastapi,
  SiGithubactions,
  SiModelcontextprotocol,
  SiMongodb,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPython,
  SiSwift,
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
        { name: "TypeScript & JavaScript", icon: TSIcon },
        { name: "SQL" },
      ],
    },
    {
      label: "Web & data",
      skills: [
        { name: "React & Next.js", icon: NextjsIcon },
        { name: "Tailwind CSS", icon: TailwindIcon },
        { name: "Node.js & Express", icon: SiNodedotjs },
        { name: "FastAPI", icon: SiFastapi },
        { name: "PostgreSQL", icon: SiPostgresql },
        { name: "MongoDB", icon: SiMongodb },
      ],
    },
    {
      label: "Mobile & desktop",
      skills: [
        { name: "React Native & Expo", icon: ReactIcon },
        { name: "SwiftUI", icon: SiSwift },
        { name: "Electron", icon: SiElectron },
      ],
    },
    {
      label: "AI & voice",
      skills: [
        { name: "MCP (Python)", icon: SiModelcontextprotocol },
        { name: "OpenAI & Gemini APIs", icon: SiOpenai },
        { name: "Deepgram & AssemblyAI", icon: SiDeepgram },
      ],
    },
    {
      label: "Testing & delivery",
      skills: [
        { name: "Playwright & pytest", icon: MdOutlineTheaterComedy },
        { name: "Test selection & benchmarks" },
        { name: "GitHub Actions", icon: SiGithubactions },
        { name: "Docker", icon: SiDocker },
      ],
    },
    {
      label: "Security & forensics",
      skills: [
        { name: "Web & API security" },
        { name: "Responsible disclosure" },
        { name: "Digital forensics" },
      ],
    },
  ],
};
