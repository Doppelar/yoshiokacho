import "server-only";

import Link from "next/link";
import { Container } from "@/components/layouts/container";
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
import { AssetsAndBondsSection } from "./assets-and-bonds-section";
import { BudgetBarList } from "./budget-bar-list";
import { BudgetTrendSection } from "./budget-trend-section";
import { EnterpriseAccountSection } from "./enterprise-account-section";
import { FiscalHealthSection } from "./fiscal-health-section";
import { InitialBudgetSection } from "./initial-budget-section";
import { PopulationSection } from "./population-section";
import { SpecialAccountTable } from "./special-account-table";
import { TakasakiBudgetDisclaimer } from "./takasaki-budget-disclaimer";

export function TakasakiBudgetPage() {
  return (
    <Container className="space-y-8 pt-24 pb-16 md:pt-12">
      <div className="space-y-3">
        <Link
          href={routes.takasakiHome()}
          className="text-sm font-bold underline underline-offset-2 hover:opacity-80"
        >
          ← みらい議会＠高崎市 トップへ
        </Link>
        <p className="text-sm font-bold text-primary-accent">高崎市</p>
        <h1 className="text-3xl font-bold leading-tight">
          高崎市の人口・予算まるわかり
        </h1>
        <p className="text-[15px] leading-7 text-black">
          高崎市の当初予算の資料・決算カードと、高崎市議会だよりに掲載された決算・予算のデータをもとに、
          人口の推移とお金の流れを図で見えるようにしたページです。
        </p>
      </div>

      <PopulationSection />

      <InitialBudgetSection />

      <BudgetTrendSection />

      <section className="space-y-6 rounded-2xl border bg-white p-6">
        <div>
          <h2 className="text-xl font-bold text-black">
            令和7年度決算（一般会計）
          </h2>
          <p className="mt-1 text-xs text-mirai-text-note">
            令和8年第5回定例会で認定（議案第92号・93号）
          </p>
        </div>
        <BudgetBarList
          title="歳入"
          breakdown={FISCAL_2025_GENERAL_ACCOUNT_REVENUE}
        />
        <BudgetBarList
          title="歳出"
          breakdown={FISCAL_2025_GENERAL_ACCOUNT_EXPENSE}
        />
        <SpecialAccountTable
          title="特別会計"
          rows={[FISCAL_2025_SPECIAL_ACCOUNT]}
        />
        <SpecialAccountTable
          title="企業会計（収益的収支）"
          rows={FISCAL_2025_ENTERPRISE_ACCOUNTS}
        />
      </section>

      <FiscalHealthSection />

      <section className="space-y-6 rounded-2xl border bg-white p-6">
        <div>
          <h2 className="text-xl font-bold text-black">
            令和8年度上半期 予算の執行状況
          </h2>
          <p className="mt-1 text-xs text-mirai-text-note">
            4月〜9月末の執行状況（一般会計の収入率{FISCAL_2026_H1_REVENUE_RATE}
            %・支出率{FISCAL_2026_H1_EXPENSE_RATE}%）
          </p>
        </div>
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
      </section>

      <AssetsAndBondsSection />

      <TakasakiBudgetDisclaimer />
    </Container>
  );
}
