"use client";

import { ProjectVideo } from "@/components/project-video";
import { Button } from "@/components/ui/button";
import { PaperFrame } from "@/components/shared/paper-frame";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import type { ProjectStudy } from "@/config/projects";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { revealVariants } from "@/lib/motion";
import {
  ArrowDoodle,
  CodeDoodle,
  handwriting,
} from "@/components/shared/doodles";
import { m, useReducedMotion, type Variants } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const itemVariants = revealVariants({ y: 10 });

const pillClass = "group h-9 gap-1.5 rounded-full px-4 text-[13px]";
export function ProjectContent({
  project,
  previewVideo,
  previewCaption,
  previewId,
  children,
}: {
  project: Pick<ProjectStudy, "id" | "title" | "tagline" | "year" | "description" | "image" | "imageAlt" | "imageTone" | "links">;
  previewVideo?: string;
  previewCaption: string;
  previewId: string;
  children: ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.main
      id="main-content"
      variants={containerVariants}
      initial={shouldReduceMotion ? "visible" : "hidden"}
      animate="visible"
      data-project-page=""
      className="relative flex min-h-dvh flex-col overflow-x-clip bg-background"
    >
      <article>
        <div className="flex min-h-dvh flex-col justify-center px-5 pt-16 pb-24 md:pb-12">
          <div className="mx-auto flex w-full max-w-[30.5rem] flex-col">
            <m.div variants={itemVariants} className="mb-8">
              <Link
                href="/projects"
                target="_blank"
                rel="noopener noreferrer"
                prefetch={false}
                className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <PortfolioSticker
                  name="work-closed"
                  className="size-7 motion-safe:transition-transform motion-safe:group-focus-visible:-rotate-6 motion-safe:pointer-fine:group-hover:-rotate-6"
                />
                <span className={cn(handwriting.className, "text-xl leading-none")}>
                  Work
                </span>
              </Link>
            </m.div>

            <m.header variants={itemVariants}>
              <h1 className="text-[15px] font-medium leading-6 text-foreground">
                {project.title}
              </h1>
              <p className="text-[15px] leading-6 text-muted-foreground">
                {project.tagline}, {project.year}
              </p>
            </m.header>

            <m.div id={previewId} variants={itemVariants} className="scroll-mt-20 pt-5">
              <figure className="w-full min-w-[12rem] max-w-[min(100%,calc((100dvh-30rem)*1.6))]">
                <PaperFrame className="aspect-[16/10] w-full">
                  {previewVideo ? (
                    <ProjectVideo
                      src={previewVideo}
                      poster={project.image}
                      title={project.title}
                      controls
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(min-width: 640px) 488px, 100vw"
                      className={cn(
                        "object-cover object-top",
                        project.imageTone === "light" &&
                          "dark:[filter:invert(0.9)_hue-rotate(180deg)]",
                      )}
                      priority
                    />
                  )}
                </PaperFrame>
                <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">{previewCaption}</figcaption>
              </figure>
            </m.div>

            <m.div variants={itemVariants} className="pt-5">
              <p className="text-[15px] leading-7 text-foreground text-pretty">
                {project.description}
              </p>
            </m.div>

            <m.div variants={itemVariants} className="flex flex-wrap items-center gap-2 pt-5">
              {project.links.map((link, index) => {
                const isSource = link.kind === "source";
                return (
                  <Button
                    key={link.href}
                    asChild
                    variant={index === 0 ? "default" : "secondary"}
                    className={cn(pillClass, index === 0 && "bg-foreground text-background hover:bg-foreground/85 [a]:hover:bg-foreground/85")}
                  >
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        if (isSource) {
                          trackEvent("project_source_code_clicked", { project_id: project.id, github_url: link.href });
                        } else {
                          trackEvent("project_live_preview_clicked", { project_id: project.id, live_url: link.href });
                        }
                      }}
                    >
                      {isSource && <CodeDoodle className="size-4" />}
                      {link.label}
                      {!isSource && <ArrowDoodle className="size-4" />}
                    </a>
                  </Button>
                );
              })}
            </m.div>
          </div>
        </div>
        <m.div variants={itemVariants} className="mx-auto w-full max-w-[33rem] space-y-6 px-5 pb-24 md:pb-12">
          {children}
        </m.div>
      </article>
    </m.main>
  );
}
