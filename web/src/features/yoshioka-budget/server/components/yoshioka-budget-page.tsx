import "server-only";

import { MunicipalBudgetPage } from "@/features/municipal-budget/server/components/municipal-budget-page";
import { routes } from "@/lib/routes";
import { YOSHIOKA_BUDGET_DATA } from "../../shared/data/yoshioka-budget-data";

export function YoshiokaBudgetPage() {
  return (
    <MunicipalBudgetPage
      data={YOSHIOKA_BUDGET_DATA}
      backHref={routes.home()}
      backLabel="みらい議会＠吉岡町 トップへ"
    />
  );
}
