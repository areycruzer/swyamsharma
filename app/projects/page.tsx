import type { Metadata } from "next";
import { projectsConfig } from "@/config/projects";
import { ProjectsArchive } from "./projects-archive";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies, code and demos from Swyam Sharma’s software projects.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = projectsConfig.map((project) => ({
    id: project.id,
    title: project.title,
    subtitle: project.tagline,
    description: project.description,
    category: project.category,
    tags: project.tags,
    year: project.year,
    href: `/project/${project.id}`,
    image: project.image,
    imageAlt: project.imageAlt,
    video: project.previewVideo,
    order: project.order,
  }));

  return (
    <main id="main-content" className="relative flex min-h-dvh flex-col overflow-x-clip border-x bg-background pt-14 pb-24">
      <h1 className="section-heading mb-3">Projects</h1>
      <ProjectsArchive projects={projects} />
    </main>
  );
}
