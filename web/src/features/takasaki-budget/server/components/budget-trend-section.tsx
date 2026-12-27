import { LineChart } from "@/components/charts/line-chart";
import { BudgetCard } from "@/features/municipal-budget/server/components/budget-card";
import { formatOkuShort } from "@/features/municipal-budget/shared/utils/budget-format";
import { formatOkuTick } from "@/lib/charts/chart-scale";
import { GENERAL_ACCOUNT_BUDGET_TREND } from "../../shared/data/fiscal-2026-initial-budget";

/** 一般会計の当初予算額と決算額の推移 */
export function BudgetTrendSection() {
  return (
    <BudgetCard
      id="trend"
      title="一般会計の予算の推移"
      description="当初予算（年度はじめの計画）と、補正予算を含めて実際に支出した決算額を年度ごとに並べています。"
    >
      <LineChart
        categories={GENERAL_ACCOUNT_BUDGET_TREND.map((p) => p.label)}
        series={[
          {
            name: "当初予算",
            strokeClassName: "stroke-budget-general",
            colorClassName: "bg-budget-general",
            values: GENERAL_ACCOUNT_BUDGET_TREND.map((p) => p.initialBudgetYen),
          },
          {
            name: "決算（支出）",
            strokeClassName: "stroke-budget-grant",
            colorClassName: "bg-budget-grant",
            values: GENERAL_ACCOUNT_BUDGET_TREND.map(
              (p) => p.settlementExpenseYen
            ),
          },
        ]}
        formatValue={formatOkuShort}
        formatTick={formatOkuTick}
        ariaLabel="一般会計の当初予算と決算額の推移（平成29年度〜令和8年度）"
      />
      <p className="text-xs leading-relaxed text-mirai-text-note">
        令和2年度は、国の新型コロナウイルス感染症への対応（特別定額給付金など）の補正予算により、決算額が大きく増えています。
        令和8年度は決算がまだありません。H＝平成、R＝令和。
      </p>
    </BudgetCard>
  );
}
