import { skillsSectionConfig } from "@/config/skills";

export function Skills() {
  return (
    <section aria-labelledby="stack-heading" className="border-t border-dashed pt-6">
      <h2 id="stack-heading" className="no-js-visible section-heading">
        {skillsSectionConfig.title}
      </h2>
      {skillsSectionConfig.categories.map(({ label, skills }) => (
        <div
          key={label}
          className="flex flex-col gap-2.5 border-b px-4 py-3.5 last:border-b-0 sm:flex-row sm:items-start sm:gap-6 sm:px-6"
        >
          <h3 className="shrink-0 font-mono text-xs font-medium text-muted-foreground sm:w-36 sm:pt-1.5">
            {label}
          </h3>
          <ul className="flex min-w-0 flex-1 flex-wrap gap-2" role="list" aria-label={label}>
            {skills.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="no-js-visible inline-flex max-w-full items-center gap-1.5 rounded-lg border border-dashed px-2.5 py-1 text-sm font-medium text-muted-foreground"
              >
                {Icon && <span aria-hidden="true" className="shrink-0"><Icon size="16" /></span>}
                <span className="min-w-0">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
