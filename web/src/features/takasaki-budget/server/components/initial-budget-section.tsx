import {
  FISCAL_2026_ACCOUNT_BUDGETS,
  FISCAL_2026_ALL_ACCOUNTS_TOTAL,
  FISCAL_2026_ENDED_OR_REDUCED_PROJECTS,
  FISCAL_2026_GENERAL_ACCOUNT_TOTAL_YEN,
  FISCAL_2026_INITIAL_EXPENSE_BY_NATURE,
  FISCAL_2026_INITIAL_EXPENSE_BY_PURPOSE,
  FISCAL_2026_INITIAL_EXPENSE_OTHER_NOTE,
  FISCAL_2026_INITIAL_REVENUE,
  FISCAL_2026_INITIAL_REVENUE_OTHER_NOTE,
  FISCAL_2026_NEW_AND_EXPANDED_PROJECTS,
} from "../../shared/data/fiscal-2026-initial-budget";
import { TAKASAKI_POPULATION_TREND } from "../../shared/data/population";
import { yenPerCapita } from "../../shared/utils/budget-chart-data";
import { formatYenInOku } from "../../shared/utils/format-yen";
import { BudgetBarList } from "./budget-bar-list";
import { StatTile } from "./stat-tile";

function formatChangeRate(rate: number): string {
  return rate > 0 ? `+${rate}%` : `${rate}%`;
}

function formatProjectChange(change: "新規" | number) {
  return typeof change === "number" ? `前年度比 +${change}億円` : change;
}

/** 令和8年度当初予算(会計別・一般会計の内訳・主な事業) */
export function InitialBudgetSection() {
  const latestPopulation = TAKASAKI_POPULATION_TREND.at(-1);
  const perCapita = latestPopulation
    ? yenPerCapita(
        FISCAL_2026_GENERAL_ACCOUNT_TOTAL_YEN,
        latestPopulation.value
      )
    : undefined;

  return (
    <section className="space-y-6 rounded-2xl border bg-white p-6">
      <div>
        <h2 className="text-xl font-bold text-black">令和8年度 当初予算</h2>
        <p className="mt-1 text-xs text-mirai-text-note">
          令和8年4月〜令和9年3月の1年間の予算（年度途中の補正予算は含みません）
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatTile
          label="一般会計"
          value={formatYenInOku(FISCAL_2026_GENERAL_ACCOUNT_TOTAL_YEN)}
          note="前年度比 +6.4%"
        />
        <StatTile
          label="全会計の合計"
          value={formatYenInOku(FISCAL_2026_ALL_ACCOUNTS_TOTAL.fiscal2026Yen)}
          note={`前年度比 ${formatChangeRate(FISCAL_2026_ALL_ACCOUNTS_TOTAL.changeRate)}`}
        />
      </div>
      {perCapita !== undefined && latestPopulation && (
        <p className="text-sm text-black">
          一般会計を市民1人あたりにすると、約
          <span className="font-bold">
            {Math.round(perCapita / 10_000)}万円
          </span>
          です。
          <span className="block text-xs text-mirai-text-note">
            （{latestPopulation.label}の住民基本台帳人口
            {latestPopulation.value.toLocaleString("ja-JP")}
            人で割った、このサイトによる計算）
          </span>
        </p>
      )}

      <div className="space-y-2">
        <BudgetBarList
          title="一般会計の歳入（どこからお金が入るか）"
          breakdown={FISCAL_2026_INITIAL_REVENUE}
        />
        <p className="text-xs leading-relaxed text-mirai-text-note">
          {FISCAL_2026_INITIAL_REVENUE_OTHER_NOTE}
          市債は市の借金。国庫支出金・県支出金は、国や県から使い道を決めて交付されるお金。
        </p>
      </div>

      <div className="space-y-2">
        <BudgetBarList
          title="一般会計の歳出（何の目的に使うか）"
          breakdown={FISCAL_2026_INITIAL_EXPENSE_BY_PURPOSE}
        />
        <p className="text-xs leading-relaxed text-mirai-text-note">
          {FISCAL_2026_INITIAL_EXPENSE_OTHER_NOTE}
        </p>
      </div>

      <div className="space-y-2">
        <BudgetBarList
          title="一般会計の歳出（どんな種類の支出か）"
          breakdown={FISCAL_2026_INITIAL_EXPENSE_BY_NATURE}
        />
        <p className="text-xs leading-relaxed text-mirai-text-note">
          人件費・扶助費・公債費は、法律や契約で支出が義務づけられ削りにくい「義務的経費」で、合わせて歳出の51.1%を占めます。
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-black">会計別の予算</h3>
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
                  {formatYenInOku(FISCAL_2026_ALL_ACCOUNTS_TOTAL.fiscal2026Yen)}
                </td>
                <td className="py-2 pr-2 text-mirai-text-note">
                  {formatYenInOku(FISCAL_2026_ALL_ACCOUNTS_TOTAL.fiscal2025Yen)}
                </td>
                <td className="py-2 text-mirai-text-note">
                  {formatChangeRate(FISCAL_2026_ALL_ACCOUNTS_TOTAL.changeRate)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs leading-relaxed text-mirai-text-note">
          金額は万円未満を四捨五入しているため、各会計を足した額と合計が一致しない場合があります。
        </p>
      </div>

      <div className="space-y-3">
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
      </div>
    </section>
  );
}
