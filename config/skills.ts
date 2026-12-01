import type { SkillCategoryConfig, SkillItem } from "@/config/types";

export const skillsSectionConfig = {
  title: "Stack",
  categories: [
    { id: "language", label: "Language" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "workflow-ai", label: "Workflow & AI" },
  ] as SkillCategoryConfig[],
};

export const skillsConfig: SkillItem[] = [
  { id: "python", name: "Python", icon: "python", category: "language", order: 1 },
  { id: "typescript", name: "TypeScript", icon: "typescript", category: "language", order: 2 },
  { id: "nextjs", name: "Next.js", icon: "nextjs", category: "frontend", order: 5 },
  { id: "react", name: "React", icon: "react", category: "frontend", order: 6 },
  { id: "tailwind", name: "Tailwind CSS", icon: "tailwind", category: "frontend", order: 7 },
  { id: "shadcn", name: "shadcn/ui", icon: "shadcn", category: "frontend", order: 8 },
  { id: "react-native", name: "React Native", icon: "react", category: "frontend", order: 8 },
  { id: "nodejs", name: "Node.js", icon: "nodejs", category: "backend", order: 9 },
  { id: "postgres", name: "Postgres", icon: "postgres", category: "backend", order: 10 },
  { id: "express", name: "Express", icon: "express", category: "backend", order: 11 },
  { id: "docker", name: "Docker", icon: "docker", category: "workflow-ai", order: 12 },
  { id: "playwright", name: "Playwright", icon: "playwright", category: "workflow-ai", order: 14 },
  { id: "claude", name: "Claude", icon: "claude", category: "workflow-ai", order: 15 },
];
