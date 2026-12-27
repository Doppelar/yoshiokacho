import { describe, expect, it } from "vitest";
import type { BudgetBreakdown } from "../types";
import {
  rankBudgetCategories,
  withOtherCategory,
  yenPerCapita,
} from "./budget-chart-data";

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

describe("withOtherCategory", () => {
  it("合計との差額をその他として末尾に加える", () => {
    const result = withOtherCategory(1000, [
      { label: "A", amountYen: 600 },
      { label: "B", amountYen: 300 },
    ]);
    expect(result.totalYen).toBe(1000);
    expect(result.categories.at(-1)).toEqual({
      label: "その他",
      amountYen: 100,
    });
  });

  it("その他の名前を指定できる", () => {
    const result = withOtherCategory(
      500,
      [{ label: "A", amountYen: 400 }],
      "ほか"
    );
    expect(result.categories.at(-1)?.label).toBe("ほか");
  });

  it("差額が0ならその他を加えない", () => {
    const result = withOtherCategory(500, [{ label: "A", amountYen: 500 }]);
    expect(result.categories).toHaveLength(1);
  });
});

describe("yenPerCapita", () => {
  it("金額を人口で割って円単位に丸める", () => {
    expect(yenPerCapita(175_220_000_000, 363_150)).toBe(482_500);
  });

  it("人口が0ならエラーにせず0を返す", () => {
    expect(yenPerCapita(1000, 0)).toBe(0);
  });
});
