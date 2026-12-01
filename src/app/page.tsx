import type { Metadata } from "next";
import { FeaturedProjects } from "@/portfolio/projects/FeaturedProjects";
import RecordSections from "@/portfolio/record/RecordSections";
import { HomeHero } from "@/portfolio/shell/HomeHero";
import { SectionRail } from "@/portfolio/shell/SectionRail";
import ContactSection from "@/components/section/contact-section";
import { DATA } from "@/data/resume";
import { LINKS } from "@/data/links";

const sections = [
  { id: "hero", label: "Introduction" },
  { id: "projects", label: "Projects" },
  { id: "work", label: "Experience" },
  { id: "hackathons", label: "Hackathons" },
  { id: "recognition", label: "Public work" },
  { id: "leadership", label: "Leadership" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const identity = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: DATA.name, alternateName: "Cruzer", url: DATA.url,
    image: DATA.url + "/swyam-portrait.webp",
    jobTitle: "Software engineer",
    address: { "@type": "PostalAddress", addressLocality: "Delhi NCR", addressCountry: "IN" },
    sameAs: [LINKS.github.href, LINKS.linkedin.href],
  };
  return (
    <main id="main-content" className="home-page">
      <HomeHero />
      <section id="projects" aria-label="Selected projects" className="featured-section"><FeaturedProjects /></section>
      <RecordSections />
      <section id="contact"><ContactSection /></section>
      <SectionRail items={sections} className="home-section-rail" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(identity).replace(/</g, "\\u003c")}} />
    </main>
  );
}
