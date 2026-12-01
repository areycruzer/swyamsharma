import { siteConfig } from "@/config/site";
import { projectsConfig } from "@/config/projects";

export function buildLlmsTxt(): string {
  const { title, description, url } = siteConfig.meta;
  const rows = projectsConfig.filter((project) => project.enabled !== false).map(
    (project) => `- [${project.title}](${url}/project/${project.id}): ${project.description}`,
  );
  return [`# ${title}`, description, "## Projects", ...rows, "## Contact", `[Résumé](${url}/resume) · [Contact](${url}/#contact)`].join("\n\n");
}

export function buildLlmsFullTxt(): string {
  const studies = projectsConfig.filter((project) => project.enabled !== false).map((project) =>
    [`## ${project.title}`, ...project.story.map((section) => `### ${section.heading}\n\n${section.text}`)].join("\n\n"),
  );
  return [buildLlmsTxt(), ...studies].join("\n\n");
}
