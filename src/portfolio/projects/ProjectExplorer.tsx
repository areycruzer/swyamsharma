"use client";

import { ArrowRight, ArrowUpRight, FolderClosed, FolderOpen, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects, projectPath, type PortfolioProject } from "./data";
import styles from "./projects.module.css";

// The collapsible, descending year groups are adapted from Aditya Ojha's MIT-licensed ProjectExplorer.
function byYear(matches: PortfolioProject[]) {
  return matches.reduce<{ year: number; projects: PortfolioProject[] }[]>((groups, project) => {
    const group = groups.find((item) => item.year === project.year);
    if (group) group.projects.push(project);
    else groups.push({ year: project.year, projects: [project] });
    return groups;
  }, []).sort((a, b) => b.year - a.year);
}

export function ProjectExplorer() {
  const [query, setQuery] = useState("");
  const [closedYears, setClosedYears] = useState<Record<number, boolean>>({});
  const term = query.trim().toLowerCase();
  const matches = projects.filter((project) =>
    [project.title, project.summary, project.category, project.year, ...project.technologies]
      .join(" ").toLowerCase().includes(term)
  );

  return (
    <>
      <div className={styles.searchBar}>
        <label className={styles.search}>
          <Search size={19} aria-hidden="true" />
          <input aria-label="Search projects" placeholder="Search by name, technology, or field" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        {query && <button className={styles.clear} type="button" onClick={()=>setQuery("")} aria-label="Clear search"><X size={17} /></button>}
      </div>
      <p className={styles.results} aria-live="polite">{matches.length} {matches.length === 1 ? "project" : "projects"}{term ? " found" : ""}</p>
      {matches.length === 0 && <p className={styles.empty}>Try a project name such as Lore, or a technology such as Python.</p>}
      {byYear(matches).map((group) => {
        const open = !closedYears[group.year] || Boolean(term);
        const Folder = open ? FolderOpen : FolderClosed;
        return (
          <section key={group.year} className={styles.yearGroup} aria-labelledby={`heading-${group.year}`}>
            <h2 id={`heading-${group.year}`}>
              <button type="button" className={styles.yearToggle} aria-expanded={open} aria-controls={`projects-${group.year}`} disabled={Boolean(term)}
                onClick={() => setClosedYears((old) => ({ ...old, [group.year]: !old[group.year] }))}>
                <Folder size={19} strokeWidth={1.6} /> {group.year}
                <span className={styles.groupCount}>{group.projects.length}</span>
              </button>
            </h2>
            <ul id={`projects-${group.year}`} className={styles.rows} hidden={!open}>
              {group.projects.map((project) => (
                <li key={project.id}>
                  <Link href={projectPath(project)} className={styles.row}>
                    <div className={styles.rowImage}><Image src={project.cover} alt="" fill sizes="90px" /></div>
                    <div className={styles.rowInfo}><h3>{project.title}</h3><p>{project.summary}</p></div>
                    <span className={styles.rowCategory}>{project.category}</span>
                    <ArrowUpRight className={styles.rowArrow} size={19} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <Link href="/" className={styles.bottomLink}>Back to the portfolio <ArrowRight size={16} /></Link>
    </>
  );
}
