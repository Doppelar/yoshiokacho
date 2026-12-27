import {
  BudgetCard,
  BudgetDetails,
} from "@/features/municipal-budget/server/components/budget-card";
import { BudgetFlowChart } from "@/features/municipal-budget/server/components/budget-flow-chart";
import { formatChangeRate } from "@/features/municipal-budget/shared/utils/budget-format";
import {
  toExpenseFlow,
  toRevenueFlow,
} from "@/features/municipal-budget/shared/utils/flow-layout";
import { fundingGroupOf } from "@/features/municipal-budget/shared/utils/funding-group";
import {
  FISCAL_2026_ACCOUNT_BUDGETS,
  FISCAL_2026_ALL_ACCOUNTS_TOTAL,
  FISCAL_2026_ENDED_OR_REDUCED_PROJECTS,
  FISCAL_2026_INITIAL_EXPENSE_BY_NATURE,
  FISCAL_2026_INITIAL_EXPENSE_BY_PURPOSE,
  FISCAL_2026_INITIAL_EXPENSE_OTHER_NOTE,
  FISCAL_2026_INITIAL_REVENUE,
  FISCAL_2026_INITIAL_REVENUE_OTHER_NOTE,
  FISCAL_2026_NEW_AND_EXPANDED_PROJECTS,
} from "../../shared/data/fiscal-2026-initial-budget";
import { formatYenInOku } from "../../shared/utils/format-yen";
import { BudgetBarList } from "./budget-bar-list";

function formatProjectChange(change: "新規" | number) {
  return typeof change === "number" ? `前年度比 +${change}億円` : change;
}

/** 令和8年度当初予算: お金の流れ図と、性質別・会計別・主な事業(折りたたみ) */
export function InitialBudgetSection() {
  return (
    <BudgetCard
      id="flow"
      title="どこから入って、何に使われるか"
      description="令和8年度 一般会計の当初予算（令和8年4月〜令和9年3月の計画。年度途中の補正予算は含みません）"
    >
      <BudgetFlowChart
        revenue={toRevenueFlow(
          FISCAL_2026_INITIAL_REVENUE.categories,
          fundingGroupOf
        )}
        expense={toExpenseFlow(
          FISCAL_2026_INITIAL_EXPENSE_BY_PURPOSE.categories
        )}
        centerLabel="一般会計"
      />
      <p className="text-xs leading-relaxed text-mirai-text-note">
        入るお金の{FISCAL_2026_INITIAL_REVENUE_OTHER_NOTE}
        使いみちの{FISCAL_2026_INITIAL_EXPENSE_OTHER_NOTE}
      </p>

      <BudgetDetails summary="どんな種類の支出か（性質別）">
        <BudgetBarList
          title="一般会計の歳出（性質別）"
          breakdown={FISCAL_2026_INITIAL_EXPENSE_BY_NATURE}
        />
        <p className="text-xs leading-relaxed text-mirai-text-note">
          人件費・扶助費・公債費は、法律や契約で支出が義務づけられ削りにくい「義務的経費」で、合わせて歳出の51.1%を占めます。
        </p>
      </BudgetDetails>

      <BudgetDetails summary="会計別の予算（特別会計・企業会計を含む）">
        <div className="space-y-3">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-xs">
              <thead>
                <tr className="border-b text-left text-mirai-text-note">
                  <th className="py-2 pr-2 font-bold">会計</th>
                  <th className="py-2 pr-2 font-bold">令和8年度</th>
                  <th className="py-2 pr-2 font-bold">令和7年度</th>
                  <th className="py-2 font-bold">増減率</th>
                </tr>
              </thead>
              <tbody>
                {FISCAL_2026_ACCOUNT_BUDGETS.map((row) => (
                  <tr key={row.label} className="border-b">
                    <td className="py-2 pr-2 font-bold text-black">
                      {row.label}
                    </td>
                    <td className="py-2 pr-2 text-mirai-text-note">
                      {formatYenInOku(row.fiscal2026Yen)}
                    </td>
                    <td className="py-2 pr-2 text-mirai-text-note">
                      {formatYenInOku(row.fiscal2025Yen)}
                    </td>
                    <td className="py-2 text-mirai-text-note">
                      {formatChangeRate(row.changeRate)}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 pr-2 font-bold text-black">合計</td>
                  <td className="py-2 pr-2 font-bold text-black">
                    {formatYenInOku(
                      FISCAL_2026_ALL_ACCOUNTS_TOTAL.fiscal2026Yen
                    )}
                  </td>
                  <td className="py-2 pr-2 text-mirai-text-note">
                    {formatYenInOku(
                      FISCAL_2026_ALL_ACCOUNTS_TOTAL.fiscal2025Yen
                    )}
                  </td>
                  <td className="py-2 text-mirai-text-note">
                    {formatChangeRate(
                      FISCAL_2026_ALL_ACCOUNTS_TOTAL.changeRate
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs leading-relaxed text-mirai-text-note">
            金額は万円未満を四捨五入しているため、各会計を足した額と合計が一致しない場合があります。
          </p>
        </div>
      </BudgetDetails>

      <BudgetDetails summary="主な新規・拡大事業、終了・縮小事業">
        <h3 className="text-sm font-bold text-black">主な新規・拡大事業</h3>
        <ul className="divide-y text-xs">
          {FISCAL_2026_NEW_AND_EXPANDED_PROJECTS.map((project) => (
            <li
              key={project.label}
              className="flex items-baseline justify-between gap-3 py-2"
            >
              <span className="font-bold text-black">{project.label}</span>
              <span className="shrink-0 text-mirai-text-note">
                {project.amountOku}億円（{formatProjectChange(project.change)}）
              </span>
            </li>
          ))}
        </ul>
        <h3 className="pt-2 text-sm font-bold text-black">
          主な終了・縮小事業
        </h3>
        <ul className="divide-y text-xs">
          {FISCAL_2026_ENDED_OR_REDUCED_PROJECTS.map((project) => (
            <li
              key={project.label}
              className="flex items-baseline justify-between gap-3 py-2"
            >
              <span className="font-bold text-black">{project.label}</span>
              <span className="shrink-0 text-mirai-text-note">
                {project.change}（前年度比 −{project.decreaseOku}億円）
              </span>
            </li>
          ))}
        </ul>
      </BudgetDetails>
    </BudgetCard>
  );
}
