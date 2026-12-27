import type { BudgetBreakdown, SpecialAccountRow } from "../types";

/**
 * 令和7年度決算(令和8年第5回定例会で認定)
 * 出典: 高崎市議会だより 令和8年第5回定例会号「令和7年度決算を認定」
 * (議案92号・93号、一般会計・特別会計決算認定等)
 */

export const FISCAL_2025_GENERAL_ACCOUNT_REVENUE: BudgetBreakdown = {
  totalYen: 176_162_490_000,
  categories: [
    { label: "市税", amountYen: 67_939_080_000 },
    { label: "国県支出金", amountYen: 43_666_730_000 },
    { label: "地方交付税", amountYen: 19_315_270_000 },
    { label: "その他", amountYen: 20_727_440_000 },
    { label: "諸収入", amountYen: 13_665_340_000 },
    { label: "地方消費税交付金", amountYen: 10_848_640_000 },
  ],
};

export const FISCAL_2025_GENERAL_ACCOUNT_EXPENSE: BudgetBreakdown = {
  totalYen: 168_397_600_000,
  categories: [
    { label: "民生費", amountYen: 73_105_350_000 },
    { label: "総務費", amountYen: 21_991_790_000 },
    { label: "教育費", amountYen: 15_882_040_000 },
    { label: "公債費", amountYen: 13_732_990_000 },
    { label: "商工費", amountYen: 13_616_320_000 },
    { label: "土木費", amountYen: 11_832_230_000 },
    { label: "衛生費", amountYen: 10_088_560_000 },
    { label: "その他", amountYen: 8_148_300_000 },
  ],
};

export const FISCAL_2025_SPECIAL_ACCOUNT: SpecialAccountRow = {
  label: "特別会計",
  revenueYen: 80_296_850_000,
  expenseYen: 79_468_660_000,
};

export const FISCAL_2025_ENTERPRISE_ACCOUNTS: SpecialAccountRow[] = [
  {
    label: "水道事業",
    revenueYen: 7_100_340_000,
    expenseYen: 6_439_630_000,
  },
  {
    label: "公共下水道事業",
    revenueYen: 7_982_050_000,
    expenseYen: 7_583_670_000,
  },
];

export const FISCAL_2025_MUNICIPAL_ASSETS = {
  /** 土地(平方メートル) */
  landSqm: 18_370_000,
  /** 建物(平方メートル) */
  buildingSqm: 1_470_000,
  fundsYen: 18_260_500_000,
  securitiesEtcYen: 2_213_080_000,
};

export const FISCAL_2025_MUNICIPAL_BONDS = {
  generalAccountYen: 129_686_420_000,
  specialAccountYen: 124_620_000,
};
