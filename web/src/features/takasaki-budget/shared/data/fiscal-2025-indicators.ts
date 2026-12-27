/**
 * 令和7年度 決算カード(普通会計)
 * 出典: 高崎市「令和7年度 決算状況（決算カード）」(財政課)
 * https://www.city.takasaki.gunma.jp/uploaded/attachment/43930.pdf
 * 資料の単位は千円。ここでは円に換算して保持する。
 */
export const FISCAL_2025_SETTLEMENT_CARD_URL =
  "https://www.city.takasaki.gunma.jp/uploaded/attachment/43930.pdf";

export interface FiscalIndicator {
  label: string;
  value: string;
  description: string;
}

export const FISCAL_2025_INDICATORS: readonly FiscalIndicator[] = [
  {
    label: "財政力指数",
    value: "0.801",
    description:
      "必要な行政経費を自前の税収などでどれだけまかなえるかの目安。1に近いほど財源に余裕がある。",
  },
  {
    label: "経常収支比率",
    value: "95.1%",
    description:
      "毎年決まって入るお金のうち、人件費・扶助費・借金返済など毎年決まって出ていくお金に使われる割合。高いほど自由に使えるお金が少ない。",
  },
  {
    label: "実質公債費比率",
    value: "4.0%",
    description:
      "収入の規模に対する借金返済の重さ。25%以上になると、法律に基づく財政健全化計画が必要になる（早期健全化基準）。",
  },
  {
    label: "将来負担比率",
    value: "37.2%",
    description:
      "将来支払う必要がある借金などの、収入の規模に対する割合。市町村の早期健全化基準は350%。",
  },
];

const thousand = (value: number) => value * 1_000;

/** 地方債現在高(普通会計) */
export const FISCAL_2025_LOCAL_BONDS_YEN = thousand(135_942_315);

/** 積立金(基金)現在高の内訳 */
export const FISCAL_2025_FUNDS = {
  totalYen: thousand(16_174_230),
  fiscalAdjustmentYen: thousand(5_854_752),
  debtReductionYen: thousand(5_650_325),
  otherYen: thousand(4_669_153),
};

/** 職員数(令和8年4月1日現在、一般職員・教育公務員の合計) */
export const FISCAL_2025_STAFF_COUNT = 2_212;
