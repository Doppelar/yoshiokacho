import "server-only";

import { MunicipalBudgetPage } from "@/features/municipal-budget/server/components/municipal-budget-page";
import { routes } from "@/lib/routes";
import { OTA_BUDGET_DATA } from "../../shared/data/ota-budget-data";

export function OtaBudgetPage() {
  return (
    <MunicipalBudgetPage
      data={OTA_BUDGET_DATA}
      backHref={routes.otaHome()}
      backLabel="みらい議会＠太田市 トップへ"
    />
  );
}
