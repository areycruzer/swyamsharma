import { benchmark } from "@/config/insights";

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="group relative min-w-0 px-4.5 py-3.5 transition-colors hover:bg-muted/10">
      <div
        aria-hidden="true"
        className="blueprint-bg pointer-events-none absolute inset-0 opacity-50 transition-opacity group-hover:opacity-100"
      />
      <div className="relative z-10">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="mt-1.5 text-[22px]/7 font-medium tracking-tight tabular-nums">{value}</p>
      </div>
    </div>
  );
}

export function InsightsSummary() {
  const hits = benchmark.reduce((sum, repo) => sum + repo.hits, 0);
  const fixes = benchmark.reduce((sum, repo) => sum + repo.fixes, 0);
  const rows = [
    [["Repositories", String(benchmark.length)], ["Evaluated fixes", String(fixes)]],
    [["Found a catching test", String(hits)], ["Hit rate", `${(100 * hits / fixes).toFixed(1)}%`]],
  ];
  return (
    <div
      role="group"
      aria-label="Benchmark summary"
      className="relative mt-2.5 flex flex-col gap-[15px] sm:grid sm:grid-cols-4 sm:border-y sm:border-border"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[15px] -translate-x-1/2 border-x border-border"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[calc(25%-11.25px)] hidden w-[15px] border-x border-border sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[calc(75%-3.75px)] hidden w-[15px] border-x border-border sm:block"
      />
      {rows.map((row) => (
        <div
          key={row[0][0]}
          className="grid grid-cols-2 gap-[15px] border-y border-border sm:contents"
        >
          {row.map((metric) => (
            <MetricCard key={metric[0]} label={metric[0]} value={metric[1]} />
          ))}
        </div>
      ))}
    </div>
  );
}
