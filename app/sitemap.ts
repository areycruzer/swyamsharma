import { projectsConfig } from "@/config/projects";
import { siteConfig } from "@/config/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/privacy", "/contact", ...projectsConfig.filter((project) => project.enabled !== false).map((project) => `/project/${project.id}`)].map((path) => ({
    url: `${siteConfig.meta.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
