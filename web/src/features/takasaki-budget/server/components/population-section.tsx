import { LineChart } from "@/components/charts/line-chart";
import { BudgetCard } from "@/features/municipal-budget/server/components/budget-card";
import {
  TAKASAKI_POPULATION_SOURCE_NOTE,
  TAKASAKI_POPULATION_TREND,
} from "../../shared/data/population";

const formatPeople = (value: number) => `${value.toLocaleString("ja-JP")}人`;

export function PopulationSection() {
  const first = TAKASAKI_POPULATION_TREND[0];
  const latest = TAKASAKI_POPULATION_TREND.at(-1);
  const change = first && latest ? latest.value - first.value : 0;

  return (
    <BudgetCard
      id="population"
      title="高崎市の人口"
      description={
        first && latest
          ? `${first.label}から${latest.label}までの${TAKASAKI_POPULATION_TREND.length - 1}年で${Math.abs(change).toLocaleString("ja-JP")}人${change < 0 ? "減っています" : "増えています"}。`
          : undefined
      }
    >
      <LineChart
        categories={TAKASAKI_POPULATION_TREND.map((p) => p.label)}
        series={[
          {
            name: "人口",
            strokeClassName: "stroke-budget-general",
            colorClassName: "bg-budget-general",
            values: TAKASAKI_POPULATION_TREND.map((p) => p.value),
          },
        ]}
        formatValue={formatPeople}
        formatTick={(value) => `${(value / 10_000).toLocaleString("ja-JP")}万`}
        ariaLabel={`高崎市の人口の推移。${TAKASAKI_POPULATION_TREND.map((p) => `${p.label}${formatPeople(p.value)}`).join("、")}`}
      />
      <p className="text-xs leading-relaxed text-mirai-text-note">
        {TAKASAKI_POPULATION_SOURCE_NOTE}。R＝令和（各年度末）。
      </p>
    </BudgetCard>
  );
}
