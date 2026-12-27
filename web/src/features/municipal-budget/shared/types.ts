/**
 * 歳入の財源の種類。色分けに使う。
 * general: 使い道が自由なお金(市税・地方交付税・各種交付金などの一般財源)
 * grant: 国・県から使い道を決めて交付されるお金(国庫支出金・県支出金)
 * bond: 借金(市債・町債)
 * other: 上記以外(手数料・基金の取り崩し・諸収入など)
 */
export type FundingGroup = "general" | "grant" | "bond" | "other";

export interface FlowItem {
  label: string;
  amountYen: number;
  group?: FundingGroup;
}

export interface BudgetBreakdownLike {
  totalYen: number;
  categories: { label: string; amountYen: number }[];
}

export interface AccountBudgetComparison {
  label: string;
  currentYen: number;
  previousYen: number;
}

export interface BudgetIndicator {
  label: string;
  value: string;
  description: string;
}

export interface BudgetSource {
  label: string;
  href: string;
}

/** 市町村の予算ページ1枚分のデータ。数値はすべて公式資料から転記する */
export interface MunicipalBudgetData {
  /** 例: "太田市" */
  name: string;
  /** 例: "市民"・"町民" */
  residentLabel: string;
  /** 例: "市税"・"町税" */
  taxLabel: string;
  siteLabel: string;
  /** 例: "令和8年度" */
  fiscalYearLabel: string;
  generalAccount: { currentYen: number; previousYen: number };
  /** 最も大きな使いみちの説明(例: "福祉・子育ての民生費") */
  largestExpenseNote: string;
  revenueFlow: FlowItem[];
  expenseFlow: FlowItem[];
  flowNote: string;
  expenseByNature: BudgetBreakdownLike;
  expenseByNatureNote: string;
  accounts: AccountBudgetComparison[];
  accountsNote: string;
  population: {
    title: string;
    points: { label: string; value: number }[];
    note: string;
  };
  trend: {
    categories: string[];
    initialYen: (number | undefined)[];
    settlementYen: (number | undefined)[];
    note: string;
  };
  settlement: {
    title: string;
    description: string;
    revenue: BudgetBreakdownLike;
    expense: BudgetBreakdownLike;
    note: string;
  };
  health: {
    title: string;
    description: string;
    indicators: BudgetIndicator[];
  };
  savingsAndDebt: {
    title: string;
    description: string;
    tiles: { label: string; amountYen: number; note?: string }[];
    debtTrend?: {
      title: string;
      categories: string[];
      valuesYen: number[];
    };
    note: string;
  };
  sources: BudgetSource[];
  disclaimer: string;
}
