import { projectsConfig } from "@/config/projects";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { PaperFrame } from "@/components/shared/paper-frame";
import { ProjectContent } from "./project-content";

export const revalidate = 3600;

export async function generateStaticParams() {
  return projectsConfig.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projectsConfig.find((p) => p.id === resolvedParams.id);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const url = `${siteConfig.meta.url}/project/${project.id}`;
  const title = `${project.title}: ${project.tagline}`;

  return {
    title,
    description: project.description,
    keywords: [
      ...siteConfig.meta.keywords,
      ...project.tags,
      "portfolio project",
      "developer project",
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title,
      description: project.description,
      siteName: siteConfig.meta.shortTitle,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.description,
      creator: siteConfig.meta.twitterCreator,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const project = projectsConfig.find(
    (p) => p.id === resolvedParams.id && p.enabled !== false,
  );

  if (!project) {
    notFound();
  }

  const { id, title, tagline, year, description, image, imageAlt, imageTone, previewVideo, previewCaption, links } = project;
  const { media } = project;
  const separateDemo = media.video && media.video !== previewVideo;

  return (
    <ProjectContent project={{ id, title, tagline, year, description, image, imageAlt, imageTone, links }} previewVideo={previewVideo} previewCaption={previewCaption} previewId={separateDemo ? "walkthrough" : "demo"}>
      {project.story.map((section) => (
        <section key={section.heading}>
          <h2 className="text-[15px] font-medium leading-6">{section.heading}</h2>
          <p className="mt-1 text-[15px] leading-7 text-pretty text-muted-foreground">{section.text}</p>
          {section.chart && (
            <figure className="mt-4">
              <Image src={section.chart.src} alt={section.chart.alt} width={976} height={548} className="h-auto w-full" />
              <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">{section.chart.caption}</figcaption>
            </figure>
          )}
        </section>
      ))}
      {(separateDemo || (!media.video && media.src !== image)) ? (
        <figure id={separateDemo ? "demo" : "supporting-image"} className="scroll-mt-20">
          {media.video ? (
            <video controls playsInline preload="none" poster={media.src} aria-label={media.alt} className="w-full rounded-sm">
              <source src={media.video} type="video/mp4" />
              <a href={media.video} target="_blank" rel="noopener noreferrer">Open demo video</a>
            </video>
          ) : (
            <PaperFrame>
              <Image src={media.src} alt={media.alt} width={976} height={610} className="h-auto w-full" />
            </PaperFrame>
          )}
          <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">{media.caption}</figcaption>
        </figure>
      ) : null}
      <p className="text-xs leading-5 text-muted-foreground">{project.tags.join(" · ")}</p>
    </ProjectContent>
  );
}
