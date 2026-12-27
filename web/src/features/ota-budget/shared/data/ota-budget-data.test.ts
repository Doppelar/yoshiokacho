import { describe, expect, it } from "vitest";
import {
  OTA_BUDGET_DATA,
  OTA_EXPENSE_FLOW,
  OTA_FISCAL_2026_GENERAL_ACCOUNT_YEN,
  OTA_REVENUE_FLOW,
} from "./ota-budget-data";

const sum = (items: readonly { amountYen: number }[]) =>
  items.reduce((s, i) => s + i.amountYen, 0);

describe("太田市 令和8年度当初予算のデータ", () => {
  it("歳入の内訳の合計が一般会計の総額(980億円)と一致する", () => {
    expect(sum(OTA_REVENUE_FLOW)).toBe(OTA_FISCAL_2026_GENERAL_ACCOUNT_YEN);
  });

  it("歳出の内訳の合計が一般会計の総額と一致する", () => {
    expect(sum(OTA_EXPENSE_FLOW)).toBe(OTA_FISCAL_2026_GENERAL_ACCOUNT_YEN);
  });

  it("会計別の合計が資料の合計(1,478億1,428万3千円)と一致する", () => {
    const accounts = OTA_BUDGET_DATA.accounts;
    expect(accounts.reduce((s, a) => s + a.currentYen, 0)).toBe(
      147_814_283_000
    );
    expect(accounts.reduce((s, a) => s + a.previousYen, 0)).toBe(
      148_723_570_000
    );
  });

  it("性質別の内訳の合計が総額と一致し、その他は正の値", () => {
    const nature = OTA_BUDGET_DATA.expenseByNature;
    expect(sum(nature.categories)).toBe(OTA_FISCAL_2026_GENERAL_ACCOUNT_YEN);
    expect(nature.categories.at(-1)?.label).toBe("その他");
    expect(nature.categories.at(-1)?.amountYen).toBe(1_711_853_000);
  });

  it("令和7年度決算の歳出の内訳(その他を除く)が資料の款別の額と矛盾しない", () => {
    const expense = OTA_BUDGET_DATA.settlement.expense;
    // その他 = 議会費 452,114 + 労働費 70,895 + 農林水産業費 1,737,869(千円)
    expect(expense.categories.at(-1)?.amountYen).toBe(2_260_878_000);
  });
});
