"use client";

import { useState } from "react";
import type { ProjectExplorerItem } from "@/components/project-explorer";
import { HomeProjectExplorer } from "@/components/landing/home-project-explorer";
import { Search } from "@/components/shared/site-icons";

export function ProjectsArchive({ projects }: { projects: (ProjectExplorerItem & { tags: string[] })[] }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = projects.filter(({ title, subtitle, description, year, category, tags }) =>
    [title, subtitle, year, description, category, ...tags].join(" ").toLowerCase().includes(term)
  );

  return (
    <>
      <label className="mx-6 mt-1 flex items-center gap-2 border-b py-2 text-muted-foreground focus-within:border-foreground">
        <Search aria-hidden="true" className="size-4 shrink-0" />
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
          aria-label="Search projects" placeholder="Search by project or technology"
          className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground" />
      </label>
      <p aria-live="polite" className={term ? "px-6 pt-3 text-xs text-muted-foreground" : "sr-only"}>
        {matches.length === 0 ? "No projects found. Try a project name or a technology like Python." : `${matches.length} ${matches.length === 1 ? "project" : "projects"}`}
      </p>
      {matches.length > 0 && <HomeProjectExplorer key={term ? "search" : "all"} projects={matches} showHeading={false} />}
    </>
  );
}
