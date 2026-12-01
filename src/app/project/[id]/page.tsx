import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, projectPath } from "@/portfolio/projects/data";
import styles from "@/portfolio/projects/projects.module.css";

type ProjectParams = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: ProjectParams): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((entry) => entry.id === id);
  if (!project) return {};
  const title = `${project.title} · Swyam Sharma`;
  return {
    title: project.title, description: project.summary,
    alternates: { canonical: projectPath(project) },
    openGraph: { type: "article", url: projectPath(project), title, description: project.summary, images: [{ url: project.cover, alt: project.coverAlt }] },
    twitter: { card: "summary_large_image", title, description: project.summary, images: [project.cover] },
  };
}

export default async function ProjectPage({ params }: ProjectParams) {
  const { id } = await params;
  const index = projects.findIndex((entry) => entry.id === id);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className={styles.page}>
      <Link href="/projects" className={styles.back}><ArrowLeft size={15} /> Project archive</Link>
      <header className={styles.caseHead}>
        <div className={styles.caseMeta}><span>{project.year}</span><span>{project.category}</span></div>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        <div className={styles.resourceLinks}>{project.links.map((link) =>
          <a key={link.href} href={link.href} className={styles.resource}>{link.label} <ArrowUpRight size={15} aria-hidden="true" /></a>
        )}</div>
      </header>
      <figure className={styles.figure}>
        {project.media.video
          ? <video preload="none" playsInline controls aria-label={project.media.alt} poster={project.media.src} src={project.media.video} />
          : <Image src={project.media.src} alt={project.media.alt} width={1200} height={720} sizes="(max-width: 800px) 94vw, 1000px" priority />}
        <figcaption>{project.media.caption}</figcaption>
      </figure>
      <div className={styles.storyGrid}>
        <aside className={styles.stack}>
          <h2>Built with</h2>
          <ul>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </aside>
        <div className={styles.story}>{project.story.map((part) =>
          <section key={part.heading}>
            <h2>{part.heading}</h2><p>{part.text}</p>
            {part.chart &&
              <figure className={styles.chart}>
                <Image src={part.chart.src} width={1200} height={675} sizes="(max-width: 700px) 92vw, 690px" alt={part.chart.alt} />
                <figcaption>{part.chart.caption}</figcaption>
              </figure>
            }
          </section>
        )}</div>
      </div>
      <footer className={styles.caseFooter}>
        <Link href="/projects" className={styles.back}><ArrowLeft size={15} /> All projects</Link>
        <Link href={projectPath(next)} className={styles.nextProject}><span>Next project</span>{next.title} <ArrowRight size={20} /></Link>
      </footer>
    </main>
  );
}
