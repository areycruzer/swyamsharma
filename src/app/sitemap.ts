import type { MetadataRoute } from "next";
import { projects, projectPath } from "@/portfolio/projects/data";

const origin = "https://swyamsharma.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: origin },
    { url: origin + "/projects" },
    ...projects.map((project) => ({ url: origin + projectPath(project) })),
    { url: origin + "/privacy" },
  ];
}
