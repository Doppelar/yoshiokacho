/**
 * 高崎市 一般会計 予算の推移(当初予算額 / 決算額)
 * 出典: ユーザー提供資料(高崎市公表データに基づく集計)
 * 令和7年度決算額は高崎市議会だより(令和8年第5回定例会号)の歳出決算総額と一致を確認済み。
 */
export interface GeneralAccountYear {
  /** 例: "令和7年度" */
  label: string;
  initialBudgetYen: number;
  /** 年度途中で未確定の場合はundefined(令和8年度など) */
  settlementYen?: number;
}

export const TAKASAKI_GENERAL_ACCOUNT_TREND: readonly GeneralAccountYear[] = [
  {
    label: "平成29年度",
    initialBudgetYen: 168_310_000_000,
    settlementYen: 159_303_630_000,
  },
  {
    label: "平成30年度",
    initialBudgetYen: 168_870_000_000,
    settlementYen: 161_807_100_000,
  },
  {
    label: "令和元年度",
    initialBudgetYen: 168_140_000_000,
    settlementYen: 164_211_550_000,
  },
  {
    label: "令和2年度",
    initialBudgetYen: 165_520_000_000,
    settlementYen: 201_846_530_000,
  },
  {
    label: "令和3年度",
    initialBudgetYen: 164_920_000_000,
    settlementYen: 176_838_910_000,
  },
  {
    label: "令和4年度",
    initialBudgetYen: 164_020_000_000,
    settlementYen: 172_726_010_000,
  },
  {
    label: "令和5年度",
    initialBudgetYen: 166_150_000_000,
    settlementYen: 179_571_200_000,
  },
  {
    label: "令和6年度",
    initialBudgetYen: 168_290_000_000,
    settlementYen: 177_037_880_000,
  },
  {
    label: "令和7年度",
    initialBudgetYen: 164_700_000_000,
    settlementYen: 168_397_600_000,
  },
  {
    label: "令和8年度",
    initialBudgetYen: 175_220_000_000,
    // 決算額は年度途中のため未確定
  },
] as const;

export const TAKASAKI_GENERAL_ACCOUNT_TREND_NOTE =
  "令和2年度は、国の新型コロナウイルス感染症への対応(特別定額給付金など)の補正予算により、決算額が大きく増えています。令和8年度は年度途中のため決算額は未確定です。";
