import { describe, expect, it } from "vitest";
import type { BudgetBreakdown } from "../types";
import { rankBudgetCategories } from "./budget-chart-data";

const breakdown: BudgetBreakdown = {
  totalYen: 1000,
  categories: [
    { label: "B", amountYen: 300 },
    { label: "A", amountYen: 500 },
    { label: "C", amountYen: 200 },
  ],
};

describe("rankBudgetCategories", () => {
  it("金額の多い順に並べ替える", () => {
    const ranked = rankBudgetCategories(breakdown);
    expect(ranked.map((c) => c.label)).toEqual(["A", "B", "C"]);
  });

  it("固定順の色クラスを先頭から割り当てる", () => {
    const ranked = rankBudgetCategories(breakdown);
    expect(ranked.map((c) => c.colorClassName)).toEqual([
      "bg-chart-1",
      "bg-chart-2",
      "bg-chart-3",
    ]);
  });

  it("最大カテゴリの棒の長さを100%にし、他は相対値にする", () => {
    const ranked = rankBudgetCategories(breakdown);
    expect(ranked[0].barWidthPercentage).toBe(100);
    expect(ranked[1].barWidthPercentage).toBe(60);
    expect(ranked[2].barWidthPercentage).toBe(40);
  });

  it("合計に対する構成比を計算する", () => {
    const ranked = rankBudgetCategories(breakdown);
    expect(ranked[0].percentage).toBe(50);
    expect(ranked[1].percentage).toBe(30);
    expect(ranked[2].percentage).toBe(20);
  });

  it("カテゴリが空でもエラーにならない", () => {
    const ranked = rankBudgetCategories({ totalYen: 0, categories: [] });
    expect(ranked).toEqual([]);
  });
});
