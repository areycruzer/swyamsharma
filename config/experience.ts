import { work } from "@/config/portfolio-record";
import type { ExperienceItem } from "@/config/types";

export const experienceSectionConfig = { title: "Experience" };
export const experienceConfig: ExperienceItem[] = work.map((item, index) => ({
  id: item.organization,
  role: item.title,
  company: item.organization,
  period: item.period ?? "",
  summary: item.summary ?? "",
  order: index,
}));
