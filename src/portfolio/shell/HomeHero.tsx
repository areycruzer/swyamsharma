import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { HeroFluidDither } from "./HeroFluidDither";
import { PaperFrame } from "./PaperFrame";

const highlights = [
  { value: "16", label: "Hackathon wins", href: "#hackathons" },
  { value: "Top 5", label: "Singtel track, Singapore", href: "/project/lore" },
  { value: "$3,000+", label: "Earned in bug bounties", href: "#recognition" },
];

export function HomeHero() {
  return (
    <section id="hero" aria-labelledby="profile-name">
      <div className="hero-spread">
        <div className="hero-intro">
          <p className="discipline">Software engineer</p>
          <h1 id="profile-name">Swyam <em>Sharma<span>.</span></em></h1>
          <div id="about" className="hero-bio">
            <p>I build voice agents, developer tools, and software for real-world operations. I’m a final-year computer science student at VIPS-TC.</p>
          </div>
          <div className="intro-links">
            <a href="#projects" className="work-link">Explore my work <ArrowDown size={16} /></a>
            <a href="/go/github?src=hero" target="_blank" rel="noopener noreferrer" className="quiet-link">GitHub <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <figure className="hero-plate">
          <div className="plate-field">
            <HeroFluidDither className="dither-canvas" />
            <PaperFrame className="portrait-print">
              <Image src="/swyam-portrait.webp" width={400} height={400} alt="Swyam Sharma" priority sizes="(max-width: 680px) 160px, 215px" />
            </PaperFrame>
          </div>
          <figcaption><span><MapPin size={13} aria-hidden="true" /> Delhi NCR, India</span><a href="/go/linkedin?src=portrait" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a></figcaption>
        </figure>
      </div>
      <div className="highlights" aria-label="Selected achievements">
        {highlights.map((item) => (
          <a href={item.href} key={item.label}>
            <strong>{item.value}</strong><span>{item.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
