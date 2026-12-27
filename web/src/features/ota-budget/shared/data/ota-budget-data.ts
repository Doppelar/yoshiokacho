import type { MunicipalBudgetData } from "@/features/municipal-budget/shared/types";
import {
  toExpenseFlow,
  toRevenueFlow,
} from "@/features/municipal-budget/shared/utils/flow-layout";
import { fundingGroupOf } from "@/features/municipal-budget/shared/utils/funding-group";
import { withOtherCategory } from "@/features/takasaki-budget/shared/utils/budget-chart-data";

/**
 * 太田市の予算・決算データ(資料の単位は千円。ここでは円に換算して保持する)
 *
 * 出典(すべて太田市財政課・企画政策課の公表資料)
 * - 令和８年度 太田市当初予算(案)の概要 https://www.city.ota.gunma.jp/uploaded/attachment/37688.pdf
 *   (議決後の令和8年度当初予算書 attachment/38660.pdf と総額・款別の額が同じことを確認)
 * - 令和7年度当初予算(案)の概要 attachment/29715.pdf、令和6年度 attachment/21444.pdf(前年度の当初予算額)
 * - 令和7年度決算 決算概要 attachment/43183.pdf、決算カード attachment/43186.pdf、
 *   健全化判断比率等 attachment/43185.pdf
 * - 令和3〜6年度 決算概要 attachment/6982.pdf・19249.pdf・26303.pdf・35016.pdf(歳出決算額)
 * - 年別の人口推移(毎年3月31日現在の住民基本台帳人口) https://www.city.ota.gunma.jp/page/1661.html
 */
const thousand = (value: number) => value * 1_000;

export const OTA_FISCAL_2026_GENERAL_ACCOUNT_YEN = thousand(98_000_000);

/** 令和8年度 一般会計 歳入(款別)。小さな款はまとめる */
const REVENUE = [
  { label: "市税", amountYen: thousand(42_683_508) },
  { label: "地方消費税交付金", amountYen: thousand(6_480_000) },
  // 地方譲与税 804,636・利子割 55,000・配当割 270,000・株式等譲渡所得割 259,000・
  // 法人事業税 760,000・ゴルフ場利用税 30,897・環境性能割 20,000・地方特例 396,001・
  // 交通安全対策特別 40,000・地方交付税 300,000
  { label: "交付税・交付金など", amountYen: thousand(2_935_534) },
  { label: "国庫支出金", amountYen: thousand(19_011_113) },
  { label: "県支出金", amountYen: thousand(9_035_194) },
  { label: "市債", amountYen: thousand(4_356_300) },
  { label: "繰入金（基金の取り崩し）", amountYen: thousand(8_371_225) },
  { label: "諸収入", amountYen: thousand(2_127_792) },
  // 分担金及び負担金 927,269・使用料及び手数料 1,456,218・財産収入 204,843・
  // 寄附金 311,004・繰越金 100,000
  { label: "その他", amountYen: thousand(2_999_334) },
];

/** 令和8年度 一般会計 歳出(目的別) */
const EXPENSE = [
  { label: "民生費", amountYen: thousand(42_004_738) },
  { label: "総務費", amountYen: thousand(12_226_551) },
  { label: "教育費", amountYen: thousand(11_327_961) },
  { label: "土木費", amountYen: thousand(10_410_488) },
  { label: "衛生費", amountYen: thousand(7_170_023) },
  { label: "公債費", amountYen: thousand(5_827_097) },
  { label: "消防費", amountYen: thousand(4_415_615) },
  { label: "農林水産業費", amountYen: thousand(2_027_320) },
  { label: "商工費", amountYen: thousand(1_948_066) },
  // 議会費 465,312・労働費 76,827・予備費 100,000・災害復旧費 1・諸支出金 1
  { label: "その他", amountYen: thousand(642_141) },
];

export const OTA_REVENUE_FLOW = toRevenueFlow(REVENUE, (label) =>
  label === "交付税・交付金など" ? "general" : fundingGroupOf(label)
);
export const OTA_EXPENSE_FLOW = toExpenseFlow(EXPENSE);

export const OTA_BUDGET_DATA: MunicipalBudgetData = {
  name: "太田市",
  residentLabel: "市民",
  taxLabel: "市税",
  siteLabel: "太田市・令和8年度",
  fiscalYearLabel: "令和8年度",
  generalAccount: {
    currentYen: OTA_FISCAL_2026_GENERAL_ACCOUNT_YEN,
    previousYen: thousand(99_800_000),
  },
  largestExpenseNote: "福祉・子育ての民生費（42.9%）",
  revenueFlow: OTA_REVENUE_FLOW,
  expenseFlow: OTA_EXPENSE_FLOW,
  flowNote:
    "太田市は令和7年度の税収の状況から普通交付税が交付されない「不交付団体」となる見込みで、普通交付税はゼロで計上されています。繰入金のうち78億円は財政調整基金（市の貯金）の取り崩しです。交付税・交付金などは、地方交付税3億円（普通交付税はゼロ）、地方譲与税8億円、法人事業税交付金7.6億円などの合計です。",
  expenseByNature: withOtherCategory(OTA_FISCAL_2026_GENERAL_ACCOUNT_YEN, [
    { label: "扶助費（福祉の給付）", amountYen: thousand(28_111_043) },
    { label: "人件費", amountYen: thousand(17_086_384) },
    { label: "物件費（委託・物品など）", amountYen: thousand(16_615_759) },
    { label: "投資的経費（建設事業）", amountYen: thousand(11_185_255) },
    { label: "補助費等", amountYen: thousand(10_135_341) },
    { label: "繰出金（他の会計へ）", amountYen: thousand(7_327_268) },
    { label: "公債費（借金の返済）", amountYen: thousand(5_827_097) },
  ]),
  expenseByNatureNote:
    "人件費・扶助費・公債費は、法律や契約で支出が義務づけられ削りにくい「義務的経費」で、合わせて510億円（歳出の52.1%）です。その他は、貸付金10億円、維持補修費5億円など。",
  accounts: [
    {
      label: "一般会計",
      currentYen: thousand(98_000_000),
      previousYen: thousand(99_800_000),
    },
    {
      label: "国民健康保険特別会計",
      currentYen: thousand(19_575_668),
      previousYen: thousand(19_530_453),
    },
    {
      label: "介護保険特別会計",
      currentYen: thousand(18_478_000),
      previousYen: thousand(18_201_513),
    },
    {
      label: "下水道事業等会計",
      currentYen: thousand(7_279_566),
      previousYen: thousand(7_297_029),
    },
    {
      label: "後期高齢者医療特別会計",
      currentYen: thousand(4_140_000),
      previousYen: thousand(3_552_038),
    },
    {
      label: "太陽光発電事業特別会計",
      currentYen: thousand(253_217),
      previousYen: thousand(250_674),
    },
    {
      label: "八王子山墓園特別会計",
      currentYen: thousand(87_832),
      previousYen: thousand(91_863),
    },
  ],
  accountsNote: "一般会計・特別会計・下水道事業等会計の合計。",
  population: {
    title: "太田市の人口",
    points: [
      { label: "平成30年度末", value: 224_271 },
      { label: "令和元年度末", value: 224_497 },
      { label: "令和2年度末", value: 224_001 },
      { label: "令和3年度末", value: 222_562 },
      { label: "令和4年度末", value: 222_196 },
      { label: "令和5年度末", value: 222_349 },
      { label: "令和6年度末", value: 222_763 },
      { label: "令和7年度末", value: 222_049 },
    ],
    note: "住民基本台帳人口（各年度末＝翌年3月31日現在、外国人を含む）。太田市「年別の人口推移」より。令和7年度末の人口のうち外国人は16,978人。",
  },
  trend: {
    categories: [
      "令和2年度",
      "令和3年度",
      "令和4年度",
      "令和5年度",
      "令和6年度",
      "令和7年度",
      "令和8年度",
    ],
    initialYen: [
      undefined,
      undefined,
      undefined,
      thousand(89_400_000),
      thousand(90_900_000),
      thousand(99_800_000),
      thousand(98_000_000),
    ],
    settlementYen: [
      thousand(108_851_189),
      thousand(88_932_866),
      thousand(88_597_431),
      thousand(90_845_688),
      thousand(96_784_314),
      thousand(97_126_009),
      undefined,
    ],
    note: "当初予算は令和5年度から、決算額（歳出）は令和2年度から。令和2年度は国の新型コロナウイルス感染症への対応（特別定額給付金など）で決算額が大きく増えています。令和8年度は決算がまだありません。",
  },
  settlement: {
    title: "令和7年度決算（一般会計）",
    description:
      "実際に入ったお金と使ったお金。歳入1,023.7億円、歳出971.3億円で、繰越事業の財源を除いた実質収支は23.4億円の黒字でした。",
    revenue: withOtherCategory(thousand(102_366_686), [
      { label: "市税", amountYen: thousand(46_101_854) },
      { label: "国庫支出金", amountYen: thousand(20_358_698) },
      { label: "県支出金", amountYen: thousand(8_844_398) },
      { label: "地方消費税交付金", amountYen: thousand(6_713_644) },
      { label: "諸収入", amountYen: thousand(4_355_075) },
      { label: "市債", amountYen: thousand(3_946_000) },
      { label: "繰入金", amountYen: thousand(3_625_993) },
    ]),
    expense: withOtherCategory(thousand(97_126_009), [
      { label: "民生費", amountYen: thousand(42_370_083) },
      { label: "教育費", amountYen: thousand(12_172_489) },
      { label: "総務費", amountYen: thousand(11_248_686) },
      { label: "土木費", amountYen: thousand(7_596_859) },
      { label: "衛生費", amountYen: thousand(6_957_391) },
      { label: "公債費", amountYen: thousand(5_989_357) },
      { label: "商工費", amountYen: thousand(4_632_454) },
      { label: "消防費", amountYen: thousand(3_897_812) },
    ]),
    note: "太田市「令和7年度決算の概要」より。実質収支のうち22億円は条例に基づき財政調整基金に積み立てています。",
  },
  health: {
    title: "財政の健全性（令和7年度決算）",
    description: "決算カード（普通会計）と健全化判断比率",
    indicators: [
      {
        label: "財政力指数",
        value: "0.982",
        description:
          "必要な行政経費を自前の税収などでどれだけまかなえるかの目安。1に近いほど財源に余裕がある。",
      },
      {
        label: "経常収支比率",
        value: "90.3%",
        description:
          "毎年決まって入るお金のうち、人件費・扶助費・借金返済など毎年決まって出ていくお金に使われる割合。高いほど自由に使えるお金が少ない。",
      },
      {
        label: "実質公債費比率",
        value: "4.4%",
        description:
          "収入の規模に対する借金返済の重さ。25%以上になると財政健全化計画が必要になる（早期健全化基準）。",
      },
      {
        label: "将来負担比率",
        value: "31.0%",
        description:
          "将来支払う必要がある借金などの、収入の規模に対する割合。市町村の早期健全化基準は350%。",
      },
    ],
  },
  savingsAndDebt: {
    title: "貯金（基金）と借金（地方債）",
    description: "令和7年度末の残高（決算カード・普通会計）",
    tiles: [
      {
        label: "財政調整基金",
        amountYen: thousand(15_369_056),
        note: "年度ごとの収入の増減に備える貯金",
      },
      {
        label: "減債基金",
        amountYen: thousand(1_154_445),
        note: "借金の返済に備える貯金",
      },
      {
        label: "地方債の残高",
        amountYen: thousand(52_243_502),
        note: "普通会計の借金の残高",
      },
      {
        label: "その他の基金",
        amountYen: thousand(467_008),
        note: "特定の目的のための貯金（決算カードの「その他」）",
      },
    ],
    note: "令和8年度の当初予算では財政調整基金から78億円を取り崩す予定で、当初予算資料では令和8年度末の財政調整基金の残高を43.8億円と見込んでいます（年度途中の補正予算などで変わります）。",
  },
  sources: [
    {
      label: "令和８年度 太田市当初予算（案）の概要（太田市財政課）",
      href: "https://www.city.ota.gunma.jp/uploaded/attachment/37688.pdf",
    },
    {
      label: "令和7年度決算 決算概要（太田市財政課）",
      href: "https://www.city.ota.gunma.jp/uploaded/attachment/43183.pdf",
    },
    {
      label: "令和7年度決算 決算カード（太田市財政課）",
      href: "https://www.city.ota.gunma.jp/uploaded/attachment/43186.pdf",
    },
    {
      label: "令和7年度決算に基づく健全化判断比率等（太田市財政課）",
      href: "https://www.city.ota.gunma.jp/uploaded/attachment/43185.pdf",
    },
    {
      label: "予算・決算の一覧（太田市）",
      href: "https://www.city.ota.gunma.jp/life/6/40/177/",
    },
    {
      label: "年別の人口推移（太田市企画政策課）",
      href: "https://www.city.ota.gunma.jp/page/1661.html",
    },
  ],
  disclaimer:
    "このページの金額・人口は、太田市が公表している当初予算の概要・決算概要・決算カード・健全化判断比率、年別の人口推移をもとに作成しています。資料の単位は千円で、表示では億円・万円に丸めています。1人あたりの金額と前年度からの増減率は、このサイトによる計算です。本サイトは太田市・太田市議会・チームみらいの公式サイトではありません。正確な数値は太田市の公式資料でご確認ください。",
};
