import "server-only";

import {
  BudgetCard,
  BudgetDetails,
} from "@/features/municipal-budget/server/components/budget-card";
import { BudgetHero } from "@/features/municipal-budget/server/components/budget-hero";
import { BudgetPageShell } from "@/features/municipal-budget/server/components/budget-page-shell";
import { BudgetSectionNav } from "@/features/municipal-budget/server/components/budget-section-nav";
import { KpiTile } from "@/features/municipal-budget/server/components/kpi-tile";
import {
  formatChangeRate,
  formatOkuParts,
} from "@/features/municipal-budget/shared/utils/budget-format";
import { routes } from "@/lib/routes";
import {
  FISCAL_2025_ENTERPRISE_ACCOUNTS,
  FISCAL_2025_GENERAL_ACCOUNT_EXPENSE,
  FISCAL_2025_GENERAL_ACCOUNT_REVENUE,
  FISCAL_2025_SPECIAL_ACCOUNT,
} from "../../shared/data/fiscal-2025-settlement";
import {
  FISCAL_2026_H1_ENTERPRISE_ACCOUNTS,
  FISCAL_2026_H1_EXPENSE_RATE,
  FISCAL_2026_H1_GENERAL_ACCOUNT_EXPENSE,
  FISCAL_2026_H1_GENERAL_ACCOUNT_REVENUE,
  FISCAL_2026_H1_PARTIAL_UNIONS,
  FISCAL_2026_H1_REVENUE_RATE,
  FISCAL_2026_H1_SPECIAL_ACCOUNTS,
  FISCAL_2026_H1_TAX_PER_CAPITA_YEN,
} from "../../shared/data/fiscal-2026-h1-execution";
import {
  FISCAL_2026_ACCOUNT_BUDGETS,
  FISCAL_2026_ALL_ACCOUNTS_TOTAL,
  FISCAL_2026_GENERAL_ACCOUNT_TOTAL_YEN,
  FISCAL_2026_INITIAL_REVENUE,
} from "../../shared/data/fiscal-2026-initial-budget";
import { TAKASAKI_POPULATION_TREND } from "../../shared/data/population";
import { yenPerCapita } from "../../shared/utils/budget-chart-data";
import { AssetsAndBondsSection } from "./assets-and-bonds-section";
import { BudgetBarList } from "./budget-bar-list";
import { BudgetTrendSection } from "./budget-trend-section";
import { EnterpriseAccountSection } from "./enterprise-account-section";
import { FiscalHealthSection } from "./fiscal-health-section";
import { InitialBudgetSection } from "./initial-budget-section";
import { PopulationSection } from "./population-section";
import { SpecialAccountTable } from "./special-account-table";
import { TakasakiBudgetDisclaimer } from "./takasaki-budget-disclaimer";

const SECTIONS = [
  { id: "flow", label: "お金の流れ" },
  { id: "trend", label: "予算の推移" },
  { id: "population", label: "人口" },
  { id: "settlement", label: "令和7年度決算" },
  { id: "health", label: "財政の健全性" },
  { id: "execution", label: "今年度の執行状況" },
  { id: "assets", label: "財産と借金" },
] as const;

function perCapitaParts(amountYen: number, population: number) {
  const yen = yenPerCapita(amountYen, population);
  return {
    value: (Math.round(yen / 1_000) / 10).toLocaleString("ja-JP"),
    unit: "万円",
  };
}

export function TakasakiBudgetPage() {
  const general = FISCAL_2026_ACCOUNT_BUDGETS[0];
  const increaseYen = general.fiscal2026Yen - general.fiscal2025Yen;
  const population = TAKASAKI_POPULATION_TREND.at(-1);
  const cityTaxYen =
    FISCAL_2026_INITIAL_REVENUE.categories.find((c) => c.label === "市税")
      ?.amountYen ?? 0;
  const generalParts = formatOkuParts(FISCAL_2026_GENERAL_ACCOUNT_TOTAL_YEN);
  const allParts = formatOkuParts(FISCAL_2026_ALL_ACCOUNTS_TOTAL.fiscal2026Yen);

  return (
    <BudgetPageShell>
      <BudgetHero
        backHref={routes.takasakiHome()}
        backLabel="みらい議会＠高崎市 トップへ"
        siteLabel="高崎市・令和8年度"
        title="高崎市の予算まるわかり"
        subtitle={`一般会計 ${generalParts.value}${generalParts.unit}の使いみち`}
        lead={
          <p>
            令和8年度の高崎市一般会計の当初予算は
            <strong>
              {generalParts.value}
              {generalParts.unit}
            </strong>
            。前年度より
            <strong>
              {formatOkuParts(increaseYen).value}
              {formatOkuParts(increaseYen).unit}（{general.changeRate}%）
            </strong>
            大きくなりました。いちばん大きな使いみちは、福祉・子育ての民生費です。
          </p>
        }
      />

      <div className="grid grid-cols-2 gap-3">
        <KpiTile
          label="一般会計 当初予算"
          value={generalParts.value}
          unit={generalParts.unit}
          note={`前年度比 ${formatChangeRate(general.changeRate)}`}
        />
        <KpiTile
          label="全会計の合計"
          value={allParts.value}
          unit={allParts.unit}
          note={`特別会計・企業会計を含む。前年度比 ${formatChangeRate(FISCAL_2026_ALL_ACCOUNTS_TOTAL.changeRate)}`}
        />
        {population && (
          <>
            <KpiTile
              label="市民1人あたりの予算"
              {...perCapitaParts(
                FISCAL_2026_GENERAL_ACCOUNT_TOTAL_YEN,
                population.value
              )}
              note={`人口 ${population.value.toLocaleString("ja-JP")}人（${population.label}）`}
            />
            <KpiTile
              label="市民1人あたりの市税"
              {...perCapitaParts(cityTaxYen, population.value)}
              note={`市税 ${formatOkuParts(cityTaxYen).value}${formatOkuParts(cityTaxYen).unit}`}
            />
          </>
        )}
      </div>
      <p className="-mt-3 text-[11px] text-mirai-text-note">
        1人あたりの金額は、一般会計の当初予算・市税を住民基本台帳人口で割った、このサイトによる計算です。
      </p>

      <BudgetSectionNav items={SECTIONS} />

      <InitialBudgetSection />

      <BudgetTrendSection />

      <PopulationSection />

      <BudgetCard
        id="settlement"
        title="令和7年度決算（一般会計）"
        description="実際に入ったお金と使ったお金。令和8年第5回定例会で認定（議案第92号・93号）"
      >
        <BudgetBarList
          title="歳入"
          breakdown={FISCAL_2025_GENERAL_ACCOUNT_REVENUE}
        />
        <BudgetBarList
          title="歳出"
          breakdown={FISCAL_2025_GENERAL_ACCOUNT_EXPENSE}
        />
        <BudgetDetails summary="特別会計・企業会計の決算">
          <SpecialAccountTable
            title="特別会計"
            rows={[FISCAL_2025_SPECIAL_ACCOUNT]}
          />
          <SpecialAccountTable
            title="企業会計（収益的収支）"
            rows={FISCAL_2025_ENTERPRISE_ACCOUNTS}
          />
        </BudgetDetails>
      </BudgetCard>

      <FiscalHealthSection />

      <BudgetCard
        id="execution"
        title="令和8年度上半期 予算の執行状況"
        description={`4月〜9月末の執行状況（一般会計の収入率${FISCAL_2026_H1_REVENUE_RATE}%・支出率${FISCAL_2026_H1_EXPENSE_RATE}%）`}
      >
        <BudgetBarList
          title="歳入（収入済額）"
          breakdown={FISCAL_2026_H1_GENERAL_ACCOUNT_REVENUE}
          showExecutionRate
        />
        <p className="text-xs text-mirai-text-note">
          市民1人当たりの市税額（半年分）：
          {FISCAL_2026_H1_TAX_PER_CAPITA_YEN.toLocaleString("ja-JP")}円
        </p>
        <BudgetBarList
          title="歳出（支出済額）"
          breakdown={FISCAL_2026_H1_GENERAL_ACCOUNT_EXPENSE}
          showExecutionRate
        />
        <BudgetDetails summary="特別会計・一部事務組合・公営企業の執行状況">
          <SpecialAccountTable
            title="特別会計"
            rows={FISCAL_2026_H1_SPECIAL_ACCOUNTS}
            showBudget
          />
          <SpecialAccountTable
            title="一部事務組合"
            rows={FISCAL_2026_H1_PARTIAL_UNIONS}
            showBudget
          />
          <EnterpriseAccountSection
            title="公営企業"
            rows={FISCAL_2026_H1_ENTERPRISE_ACCOUNTS}
          />
        </BudgetDetails>
      </BudgetCard>

      <AssetsAndBondsSection />

      <TakasakiBudgetDisclaimer />
    </BudgetPageShell>
  );
}
