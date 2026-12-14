"use client";

import { ProjectVideo } from "@/components/project-video";
import { ArrowUpRight, Play, X } from "@/components/shared/site-icons";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useSpring,
} from "motion/react";
import { Popover as PopoverPrimitive } from "radix-ui";
import Image from "next/image";
import Link from "next/link";
import {
  memo,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type ReactNode,
} from "react";

export type ProjectStatus = "building" | "new" | "shipped";

export interface ProjectExplorerItem {
  id: string;
  title: string;
  /** Secondary text beside the name. Falls back to the part of `title` after " — ". */
  subtitle?: string;
  year: number;
  description?: string;
  category?: string;
  status?: ProjectStatus;
  href?: string;
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  imageAlt?: string;
  video?: string;
  showImage?: boolean;
  enabled?: boolean;
  order?: number;
}

const HOVER_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribeHoverCapability(callback: () => void) {
  const mql = window.matchMedia(HOVER_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

const getHoverSnapshot = () => window.matchMedia(HOVER_QUERY).matches;
const getServerSnapshot = () => false;

const PREVIEW_WIDTH = 300;
const PREVIEW_HEIGHT = 240;
function previewPosition(x: number, y: number) {
  const maxX = window.innerWidth - PREVIEW_WIDTH - 12;
  const left = x + PREVIEW_WIDTH + 36 <= window.innerWidth ? x + 24 : x - PREVIEW_WIDTH - 24;
  return {
    x: Math.max(12, Math.min(left, maxX)),
    y: Math.max(12, Math.min(y - PREVIEW_HEIGHT / 2, window.innerHeight - PREVIEW_HEIGHT - 12)),
  };
}

const PAPER_EDGE =
  "polygon(1% 2%, 12% 0.5%, 25% 1.5%, 38% 0%, 54% 1%, 69% 0.5%, 83% 1.5%, 98% 0%, 99% 14%, 98.5% 31%, 100% 48%, 99% 65%, 99.5% 82%, 98% 99%, 84% 98%, 70% 100%, 55% 98.5%, 40% 99.5%, 25% 98%, 11% 99.5%, 0% 98%, 1% 82%, 0% 65%, 1.5% 48%, 0.5% 31%, 1% 15%)";
const PAPER_TEXTURE = {
  backgroundImage:
    "radial-gradient(var(--foreground, #171717) 0.45px, transparent 0.65px)",
  backgroundSize: "3px 3px",
};

function PaperFolderIcon({
  open,
  className,
}: {
  open: boolean;
  className?: string;
}) {
  const patternId = useId();

  return (
    <svg
      viewBox="0 0 48 40"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "h-8 w-10 shrink-0 overflow-visible text-foreground",
        className,
      )}
      fill="none"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      <defs>
        <pattern
          id={patternId}
          width="3.5"
          height="3.5"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.2" cy="1.2" r="0.6" fill="currentColor" opacity="0.28" />
        </pattern>
      </defs>
      <path
        d="M5 7H19L23 11H43V34H5V7Z"
        fill="var(--background)"
        strokeWidth="2.2"
      />
      <path
        d="M5 14H43V34H5V14Z"
        fill={`url(#${patternId})`}
        stroke="none"
      />
      {open && (
        <path
          d="M8 14L12 10H39L37 14"
          fill="currentColor"
          fillOpacity="0.12"
          strokeWidth="1.4"
        />
      )}
      <path
        d={open ? "M3 16H45L41 34H7L3 16Z" : "M5 15H43V34H5V15Z"}
        fill="var(--background)"
        fillOpacity="0.88"
        strokeWidth="2.2"
      />
      <path
        d="M11 30L37 17"
        stroke="var(--ichigo-orange, #f6832e)"
        strokeWidth="2.6"
      />
      <rect
        x="11"
        y="20"
        width="10"
        height="2.2"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function StatusBadge({ status }: { status: ProjectStatus }) {
  if (status === "shipped") return null;

  if (status === "building") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-blue-500/10 px-1.5 py-0.5 font-sans text-[10px] leading-none text-blue-600 dark:text-blue-400">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex size-1.5 rounded-full bg-blue-500" />
        </span>
        building&hellip;
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center rounded-sm bg-amber-500/10 px-1.5 py-0.5 font-sans text-[10px] leading-none text-amber-600 dark:text-amber-400">
      new
    </span>
  );
}

interface PreviewHandlers {
  onPreviewStart: (project: ProjectExplorerItem, x: number, y: number) => void;
  onPreviewEnd: () => void;
  showHoverPreview: boolean;
  onProjectClick?: (project: ProjectExplorerItem, targetType: "case_study" | "external_url", url: string) => void;
  linkIcon?: ReactNode;
}

const WorkRow = memo(function WorkRow({
  project,
  onPreviewStart,
  onPreviewEnd,
  showHoverPreview,
  onProjectClick,
  linkIcon,
}: { project: ProjectExplorerItem } & PreviewHandlers) {
  const [titleName, titleSubtitle] = project.title.split(" — ");
  const name = project.subtitle ? project.title : titleName;
  const subtitle = project.subtitle ?? titleSubtitle;
  const href = project.href ?? project.liveUrl ?? (project.id ? `/project/${project.id}` : "#");
  const isExternal = /^https?:\/\//.test(href);

  const handleClick = () => {
    onProjectClick?.(project, isExternal ? "external_url" : "case_study", href);
  };

  return (
    <li className="group/row relative">
      <Link
        href={href}
        onClick={handleClick}
        prefetch={false}
        {...(href !== "#"
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        onMouseEnter={
          showHoverPreview ? (event) => onPreviewStart(project, event.clientX, event.clientY) : undefined
        }
        onMouseLeave={showHoverPreview ? onPreviewEnd : undefined}
        onFocus={
          showHoverPreview
            ? (event) => {
                if (!event.currentTarget.matches(":focus-visible")) return;
                const anchor = event.currentTarget.getBoundingClientRect();
                onPreviewStart(project, anchor.right, anchor.top + anchor.height / 2);
              }
            : undefined
        }
        onBlur={showHoverPreview ? onPreviewEnd : undefined}
        className="group relative micro-transition flex min-h-11 items-center gap-2 rounded-sm px-3 py-2 hover:bg-muted/40 focus-visible:bg-muted/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 top-1.5 size-2 rounded-tr-sm border-r-[1.5px] border-t-[1.5px] border-[var(--ichigo-orange)] opacity-0 transition-opacity duration-[180ms] ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
        />
        <span className={cn("min-w-0 flex-1 truncate text-sm font-medium transition-colors group-hover:text-primary group-focus-visible:text-primary", showHoverPreview && project.video && "mr-8")}>
          {subtitle ? (
            <>
                <span className="inline font-medium text-foreground group-hover:text-primary group-focus-visible:text-primary">
                {name}
              </span>
              <span className="ml-2 inline font-normal text-muted-foreground md:ml-4">
                {subtitle}
              </span>
            </>
          ) : (
            name
          )}
        </span>

        {project.status ? <StatusBadge status={project.status} /> : null}

        <span
          aria-hidden="true"
          className="inline-flex shrink-0 text-muted-foreground/30 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ichigo-orange)] group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:text-[var(--ichigo-orange)]"
        >
          {linkIcon ?? <ArrowUpRight className="size-3.5" />}
        </span>
      </Link>
      {showHoverPreview && project.video && (
        <Popover modal onOpenChange={(open) => { if (open) onPreviewEnd(); }}>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label={`Play ${name} preview`}
              className="absolute inset-y-0 right-8 my-auto inline-flex size-9 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring [@media(hover:hover)_and_(pointer:fine)]:opacity-0 group-hover/row:opacity-100 group-focus-within/row:opacity-100 data-[state=open]:opacity-100 motion-reduce:opacity-100"
            >
              <Play aria-hidden="true" className="size-3.5" />
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" collisionPadding={12} aria-label={`${name} preview`} className="w-[min(26rem,calc(100vw-1.5rem))]">
            <ProjectVideo src={project.video} poster={project.image} title={name} controls autoPlay className="aspect-video w-full rounded-sm bg-muted object-contain" />
            <div className="flex items-center justify-between gap-2 pl-1">
              <p className="font-serif text-lg italic leading-5">{name}</p>
              <PopoverPrimitive.Close aria-label="Close preview" className="inline-flex size-8 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                <X aria-hidden="true" className="size-4" />
              </PopoverPrimitive.Close>
            </div>
          </PopoverContent>
        </Popover>
      )}
    </li>
  );
});

export type ProjectExplorerProps = {
  /** The projects to display, grouped by year. */
  projects?: ProjectExplorerItem[];
  /** Section heading text. Default: "Featured Projects". */
  title?: string;
  /** Hide the section label when the explorer lives inside an already-labelled surface.
   *  Also drops the section's top rule. */
  showHeading?: boolean;
  /** Choose whether every year or only the most recent year starts expanded. */
  defaultOpen?: "all" | "latest";
  /** Enable hover previews and the explicit walkthrough control. Default: true. */
  showHoverPreview?: boolean;
  /** Optional callback fired when a project link is clicked. */
  onProjectClick?: (project: ProjectExplorerItem, targetType: "case_study" | "external_url", url: string) => void;
  /** Optional callback fired when a year folder is expanded or collapsed. */
  onYearToggle?: (year: number, action: "expand" | "collapse") => void;
  /** Replace the arrow shown at the end of each row. Default: lucide `ArrowUpRight`. */
  linkIcon?: ReactNode;
  /** Artwork for the year toggle, with the current expanded state. */
  yearIcon?: ComponentType<{ open: boolean; className?: string }>;
  /** Optional DOM id for the section container */
  id?: string;
  /** Additional classes for the container section */
  className?: string;
};

export function ProjectExplorer({
  projects = [],
  title = "Featured Projects",
  showHeading = true,
  defaultOpen = "all",
  showHoverPreview = true,
  id,
  onProjectClick,
  onYearToggle,
  linkIcon,
  yearIcon: YearIcon = PaperFolderIcon,
  className,
}: ProjectExplorerProps) {
  const [activeProject, setActiveProject] = useState<ProjectExplorerItem | null>(null);

  const projectsByYear = useMemo(() => {
    const enabledProjects = projects
      .filter((item) => item.enabled !== false)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    return enabledProjects
      .reduce<{ year: number; projects: ProjectExplorerItem[] }[]>((groups, project) => {
        const group = groups.find((g) => g.year === project.year);
        if (group) {
          group.projects.push(project);
        } else {
          groups.push({ year: project.year, projects: [project] });
        }
        return groups;
      }, [])
      .sort((a, b) => b.year - a.year);
  }, [projects]);

  const [openYears, setOpenYears] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    projectsByYear.forEach((group, index) => {
      initial[group.year] = defaultOpen === "all" || index === 0;
    });
    return initial;
  });

  const toggleYear = useCallback((year: number) => {
    setOpenYears((prev) => {
      const willBeOpen = !(prev[year] ?? true);
      onYearToggle?.(year, willBeOpen ? "expand" : "collapse");
      return {
        ...prev,
        [year]: willBeOpen,
      };
    });
  }, [onYearToggle]);

  const canAutoplay = useSyncExternalStore(
    subscribeHoverCapability,
    getHoverSnapshot,
    getServerSnapshot,
  );

  const springX = useSpring(0, { stiffness: 260, damping: 26, mass: 0.6 });
  const springY = useSpring(0, { stiffness: 260, damping: 26, mass: 0.6 });

  const previewOpen = activeProject !== null;
  useEffect(() => {
    if (!previewOpen) return;
    const hide = () => setActiveProject(null);
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") hide(); };
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", hide);
      window.removeEventListener("keydown", onKey);
    };
  }, [previewOpen]);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent) => {
      if (!showHoverPreview || !activeProject) return;
      const position = previewPosition(event.clientX, event.clientY);
      springX.set(position.x);
      springY.set(position.y);
    },
    [springX, springY, showHoverPreview, activeProject],
  );

  const handlePreviewStart = useCallback(
    (project: ProjectExplorerItem, x: number, y: number) => {
      if (!showHoverPreview || !canAutoplay) return;
      const position = previewPosition(x, y);
      springX.jump(position.x);
      springY.jump(position.y);
      setActiveProject(project);
    },
    [springX, springY, showHoverPreview, canAutoplay],
  );

  const handlePreviewEnd = useCallback(() => setActiveProject(null), []);

  const showPreview = showHoverPreview && canAutoplay && Boolean(activeProject);

  const hasImage = Boolean(
    activeProject?.image && activeProject?.showImage !== false,
  );

  return (
    <LazyMotion features={domAnimation}>
    <section
      id={id}
      className={cn(showHeading && "border-t border-dashed", "pt-6", className)}
    >
      {showHeading ? (
        <h2 className="no-js-visible section-heading mb-3">
          {title}
        </h2>
      ) : null}

      <div
        className="flex flex-col gap-5 px-4 sm:px-6"
        onMouseMove={handleMouseMove}
        onMouseLeave={handlePreviewEnd}
      >
        {projectsByYear.map((group) => {
          const isOpen = openYears[group.year] ?? true;

          return (
            <div key={group.year}>
              <button
                type="button"
                onClick={() => toggleYear(group.year)}
                aria-expanded={isOpen}
                className="group mb-1 flex min-h-10 cursor-pointer select-none items-center gap-1.5 rounded-sm px-1 py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/40"
              >
                <YearIcon
                  open={isOpen}
                  className="-rotate-6 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:-rotate-12 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:group-focus-visible:-rotate-12 motion-reduce:rotate-0 motion-reduce:transition-none"
                />
                <span className="relative isolate -rotate-2 px-2.5 py-1 font-serif text-xl italic leading-none text-foreground transition-transform duration-200 motion-safe:group-hover:rotate-0 motion-safe:group-focus-visible:rotate-0 motion-reduce:rotate-0 motion-reduce:transition-none">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-muted/70"
                    style={{ clipPath: PAPER_EDGE }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 opacity-[0.08]"
                    style={{ ...PAPER_TEXTURE, clipPath: PAPER_EDGE }}
                  />
                  {group.year}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="ml-2 overflow-hidden"
                  >
                    {group.projects.map((project) => (
                      <WorkRow
                        key={project.id}
                        project={project}
                        onPreviewStart={handlePreviewStart}
                        onPreviewEnd={handlePreviewEnd}
                        showHoverPreview={showHoverPreview}
                        onProjectClick={onProjectClick}
                        linkIcon={linkIcon}
                      />
                    ))}
                  </m.ul>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {showPreview && activeProject ? (
          <m.div
            key="work-preview"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
            exit={{ opacity: 0, scale: 0.95, rotate: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: springX, y: springY }}
            className="pointer-events-none fixed left-0 top-0 z-50 w-[300px] drop-shadow-[2px_4px_6px_var(--border)]"
          >
            <div
              className="relative isolate bg-card p-3 text-card-foreground"
              style={{ clipPath: PAPER_EDGE }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
                style={PAPER_TEXTURE}
              />
              <div className="relative overflow-hidden bg-muted/40">
                {activeProject.video ? (
                  <ProjectVideo
                    key={activeProject.id}
                    src={activeProject.video}
                    poster={activeProject.image}
                    title={activeProject.title}
                    autoPlay
                    className="aspect-video w-full object-contain"
                  />
                ) : hasImage ? (
                  <Image
                    src={activeProject.image!}
                    alt={activeProject.imageAlt ?? ""}
                    width={600}
                    height={338}
                    sizes="276px"
                    className="aspect-video w-full object-cover saturate-[0.7]"
                  />
                ) : (
                  <div className="flex aspect-video w-full items-center justify-center text-muted-foreground">
                    <ImageIcon aria-hidden="true" className="size-8 stroke-[1.25]" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply dark:mix-blend-screen"
                  style={PAPER_TEXTURE}
                />
              </div>
              <div className="flex items-start gap-3 pt-2">
                <div className="line-clamp-2 min-w-0 flex-1 font-serif text-lg italic leading-5">
                  {activeProject.title}
                </div>
                <span className="shrink-0 pt-1 font-mono text-[10px] text-muted-foreground">
                  {activeProject.year}
                </span>
              </div>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </section>
    </LazyMotion>
  );
}

export default ProjectExplorer;
