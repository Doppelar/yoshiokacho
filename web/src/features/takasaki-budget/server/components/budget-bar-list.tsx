import type { BudgetBreakdown } from "../../shared/types";
import { rankBudgetCategories } from "../../shared/utils/budget-chart-data";
import { formatYenInOku } from "../../shared/utils/format-yen";

interface BudgetBarListProps {
  title: string;
  breakdown: BudgetBreakdown;
  /** 令和8年度上半期データのみ、カテゴリごとの執行率を併記する */
  showExecutionRate?: boolean;
}

/**
 * 予算の内訳を横棒グラフで表示する。
 * すべての値を直接ラベルとして表示するため(色だけに依存しない)、
 * ホバー操作が無くても内容を把握できる。
 */
export function BudgetBarList({
  title,
  breakdown,
  showExecutionRate = false,
}: BudgetBarListProps) {
  const ranked = rankBudgetCategories(breakdown);

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-bold text-black">{title}</h3>
        <p className="text-sm font-bold text-black">
          合計 {formatYenInOku(breakdown.totalYen)}
        </p>
      </div>

      <ul className="space-y-2.5">
        {ranked.map((category) => (
          <li key={category.label}>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-xs">
              <span className="font-bold text-black">{category.label}</span>
              <span className="text-mirai-text-note">
                {formatYenInOku(category.amountYen)}（{category.percentage}%）
                {showExecutionRate && category.executionRate !== undefined && (
                  <span className="ml-1">執行率{category.executionRate}%</span>
                )}
              </span>
            </div>
            <div
              className="h-3 w-full rounded-full bg-muted"
              role="img"
              aria-label={`${category.label} ${formatYenInOku(category.amountYen)}、構成比${category.percentage}%`}
            >
              <div
                className={`h-3 rounded-full ${category.colorClassName}`}
                style={{ width: `${category.barWidthPercentage}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
