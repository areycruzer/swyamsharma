import type { ReactNode } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  contributions,
  hackathons,
  leadership,
  skills,
  work,
  type RecordLink,
  type Role,
} from "./record";
import styles from "./record.module.css";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  const heading = id + "-heading";
  return (
    <section id={id} aria-labelledby={heading} className={styles.section}>
      <h2 id={heading} className={styles.heading}>{title}</h2>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

function SourceLink({ href, label }: RecordLink) {
  return (
    <a href={href} className={styles.link}>
      {label}<ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.7} />
    </a>
  );
}

function RoleList({ items }: { items: Role[] }) {
  return (
    <ul className={styles.list}>
      {items.map(({ organization, title, period, summary }) => (
        <li key={organization} className={styles.row}>
          <div className={styles.rowHeader}>
            <h3 className={styles.title}>{organization}</h3>
            {period && <span className={styles.date}>{period}</span>}
          </div>
          <p className={styles.role}>{title}</p>
          {summary && <p className={styles.summary}>{summary}</p>}
        </li>
      ))}
    </ul>
  );
}

function HackathonEntries({ items }: { items: typeof hackathons }) {
  return (
    <ul className={styles.list}>
      {items.map(({ title, date, outcome, summary, links }) => (
        <li key={title} className={styles.row}>
          <div className={styles.rowHeader}>
            <h3 className={styles.title}>{title}</h3>
            <span className={styles.date}>{date}</span>
          </div>
          {outcome && <p className={styles.outcome}>{outcome}</p>}
          {summary && <p className={styles.summary}>{summary}</p>}
          {links && (
            <div className={styles.links}>
              {links.map((link) => <SourceLink key={link.href} {...link} />)}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function RecordSections() {
  return (
    <>
      <Section id="work" title="Experience">
        <RoleList items={work} />
      </Section>

      <Section id="hackathons" title="Hackathons">
        <p className={styles.intro}>
          I’ve won 16 hackathons. Here are selected wins, placements, and builds.
        </p>
        <HackathonEntries items={hackathons.slice(0, 3)} />
        <details className={styles.disclosure}>
          <summary>
            <span>Earlier hackathons and bounties</span>
            <ChevronDown aria-hidden="true" size={16} />
          </summary>
          <HackathonEntries items={hackathons.slice(3)} />
        </details>
      </Section>

      <Section id="recognition" title="Recognition">
        <div className={styles.group}>
          <h3 className={styles.title}>Security research</h3>
          <p className={styles.summary}>I’ve earned $3,000+ through bug bounty programs, including Axon Ivy, Hunter, and Reown.</p>
        </div>
        <div className={styles.group}>
          <h3 className={styles.title}>Open source</h3>
          <ul className={styles.prs}>
            {contributions.map(({ project, change, ref, href }) => (
              <li key={href}>
                <a className={styles.prLink} href={href}>
                  <span>{project}</span>
                  <span className={styles.ref}>{ref}</span>
                  <ArrowUpRight aria-hidden="true" size={14} />
                </a>
                <p className={styles.prSummary}>{change}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.group}>
          <h3 className={styles.title}>Research publication</h3>
          <p className={styles.summary}>
            I co-authored “Green Computing Strategies: Enhancing Energy Efficiency in Computing Systems,” a chapter in <cite>Green Computational Intelligence</cite> (Wiley, 2025).
          </p>
          <div className={styles.links}><SourceLink label="Read the chapter" href="https://doi.org/10.1002/9781394383658.ch5" /></div>
        </div>
        <div className={styles.group}>
          <h3 className={styles.title}>Certifications</h3>
          <ul className={styles.certifications}>
            <li>ISO/IEC 27001 Information Security Associate <span>· SkillFront</span></li>
            <li>Introduction to Cybersecurity <span>· Cisco</span></li>
          </ul>
        </div>
      </Section>

      <Section id="leadership" title="Leadership">
        <RoleList items={leadership} />
      </Section>

      <Section id="education" title="Education">
        <div className={styles.rowHeader}>
          <h3 className={styles.title}>B.Tech, Computer Science and Engineering</h3>
          <span className={styles.date}>Aug 2023–May 2027 (expected)</span>
        </div>
        <p className={styles.role}>VIPS Technical Campus, Guru Gobind Singh Indraprastha University</p>
        <p className={styles.summary}>
          CGPA 8.9/10. Coursework includes data structures and algorithms, object-oriented programming, database management systems, operating systems, and computer networks.
        </p>
        <div className={styles.links}><SourceLink label="University" href="https://www.ipu.ac.in" /></div>
      </Section>

      <Section id="skills" title="Technical skills">
        <dl className={styles.skills}>
          {skills.map(({ name, tools }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
