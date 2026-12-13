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
      label: "Code",
      skills: [
        { name: "Python", icon: SiPython },
        { name: "TypeScript", icon: TSIcon },
        { name: "SQL" },
      ],
    },
    {
      label: "Build",
      skills: [
        { name: "Next.js", icon: NextjsIcon },
        { name: "React Native", icon: ReactIcon },
        { name: "Tailwind", icon: TailwindIcon },
        { name: "Node.js", icon: SiNodedotjs },
        { name: "FastAPI", icon: SiFastapi },
        { name: "Postgres", icon: SiPostgresql },
        { name: "MongoDB", icon: SiMongodb },
        { name: "SwiftUI", icon: SiSwift },
        { name: "Electron", icon: SiElectron },
      ],
    },
    {
      label: "AI & ship",
      skills: [
        { name: "MCP", icon: SiModelcontextprotocol },
        { name: "LLM APIs", icon: SiOpenai },
        { name: "Voice AI", icon: SiDeepgram },
        { name: "Playwright", icon: MdOutlineTheaterComedy },
        { name: "CI/CD", icon: SiGithubactions },
        { name: "Docker", icon: SiDocker },
      ],
    },
    {
      label: "Security",
      skills: [{ name: "Web & API security" }, { name: "Forensics" }],
    },
  ],
};
