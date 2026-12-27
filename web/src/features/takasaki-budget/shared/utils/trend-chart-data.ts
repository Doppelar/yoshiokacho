import type { GeneralAccountYear } from "../data/general-account-trend";

export interface RankedTrendYear extends GeneralAccountYear {
  /** 当初予算額の棒の長さ(%): 全年度・全系列中の最大値を100とする */
  initialBudgetBarWidthPercentage: number;
  /** 決算額の棒の長さ(%)。決算額が無い年度はundefined */
  settlementBarWidthPercentage?: number;
}

/**
 * 年度別の当初予算額・決算額に、全年度・全系列共通の最大値を基準にした
 * 棒の長さ(%)を付与する。系列間で縮尺を揃えるため、各年度ごとではなく
 * 全体の最大値を分母にする。
 */
export function rankGeneralAccountTrend(
  years: readonly GeneralAccountYear[]
): RankedTrendYear[] {
  const allValues = years.flatMap((year) =>
    year.settlementYen !== undefined
      ? [year.initialBudgetYen, year.settlementYen]
      : [year.initialBudgetYen]
  );
  const maxValue = Math.max(...allValues, 0);

  const toWidth = (value: number) =>
    maxValue === 0 ? 0 : Math.round((value / maxValue) * 1000) / 10;

  return years.map((year) => ({
    ...year,
    initialBudgetBarWidthPercentage: toWidth(year.initialBudgetYen),
    settlementBarWidthPercentage:
      year.settlementYen !== undefined
        ? toWidth(year.settlementYen)
        : undefined,
  }));
}
