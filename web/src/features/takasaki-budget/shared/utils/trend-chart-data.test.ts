import { describe, expect, it } from "vitest";
import type { GeneralAccountYear } from "../data/general-account-trend";
import { rankGeneralAccountTrend } from "./trend-chart-data";

const years: GeneralAccountYear[] = [
  { label: "A年度", initialBudgetYen: 100, settlementYen: 200 },
  { label: "B年度", initialBudgetYen: 150 },
];

describe("rankGeneralAccountTrend", () => {
  it("全年度・全系列共通の最大値を基準に棒の長さを計算する", () => {
    const ranked = rankGeneralAccountTrend(years);

    // 最大値は200(A年度の決算額)
    expect(ranked[0].initialBudgetBarWidthPercentage).toBe(50);
    expect(ranked[0].settlementBarWidthPercentage).toBe(100);
    expect(ranked[1].initialBudgetBarWidthPercentage).toBe(75);
  });

  it("決算額が無い年度はsettlementBarWidthPercentageがundefinedになる", () => {
    const ranked = rankGeneralAccountTrend(years);
    expect(ranked[1].settlementBarWidthPercentage).toBeUndefined();
  });

  it("元の年度順序を保つ", () => {
    const ranked = rankGeneralAccountTrend(years);
    expect(ranked.map((y) => y.label)).toEqual(["A年度", "B年度"]);
  });

  it("空配列でもエラーにならない", () => {
    expect(rankGeneralAccountTrend([])).toEqual([]);
  });
});
