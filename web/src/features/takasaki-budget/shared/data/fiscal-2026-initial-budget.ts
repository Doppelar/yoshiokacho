import { withOtherCategory } from "../utils/budget-chart-data";

/**
 * 令和8年度当初予算
 * 出典: 高崎市「令和８年度（２０２６年度）当初予算の概要及び主要事業」(財政課)
 * https://www.city.takasaki.gunma.jp/uploaded/attachment/37728.pdf
 * 資料の単位は千円。ここでは円に換算して保持する。
 */
export const FISCAL_2026_INITIAL_BUDGET_SOURCE_URL =
  "https://www.city.takasaki.gunma.jp/uploaded/attachment/37728.pdf";

const thousand = (value: number) => value * 1_000;

export const FISCAL_2026_GENERAL_ACCOUNT_TOTAL_YEN = thousand(175_220_000);

/** 一般会計 歳入(款別)。上位7款以外は「その他」にまとめる */
export const FISCAL_2026_INITIAL_REVENUE = withOtherCategory(
  FISCAL_2026_GENERAL_ACCOUNT_TOTAL_YEN,
  [
    { label: "市税", amountYen: thousand(67_425_160) },
    { label: "国庫支出金", amountYen: thousand(30_400_934) },
    { label: "地方交付税", amountYen: thousand(18_700_000) },
    { label: "県支出金", amountYen: thousand(14_116_277) },
    { label: "諸収入", amountYen: thousand(13_882_805) },
    { label: "地方消費税交付金", amountYen: thousand(10_500_000) },
    { label: "市債", amountYen: thousand(5_048_400) },
  ]
);

export const FISCAL_2026_INITIAL_REVENUE_OTHER_NOTE =
  "その他は、繰入金（基金の取崩し）60億円、使用料及び手数料25億円、寄附金15億円など。";

/** 一般会計 歳出(目的別)。上位7款以外は「その他」にまとめる */
export const FISCAL_2026_INITIAL_EXPENSE_BY_PURPOSE = withOtherCategory(
  FISCAL_2026_GENERAL_ACCOUNT_TOTAL_YEN,
  [
    { label: "民生費（福祉・子育て）", amountYen: thousand(75_384_725) },
    { label: "総務費", amountYen: thousand(20_429_816) },
    { label: "教育費", amountYen: thousand(17_854_485) },
    { label: "商工費", amountYen: thousand(14_931_343) },
    { label: "土木費", amountYen: thousand(14_465_546) },
    { label: "公債費（借金の返済）", amountYen: thousand(13_507_132) },
    { label: "衛生費", amountYen: thousand(10_777_290) },
  ]
);

export const FISCAL_2026_INITIAL_EXPENSE_OTHER_NOTE =
  "その他は、消防費48億円、農林水産業費19億円、議会費7億円、予備費3億円、労働費2億円など。";

/** 一般会計 歳出(性質別) */
export const FISCAL_2026_INITIAL_EXPENSE_BY_NATURE = withOtherCategory(
  FISCAL_2026_GENERAL_ACCOUNT_TOTAL_YEN,
  [
    { label: "扶助費（福祉の給付）", amountYen: thousand(48_533_496) },
    { label: "人件費", amountYen: thousand(27_529_641) },
    { label: "物件費（委託・物品など）", amountYen: thousand(25_980_169) },
    { label: "補助費等", amountYen: thousand(22_391_791) },
    { label: "公債費", amountYen: thousand(13_507_132) },
    { label: "投資的経費（建設事業）", amountYen: thousand(13_387_136) },
    { label: "貸付金", amountYen: thousand(11_076_565) },
  ],
  "繰出金・その他"
);

export interface AccountBudgetRow {
  label: string;
  fiscal2026Yen: number;
  fiscal2025Yen: number;
  /** 前年度比の増減率(%)。資料の値をそのまま使う */
  changeRate: number;
}

/** 会計別の当初予算(資料は万円未満四捨五入) */
export const FISCAL_2026_ACCOUNT_BUDGETS: readonly AccountBudgetRow[] = [
  {
    label: "一般会計",
    fiscal2026Yen: 175_220_000_000,
    fiscal2025Yen: 164_700_000_000,
    changeRate: 6.4,
  },
  {
    label: "介護保険特別会計",
    fiscal2026Yen: 40_096_710_000,
    fiscal2025Yen: 39_414_530_000,
    changeRate: 1.7,
  },
  {
    label: "国民健康保険事業特別会計",
    fiscal2026Yen: 33_586_780_000,
    fiscal2025Yen: 33_673_450_000,
    changeRate: -0.3,
  },
  {
    label: "公共下水道事業会計",
    fiscal2026Yen: 15_092_500_000,
    fiscal2025Yen: 14_687_800_000,
    changeRate: 2.8,
  },
  {
    label: "水道事業会計",
    fiscal2026Yen: 10_512_790_000,
    fiscal2025Yen: 10_418_360_000,
    changeRate: 0.9,
  },
  {
    label: "後期高齢者医療特別会計",
    fiscal2026Yen: 7_474_940_000,
    fiscal2025Yen: 6_379_870_000,
    changeRate: 17.2,
  },
  {
    label: "牛伏ドリームセンター事業特別会計",
    fiscal2026Yen: 135_770_000,
    fiscal2025Yen: 128_200_000,
    changeRate: 5.9,
  },
  {
    label: "農業集落排水事業特別会計",
    fiscal2026Yen: 94_610_000,
    fiscal2025Yen: 90_960_000,
    changeRate: 4.0,
  },
  {
    label: "母子父子寡婦福祉資金貸付事業特別会計",
    fiscal2026Yen: 71_120_000,
    fiscal2025Yen: 108_700_000,
    changeRate: -34.6,
  },
];

export const FISCAL_2026_ALL_ACCOUNTS_TOTAL = {
  fiscal2026Yen: 282_285_220_000,
  fiscal2025Yen: 269_601_880_000,
  changeRate: 4.7,
};

export interface BudgetProjectItem {
  label: string;
  /** 資料の表記(億円、小数第1位) */
  amountOku: number;
  /** 「新規」、または前年度からの増減(億円) */
  change: "新規" | number;
}

/** 主な新規・拡大事業(資料1ページ目の一覧) */
export const FISCAL_2026_NEW_AND_EXPANDED_PROJECTS: readonly BudgetProjectItem[] =
  [
    { label: "小中学校給食費の完全無償化", amountOku: 17.5, change: 7.3 },
    { label: "公共施設の照明LED化工事", amountOku: 16.7, change: 15.0 },
    { label: "豊岡だるま駅設置事業", amountOku: 15.9, change: 7.3 },
    { label: "放課後児童クラブの充実", amountOku: 13.3, change: 1.9 },
    { label: "児童相談所の運営", amountOku: 11.9, change: "新規" },
    { label: "スマートIC周辺集客施設等整備", amountOku: 6.7, change: 5.7 },
    {
      label: "学校体育館及び給食室への空調設備設置",
      amountOku: 6.2,
      change: 0.6,
    },
    { label: "烏川かわまちづくり整備事業", amountOku: 3.8, change: 3.1 },
    { label: "小栗公ゆかりの地観光促進事業", amountOku: 1.6, change: "新規" },
    { label: "体育施設への空調設備設置", amountOku: 0.6, change: "新規" },
    { label: "出産お祝い金の交付", amountOku: 0.6, change: "新規" },
    { label: "長寿会活動等促進事業への補助", amountOku: 0.5, change: "新規" },
    { label: "学力アップ推進事業", amountOku: 0.5, change: 0.1 },
    { label: "窓口DX事業", amountOku: 0.4, change: "新規" },
    {
      label: "堤ヶ岡飛行場跡地地区まちづくり事業",
      amountOku: 0.4,
      change: "新規",
    },
    { label: "市内全小学校の早朝開門", amountOku: 0.2, change: "新規" },
  ];

/** 主な終了・縮小事業(括弧内は前年度からの減額、億円) */
export const FISCAL_2026_ENDED_OR_REDUCED_PROJECTS: readonly {
  label: string;
  change: "終了" | "縮小";
  decreaseOku: number;
}[] = [
  {
    label: "新型コロナウイルス感染症個別予防接種委託料",
    change: "縮小",
    decreaseOku: 4.0,
  },
  { label: "市街地再開発事業", change: "縮小", decreaseOku: 4.0 },
  { label: "国勢調査", change: "終了", decreaseOku: 1.9 },
  { label: "労使会館建設事業", change: "終了", decreaseOku: 0.9 },
];

export interface BudgetTrendPoint {
  label: string;
  initialBudgetYen: number;
  /** 決算(歳出)。未確定の年度は undefined */
  settlementExpenseYen?: number;
}

/**
 * 一般会計の当初予算額と決算額(歳出)の推移
 * 平成29年度〜令和6年度の決算額は同資料「一般会計の予算額、決算額の推移」。
 * 令和7年度の決算額は高崎市議会だより 令和8年第5回定例会号(決算認定)。
 */
export const GENERAL_ACCOUNT_BUDGET_TREND: readonly BudgetTrendPoint[] = [
  {
    label: "平成29年度",
    initialBudgetYen: thousand(168_310_000),
    settlementExpenseYen: thousand(159_303_638),
  },
  {
    label: "平成30年度",
    initialBudgetYen: thousand(168_870_000),
    settlementExpenseYen: thousand(161_807_106),
  },
  {
    label: "令和元年度",
    initialBudgetYen: thousand(168_140_000),
    settlementExpenseYen: thousand(164_211_551),
  },
  {
    label: "令和2年度",
    initialBudgetYen: thousand(165_520_000),
    settlementExpenseYen: thousand(201_846_531),
  },
  {
    label: "令和3年度",
    initialBudgetYen: thousand(164_920_000),
    settlementExpenseYen: thousand(176_838_917),
  },
  {
    label: "令和4年度",
    initialBudgetYen: thousand(164_020_000),
    settlementExpenseYen: thousand(172_726_017),
  },
  {
    label: "令和5年度",
    initialBudgetYen: thousand(166_150_000),
    settlementExpenseYen: thousand(179_571_207),
  },
  {
    label: "令和6年度",
    initialBudgetYen: thousand(168_290_000),
    settlementExpenseYen: thousand(177_037_888),
  },
  {
    label: "令和7年度",
    initialBudgetYen: thousand(164_700_000),
    settlementExpenseYen: 168_397_600_000,
  },
  {
    label: "令和8年度",
    initialBudgetYen: FISCAL_2026_GENERAL_ACCOUNT_TOTAL_YEN,
  },
];
