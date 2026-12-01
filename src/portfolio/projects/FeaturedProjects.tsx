import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projects, projectPath } from "./data";
import styles from "./projects.module.css";

export function FeaturedProjects() {
  return (
    <div className={styles.featured}>
      <div className={styles.sectionHead}>
        <h2>Selected projects</h2>
        <Link className={styles.archiveLink} href="/projects">All projects <ArrowRight size={16} /></Link>
      </div>
      <div className={styles.featureGrid}>
        {projects.slice(0, 3).map((project) => (
          <Link key={project.id} href={projectPath(project)} className={styles.featureCard}>
            <div className={styles.cover}>
              <Image src={project.cover} alt={project.coverAlt} fill sizes="(max-width: 700px) 92vw, 335px" />
            </div>
            <span className={styles.category}>{project.category}</span>
            <div className={styles.featureTitle}><h3>{project.title}</h3><ArrowUpRight aria-hidden="true" size={19} /></div>
            <p>{project.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
