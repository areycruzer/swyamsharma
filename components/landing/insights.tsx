import { InsightsChart } from "@/components/landing/insights-chart";
import { InsightsSummary } from "@/components/landing/insights-summary";
import { benchmark, insightsConfig } from "@/config/insights";

export function Insights() {
  return (
    <section aria-labelledby="insights-heading" className="border-t border-dashed pt-6">
      <h2 id="insights-heading" className="section-heading">{insightsConfig.title}</h2>
      <InsightsSummary />
      <InsightsChart points={benchmark} />
    </section>
  );
}
