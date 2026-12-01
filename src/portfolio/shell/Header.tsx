import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";

export function Header() {
  return (
    <header className="masthead">
      <div className="site-width masthead-inner">
        <Link href="/" aria-label="Swyam Sharma home" className="wordmark">
          <span className="monogram-mark" aria-hidden="true">S<span>S</span></span>
          <span>Swyam Sharma</span>
        </Link>
        <nav className="primary-nav" aria-label="Main navigation">
          <Link href="/projects">Projects</Link>
          <Link href="/#work">Experience</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <div className="header-actions">
          <ModeToggle className="theme-button" />
          <a className="header-resume" href="/resume?src=header">Résumé <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </header>
  );
}
