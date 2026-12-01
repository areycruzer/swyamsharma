import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ProjectExplorer } from "@/portfolio/projects/ProjectExplorer";
import styles from "@/portfolio/projects/projects.module.css";

export const metadata: Metadata = {
  title: "Project archive",
  description: "Browse Swyam Sharma’s engineering projects, research notes, and working demos.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Project archive · Swyam Sharma", url: "/projects", description: "Engineering projects, research notes, and working demos." },
};

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <Link href="/" className={styles.back}><ArrowLeft size={15} /> Portfolio</Link>
      <header className={styles.archiveHead}><h1>Project archive</h1></header>
      <ProjectExplorer />
    </main>
  );
}
