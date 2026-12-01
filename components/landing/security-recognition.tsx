import { ArrowUpRight } from "@/components/shared/site-icons";
import { securityCredits } from "@/config/portfolio-record";

export function SecurityRecognition() {
  return (
    <section aria-labelledby="security-title" className="border-t border-dashed pt-8">
      <h2 id="security-title" className="section-heading mb-3">Security recognition</h2>
      <p className="px-6 pb-4 text-sm leading-relaxed text-muted-foreground">
        I’ve earned <strong className="font-medium text-foreground">$3,000+ in bug bounties</strong> across
        programs including Axon Ivy, Hunter, and Reown.
      </p>
      <ul className="divide-y border-y">
        {securityCredits.map((credit) => (
          <li key={credit.organization}>
            <a
              href={credit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 px-6 py-3 transition-colors hover:bg-muted/20 focus-visible:bg-muted/20"
            >
              <span className="min-w-0 flex-1 text-sm font-medium">{credit.organization}</span>
              <span className="text-right font-mono text-xs text-muted-foreground">{credit.credit}</span>
              <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground group-hover:text-foreground" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
