import type { BudgetBreakdown, BudgetCategory } from "../types";
import { toPercentageOfTotal } from "./format-yen";

/**
 * チャート用のカテゴリカルパレット(globals.css の --chart-1〜8、検証済み8色)。
 * 棒グラフ(隣接比較)用に固定順で割り当てる。カテゴリ数が8を超える場合のみ、
 * 9件目以降を最後の枠(その他相当)に畳む運用を別途検討する。
 */
const CHART_COLOR_CLASSES = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
  "bg-chart-6",
  "bg-chart-7",
  "bg-chart-8",
] as const;

export interface RankedBudgetCategory extends BudgetCategory {
  percentage: number;
  /** 棒の長さ(%): 最大カテゴリを100とした相対値 */
  barWidthPercentage: number;
  colorClassName: string;
}

/**
 * 金額の多い順に並べ替え、構成比・棒の長さ・固定順の色クラスを付与する。
 */
export function rankBudgetCategories(
  breakdown: BudgetBreakdown
): RankedBudgetCategory[] {
  const sorted = [...breakdown.categories].sort(
    (a, b) => b.amountYen - a.amountYen
  );
  const maxAmount = sorted[0]?.amountYen ?? 0;

  return sorted.map((category, index) => ({
    ...category,
    percentage: toPercentageOfTotal(category.amountYen, breakdown.totalYen),
    barWidthPercentage:
      maxAmount === 0
        ? 0
        : Math.round((category.amountYen / maxAmount) * 1000) / 10,
    colorClassName: CHART_COLOR_CLASSES[index % CHART_COLOR_CLASSES.length],
  }));
}

/**
 * 主な内訳だけを並べ、合計との差額を「その他」として末尾に加える。
 * 差額が0以下ならその他は加えない。
 */
export function withOtherCategory(
  totalYen: number,
  categories: BudgetCategory[],
  otherLabel = "その他"
): BudgetBreakdown {
  const listed = categories.reduce((sum, c) => sum + c.amountYen, 0);
  const rest = totalYen - listed;
  return {
    totalYen,
    categories:
      rest > 0
        ? [...categories, { label: otherLabel, amountYen: rest }]
        : [...categories],
  };
}

/** 1人あたりの金額(円)。人口が0以下なら0 */
export function yenPerCapita(amountYen: number, population: number): number {
  if (population <= 0) return 0;
  return Math.round(amountYen / population);
}
