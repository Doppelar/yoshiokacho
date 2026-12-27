import { GENERAL_ACCOUNT_BUDGET_TREND } from "../../shared/data/fiscal-2026-initial-budget";
import { formatYenInOku } from "../../shared/utils/format-yen";

/** 一般会計の当初予算額の推移(決算額を併記) */
export function BudgetTrendSection() {
  const max = Math.max(
    ...GENERAL_ACCOUNT_BUDGET_TREND.map((point) => point.initialBudgetYen)
  );

  return (
    <section className="space-y-4 rounded-2xl border bg-white p-6">
      <div>
        <h2 className="text-xl font-bold text-black">一般会計の予算の推移</h2>
        <p className="mt-1 text-xs text-mirai-text-note">
          棒は当初予算額。右の「決算」は補正予算を含めて実際に支出した額です。
        </p>
      </div>
      <ul className="space-y-2.5">
        {GENERAL_ACCOUNT_BUDGET_TREND.map((point) => (
          <li key={point.label}>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-xs">
              <span className="font-bold text-black">{point.label}</span>
              <span className="text-mirai-text-note">
                当初 {formatYenInOku(point.initialBudgetYen)}
                {point.settlementExpenseYen !== undefined && (
                  <> ／ 決算 {formatYenInOku(point.settlementExpenseYen)}</>
                )}
              </span>
            </div>
            <div
              className="h-3 w-full rounded-full bg-muted"
              role="img"
              aria-label={`${point.label} 当初予算 ${formatYenInOku(point.initialBudgetYen)}`}
            >
              <div
                className="h-3 rounded-full bg-chart-1"
                style={{ width: `${(point.initialBudgetYen / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="text-xs leading-relaxed text-mirai-text-note">
        令和2年度は、国の新型コロナウイルス感染症への対応（特別定額給付金など）の補正予算により、決算額が大きく増えています。
      </p>
    </section>
  );
}
