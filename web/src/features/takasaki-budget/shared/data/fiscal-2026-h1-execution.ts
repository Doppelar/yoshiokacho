import type {
  BudgetBreakdown,
  EnterpriseAccountRow,
  SpecialAccountRow,
} from "../types";

/**
 * 令和8年度上半期(4月〜9月末)予算の執行状況
 * 出典: 高崎市議会だより 令和8年第5回定例会号「予算の執行状況」
 * (問い合わせ: 財政課 027-321-1214)
 */

export const FISCAL_2026_H1_BUDGET_TOTAL_YEN = 181_017_140_000;

export const FISCAL_2026_H1_GENERAL_ACCOUNT_REVENUE: BudgetBreakdown = {
  totalYen: 84_378_780_000,
  categories: [
    { label: "市税", amountYen: 38_459_810_000, executionRate: 57.0 },
    { label: "その他", amountYen: 21_741_310_000, executionRate: 46.2 },
    { label: "地方交付税", amountYen: 11_827_960_000, executionRate: 63.3 },
    { label: "国庫支出金", amountYen: 10_916_500_000, executionRate: 32.5 },
    { label: "県支出金", amountYen: 1_433_200_000, executionRate: 10.0 },
  ],
};

export const FISCAL_2026_H1_REVENUE_RATE = 46.6;

export const FISCAL_2026_H1_GENERAL_ACCOUNT_EXPENSE: BudgetBreakdown = {
  totalYen: 77_186_620_000,
  categories: [
    { label: "民生費", amountYen: 29_475_420_000, executionRate: 38.5 },
    { label: "商工費", amountYen: 12_867_350_000, executionRate: 74.0 },
    { label: "その他", amountYen: 10_190_990_000, executionRate: 47.2 },
    { label: "総務費", amountYen: 7_941_480_000, executionRate: 38.2 },
    { label: "教育費", amountYen: 7_702_440_000, executionRate: 42.4 },
    { label: "土木費", amountYen: 5_041_050_000, executionRate: 32.2 },
    { label: "衛生費", amountYen: 3_967_890_000, executionRate: 36.2 },
  ],
};

export const FISCAL_2026_H1_EXPENSE_RATE = 42.6;

/** 市民1人当たりの市税額(半年分) */
export const FISCAL_2026_H1_TAX_PER_CAPITA_YEN = 105_923;

export const FISCAL_2026_H1_SPECIAL_ACCOUNTS: SpecialAccountRow[] = [
  {
    label: "国民健康保険事業",
    budgetYen: 33_589_000_000,
    revenueYen: 12_753_850_000,
    expenseYen: 12_400_786_000,
  },
  {
    label: "介護保険",
    budgetYen: 40_424_260_000,
    revenueYen: 17_200_109_000,
    expenseYen: 17_082_198_000,
  },
  {
    label: "後期高齢者医療",
    budgetYen: 7_474_940_000,
    revenueYen: 2_355_594_000,
    expenseYen: 1_922_689_000,
  },
  {
    label: "牛伏ドリームセンター事業",
    budgetYen: 145_310_000,
    revenueYen: 50_690_000,
    expenseYen: 58_330_000,
  },
  {
    label: "母子父子寡婦福祉資金貸付事業",
    budgetYen: 71_120_000,
    revenueYen: 38_450_000,
    expenseYen: 52_070_000,
  },
  {
    label: "農業集落排水事業",
    budgetYen: 97_610_000,
    revenueYen: 10_970_000,
    expenseYen: 21_330_000,
  },
];

export const FISCAL_2026_H1_PARTIAL_UNIONS: SpecialAccountRow[] = [
  {
    label: "高崎工業団地造成組合",
    budgetYen: 2_483_670_000,
    revenueYen: 113_060_000,
    expenseYen: 37_890_000,
  },
  {
    label: "高崎市・安中市消防組合",
    budgetYen: 6_522_710_000,
    revenueYen: 2_471_380_000,
    expenseYen: 2_287_180_000,
  },
];

export const FISCAL_2026_H1_ENTERPRISE_ACCOUNTS: EnterpriseAccountRow[] = [
  {
    label: "上水道事業",
    budgetRevenueYen: 11_494_550_000,
    budgetExpenseYen: 10_919_120_000,
    revenueYen: 5_070_010_000,
    expenseYen: 3_975_250_000,
    revenueRate: 44.1,
    expenseRate: 36.4,
    finance: {
      fixedAssetsYen: 54_550_290_000,
      currentAssetsYen: 7_911_150_000,
      fixedLiabilitiesYen: 13_970_210_000,
      currentLiabilitiesYen: 1_263_840_000,
      deferredRevenueYen: 9_943_480_000,
      capitalYen: 29_279_880_000,
      surplusYen: 8_000_403_000,
    },
  },
  {
    label: "下水道事業",
    budgetRevenueYen: 16_375_900_000,
    budgetExpenseYen: 16_045_410_000,
    revenueYen: 5_513_500_000,
    expenseYen: 5_400_608_000,
    revenueRate: 33.7,
    expenseRate: 33.7,
    finance: {
      fixedAssetsYen: 111_367_110_000,
      currentAssetsYen: 5_041_200_000,
      fixedLiabilitiesYen: 29_800_997_000,
      currentLiabilitiesYen: 2_083_310_000,
      deferredRevenueYen: 39_354_010_000,
      capitalYen: 39_560_010_000,
      surplusYen: 5_600_101_000,
    },
  },
];
