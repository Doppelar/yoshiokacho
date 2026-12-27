import { describe, expect, it } from "vitest";
import {
  YOSHIOKA_BUDGET_DATA,
  YOSHIOKA_EXPENSE_FLOW,
  YOSHIOKA_FISCAL_2026_GENERAL_ACCOUNT_YEN,
  YOSHIOKA_REVENUE_FLOW,
} from "./yoshioka-budget-data";

const sum = (items: readonly { amountYen: number }[]) =>
  items.reduce((s, i) => s + i.amountYen, 0);

describe("吉岡町 令和8年度当初予算のデータ", () => {
  it("歳入の内訳の合計が一般会計の総額(94億5,300万円)と一致する", () => {
    expect(sum(YOSHIOKA_REVENUE_FLOW)).toBe(
      YOSHIOKA_FISCAL_2026_GENERAL_ACCOUNT_YEN
    );
  });

  it("歳出の内訳の合計が一般会計の総額と一致する", () => {
    expect(sum(YOSHIOKA_EXPENSE_FLOW)).toBe(
      YOSHIOKA_FISCAL_2026_GENERAL_ACCOUNT_YEN
    );
  });

  it("会計別の合計が資料の合計(133億9,684万6千円)と一致する", () => {
    const accounts = YOSHIOKA_BUDGET_DATA.accounts;
    expect(accounts.reduce((s, a) => s + a.currentYen, 0)).toBe(13_396_846_000);
    expect(accounts.reduce((s, a) => s + a.previousYen, 0)).toBe(
      12_952_464_000
    );
  });

  it("性質別のその他が資料の値(7,678万2千円)と一致する", () => {
    const nature = YOSHIOKA_BUDGET_DATA.expenseByNature;
    expect(nature.categories.at(-1)?.amountYen).toBe(76_782_000);
  });

  it("令和7年度決算の歳出のその他は議会費・商工費・労働費・諸支出金の合計", () => {
    const expense = YOSHIOKA_BUDGET_DATA.settlement.expense;
    expect(expense.categories.at(-1)?.amountYen).toBe(
      108_524_429 + 4_599_284 + 7_000 + 141_989_964
    );
  });
});
