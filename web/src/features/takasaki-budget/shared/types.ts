/** 金額は円単位(内部表現)。表示時に formatYen で万円・億円表記に変換する。 */
export interface BudgetCategory {
  label: string;
  amountYen: number;
  /** 令和8年度上半期の執行状況データのみ使用(収入率・支出率) */
  executionRate?: number;
}

export interface BudgetBreakdown {
  totalYen: number;
  categories: BudgetCategory[];
}

export interface SpecialAccountRow {
  label: string;
  budgetYen?: number;
  revenueYen: number;
  expenseYen: number;
}

export interface EnterpriseAccountFinance {
  fixedAssetsYen: number;
  currentAssetsYen: number;
  fixedLiabilitiesYen: number;
  currentLiabilitiesYen: number;
  deferredRevenueYen: number;
  capitalYen: number;
  surplusYen: number;
}

export interface EnterpriseAccountRow {
  label: string;
  budgetRevenueYen: number;
  budgetExpenseYen: number;
  revenueYen: number;
  expenseYen: number;
  revenueRate: number;
  expenseRate: number;
  finance: EnterpriseAccountFinance;
}

export interface PopulationPoint {
  /** 例: "令和6年度末" */
  label: string;
  /** 住民基本台帳人口 */
  value: number;
}
