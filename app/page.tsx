import { AiCrew } from "@/components/landing/ai-crew";
import { Bookshelf } from "@/components/landing/bookshelf";
import { Certifications } from "@/components/landing/certifications";
import { ComponentHighlights } from "@/components/landing/component-highlights";
import { Footer } from "@/components/landing/footer";
import { GitHubSection } from "@/components/landing/github-section";
import { Hero } from "@/components/landing/hero";
import { Insights } from "@/components/landing/insights";
import { HeaderAnimation } from "@/components/landing/header-animation";
import { HomeProjectExplorer } from "@/components/landing/home-project-explorer";
import { HomeSectionRail } from "@/components/landing/home-section-rail";
import { GitSkeleton } from "@/components/skeletons/github-skeleton";
import { SecurityRecognition } from "@/components/landing/security-recognition";
import { Skills } from "@/components/landing/skills";
import Social from "@/components/landing/social";
import { ExperienceTimeline } from "@/components/landing/experience-timeline";
import { Testimonials } from "@/components/landing/testimonials";
import { PixelDissolve } from "@/components/ui/pixel-dissolve";
import { SideNote } from "@/components/shared/side-note";
import { featuredProjects, projectsSectionConfig } from "@/config/projects";
import { getEnabledBooks } from "@/config/books";
import { sectionNotes } from "@/config/section-notes";
import { siteConfig } from "@/config/site";
import type { SectionId } from "@/config/types";
import type { ReactElement } from "react";
import { Suspense } from "react";

// Disabled sections (experience, services, workflow, contact) are intentionally
// omitted here so Turbopack does not include their client chunks in `/` while
// their sectionFlags remain false. Re-add a factory here when enabling one.
const staticSections: Partial<
  Record<Exclude<SectionId, "github">, () => ReactElement>
> = {
  socials: () => <Social />,
  skills: () => <Skills />,
  security: () => <SecurityRecognition />,
  about: () => <AiCrew />,
  testimonials: () => <Testimonials />,
  projects: () => (
    <HomeProjectExplorer
      projects={featuredProjects}
      title={projectsSectionConfig.title}
    />
  ),
  components: () => <ComponentHighlights />,
  bookshelf: () => <Bookshelf books={getEnabledBooks()} />,
  certifications: () => <Certifications />,
  insights: () => <Insights />,
  sponsors: () => <ExperienceTimeline />,
};

const railLabels: Partial<Record<SectionId, string>> = {
  projects: "Projects", components: "Contributions", skills: "Stack", sponsors: "Experience", security: "Security",
  testimonials: "Hackathons", bookshelf: "Project shelf", certifications: "Credentials", about: "Bot crew",
};
const legacyAnchors: Partial<Record<SectionId, string[]>> = {
  sponsors: ["work"], testimonials: ["hackathons"], components: ["bookmarks", "recognition"], socials: ["contact"],
};

export default function Home() {
  const showGithub = siteConfig.sectionFlags.github;
  const visibleSections = siteConfig.sectionOrder.filter(
    (id) => siteConfig.sectionFlags[id] && (id !== "github" || showGithub),
  );

  return (
    <>
      <main
        id="main-content"
        className="relative flex min-h-dvh flex-col gap-y-4 overflow-x-clip border-x bg-background pt-0 xl:overflow-x-visible"
      >
        <div id="hero" className="bg-background scroll-mt-20">
          <HeaderAnimation />
          <Hero />
        </div>
        {siteConfig.sectionOrder.map((sectionId) => {
          if (
            !siteConfig.sectionFlags[sectionId] ||
            (sectionId === "github" && !showGithub)
          ) {
            return null;
          }

          const renderSection =
            sectionId === "github" ? null : staticSections[sectionId];
          if (sectionId !== "github" && !renderSection) {
            return null;
          }

          const content =
            sectionId === "github" ? (
              <Suspense key="github" fallback={<GitSkeleton />}>
                <GitHubSection />
              </Suspense>
            ) : (
              renderSection!()
            );
          const note = sectionNotes[sectionId];

          return (
            <div
              key={sectionId}
              id={sectionId}
              className="relative bg-background scroll-mt-20"
            >
              {legacyAnchors[sectionId]?.map((anchor) => (
                <span key={anchor} aria-hidden="true" id={anchor} className="absolute top-0 scroll-mt-20" />
              ))}
              {note && <SideNote side={note.side}>{note.text}</SideNote>}
              {content}
            </div>
          );
        })}
      </main>
      <Footer />
      <HomeSectionRail
        items={[
          { id: "hero", label: "Top" },
          ...visibleSections.map((id) => ({
            id,
            label: railLabels[id] ?? (id === "github" ? "GitHub" : `${id.charAt(0).toUpperCase()}${id.slice(1)}`),
          })),
        ]}
      />
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 mx-auto w-full max-w-[var(--frame-max-w)]">
        <div aria-hidden="true" className="bottom-blur" />
        <PixelDissolve />
      </div>
    </>
  );
}
