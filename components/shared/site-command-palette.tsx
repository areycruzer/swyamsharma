"use client";

import {
  Contrast,
  FolderOpen,
  HeartHandshake,
  Home,
  Layers,
  Link,
  MessageSquareQuote,
  Message,
  Monitor,
  ShieldCheck,
  Moon,
  Sun,
} from "@/components/shared/site-icons";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useMemo, useState } from "react";

import {
  CommandPalette,
  type CommandPaletteGroup,
  type CommandPaletteItem,
  type CommandPalettePage,
} from "@/components/ui/command-palette";
import projectFavicons from "@/config/project-favicons.generated.json";
import { projectsConfig } from "@/config/projects";
import { bannerClientConfig, siteUrl } from "@/config/site-client";
import type { Project } from "@/config/types";
import { playCopySound } from "@/lib/copy-sound";
import { cn } from "@/lib/utils";

const faviconByProject = new Map(Object.entries(projectFavicons));

function ProjectIcon({
  src,
  tone,
}: {
  src?: string;
  tone?: Project["faviconTone"];
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <FolderOpen aria-hidden className="size-4" />;
  }

  return (
    <Image
      src={src}
      alt=""
      width={16}
      height={16}
      className={cn(
        "size-4 rounded-sm object-contain",
        tone === "dark" && "dark:invert",
        tone === "light" && "invert dark:invert-0",
      )}
      unoptimized
      onError={() => setFailed(true)}
    />
  );
}

/**
 * The site-wide command palette, mounted once in the header. Every route is a
 * couple of keystrokes away, including project case studies and theme controls.
 */
export function SiteCommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { setTheme } = useTheme();

  const groups = useMemo<CommandPaletteGroup[]>(() => {
    const go = (href: string) => () => router.push(href);

    const projectItems: CommandPaletteItem[] = projectsConfig
      .filter((project) => project.enabled !== false)
      .map((project) => ({
        id: `project-${project.id}`,
        label: project.title,
        icon: (
          <ProjectIcon
            src={faviconByProject.get(project.id)}
            tone={project.faviconTone}
          />
        ),
        keywords: ["project", "case study", project.category, project.id],
        onSelect: go(`/project/${project.id}`),
      }));

    return [
      {
        label: "Navigate",
        items: [
          {
            id: "go-home",
            label: "Home",
            icon: <Home className="size-4" />,
            keywords: ["landing", "start", "top"],
            onSelect: go("/"),
          },
          {
            id: "go-projects",
            label: "All projects",
            icon: <Layers className="size-4" />,
            keywords: ["projects", "work", "code"],
            onSelect: go("/projects"),
          },
          {
            id: "go-resume",
            label: "Résumé",
            icon: <MessageSquareQuote className="size-4" />,
            keywords: ["resume", "experience", "cv", "download"],
            // This URL redirects to a PDF and requires a browser document request.
            // eslint-disable-next-line @next/next/no-location-assign-relative-destination
            onSelect: () => window.location.assign("/resume"),
          },
          {
            id: "go-security",
            label: "Security recognition",
            icon: <ShieldCheck className="size-4" />,
            keywords: ["bug bounties", "hall of fame", "disclosures", "awards"],
            onSelect: go("/#security"),
          },
          {
            id: "go-privacy",
            label: "Privacy",
            icon: <ShieldCheck className="size-4" />,
            keywords: ["privacy", "data", "analytics", "cookies"],
            onSelect: go("/privacy"),
          },
          {
            id: "go-contact",
            label: "Contact",
            icon: <HeartHandshake className="size-4" />,
            keywords: ["email", "contact", "socials", "message"],
            onSelect: go("/#contact"),
          },
        ],
      },
      { label: "Projects", items: projectItems },
      {
        label: "Actions",
        items: [
          {
            id: "send-message",
            label: "Send a message",
            icon: <Message className="size-4" />,
            keywords: ["contact", "form", "email", "write"],
            onSelect: go("/contact"),
          },
          {
            id: "open-github",
            label: "Open GitHub",
            icon: <FaGithub className="size-4" />,
            badge: "external",
            keywords: ["repo", "source", "repository", "code", "stars"],
            onSelect: () =>
              window.open(bannerClientConfig.openSourceUrl, "_blank"),
          },
          {
            id: "copy-url",
            label: "Copy site URL",
            icon: <Link className="size-4" />,
            keywords: ["link", "share", "address", "copy"],
            onSelect: () => {
              navigator.clipboard
                ?.writeText(siteUrl)
                .then(() => playCopySound())
                .catch(() => {});
            },
          },
          {
            id: "change-theme",
            label: "Change theme…",
            icon: <Contrast className="size-4" />,
            keywords: ["dark", "light", "system", "appearance", "mode"],
            page: "theme",
          },
        ],
      },
    ];
  }, [router]);

  const pages = useMemo<CommandPalettePage[]>(
    () => [
      {
        id: "theme",
        label: "Theme",
        placeholder: "Search themes…",
        items: [
          {
            id: "theme-light",
            label: "Light",
            icon: <Sun className="size-4" />,
            onSelect: () => setTheme("light"),
          },
          {
            id: "theme-dark",
            label: "Dark",
            icon: <Moon className="size-4" />,
            onSelect: () => setTheme("dark"),
          },
          {
            id: "theme-system",
            label: "System",
            icon: <Monitor className="size-4" />,
            onSelect: () => setTheme("system"),
          },
        ],
      },
    ],
    [setTheme],
  );

  return (
    <CommandPalette
      groups={groups}
      pages={pages}
      open={open}
      onOpenChange={onOpenChange}
      recents
      hotkey={false}
    />
  );
}
