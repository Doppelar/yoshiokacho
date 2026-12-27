import type { MunicipalBudgetData } from "@/features/municipal-budget/shared/types";
import {
  toExpenseFlow,
  toRevenueFlow,
} from "@/features/municipal-budget/shared/utils/flow-layout";
import { fundingGroupOf } from "@/features/municipal-budget/shared/utils/funding-group";
import { withOtherCategory } from "@/features/takasaki-budget/shared/utils/budget-chart-data";

/**
 * 吉岡町の予算・決算データ(資料の単位は千円または円。ここでは円で保持する)
 *
 * 出典(すべて吉岡町企画財政課の公表資料)
 * - 令和８年度 一般会計当初予算【総括】 https://www.town.yoshioka.lg.jp/chousei/pdf/de7d890cb7e67a66f35515df79cda39c_4.pdf
 * - 令和６年度 一般会計当初予算【総括】(令和5年度の当初予算額) chousei/pdf/de7d890cb7e67a66f35515df79cda39c_2.pdf
 * - 吉岡町の財政状況 令和７年度決算 chousei/pdf/d94c513da83a4a33a2ad2cde2711d739.pdf
 *   (令和3〜6年度の同資料で、各年度の歳出決算額と年度末人口を確認)
 * - 財政健全化法に基づく比率 https://www.town.yoshioka.lg.jp/chousei/zaisei/zaisei_hiritsu.html
 */
const thousand = (value: number) => value * 1_000;

export const YOSHIOKA_FISCAL_2026_GENERAL_ACCOUNT_YEN = thousand(9_453_000);

/** 令和8年度 一般会計 歳入(款別)。小さな款はまとめる */
const REVENUE = [
  { label: "町税", amountYen: thousand(3_172_292) },
  { label: "地方交付税", amountYen: thousand(1_250_000) },
  { label: "地方消費税交付金", amountYen: thousand(531_960) },
  // 地方譲与税 83,394・利子割 2,639・配当割 24,290・株式等譲渡所得割 29,973・
  // 法人事業税 42,223・ゴルフ場利用税 1,173・地方特例 67,839・交通安全対策特別 3,191
  { label: "譲与税・交付金など", amountYen: thousand(254_722) },
  { label: "国庫支出金", amountYen: thousand(2_022_517) },
  { label: "県支出金", amountYen: thousand(895_909) },
  { label: "町債", amountYen: thousand(403_700) },
  { label: "繰入金（基金の取り崩し）", amountYen: thousand(766_938) },
  // 分担金及び負担金 3,506・使用料及び手数料 50,506・財産収入 16,888・
  // 寄附金 20,650・繰越金 9,371・諸収入 54,041
  { label: "その他", amountYen: thousand(154_962) },
];

/** 令和8年度 一般会計 歳出(目的別) */
const EXPENSE = [
  { label: "民生費", amountYen: thousand(4_139_995) },
  { label: "総務費", amountYen: thousand(1_149_590) },
  { label: "土木費", amountYen: thousand(947_592) },
  { label: "衛生費", amountYen: thousand(920_147) },
  { label: "教育費", amountYen: thousand(882_608) },
  { label: "公債費", amountYen: thousand(465_700) },
  { label: "消防費", amountYen: thousand(419_534) },
  { label: "農林水産業費", amountYen: thousand(298_798) },
  // 議会費 106,950・商工費 105,904・予備費 9,690・労働費 6,431・諸支出金 51・災害復旧費 10
  { label: "その他", amountYen: thousand(229_036) },
];

export const YOSHIOKA_REVENUE_FLOW = toRevenueFlow(REVENUE, (label) =>
  label === "譲与税・交付金など" ? "general" : fundingGroupOf(label)
);
export const YOSHIOKA_EXPENSE_FLOW = toExpenseFlow(EXPENSE);

export const YOSHIOKA_BUDGET_DATA: MunicipalBudgetData = {
  name: "吉岡町",
  residentLabel: "町民",
  taxLabel: "町税",
  siteLabel: "吉岡町・令和8年度",
  fiscalYearLabel: "令和8年度",
  generalAccount: {
    currentYen: YOSHIOKA_FISCAL_2026_GENERAL_ACCOUNT_YEN,
    previousYen: thousand(9_049_000),
  },
  largestExpenseNote: "福祉・子育ての民生費（43.8%）",
  revenueFlow: YOSHIOKA_REVENUE_FLOW,
  expenseFlow: YOSHIOKA_EXPENSE_FLOW,
  flowNote:
    "繰入金のうち7.6億円は財政調整基金（町の貯金）の取り崩しです。町債（借金）は前年度の1.8億円から4.0億円に増えました。使いみちでは、土木費が前年度の4.8億円から9.5億円に増え、教育費は11.2億円から8.8億円に減っています。",
  expenseByNature: withOtherCategory(YOSHIOKA_FISCAL_2026_GENERAL_ACCOUNT_YEN, [
    { label: "扶助費（福祉の給付）", amountYen: thousand(3_047_798) },
    { label: "物件費（委託・物品など）", amountYen: thousand(1_745_787) },
    { label: "人件費", amountYen: thousand(1_528_407) },
    { label: "補助費等", amountYen: thousand(1_136_871) },
    { label: "繰出金（他の会計へ）", amountYen: thousand(895_793) },
    { label: "投資的経費（建設事業）", amountYen: thousand(555_863) },
    { label: "公債費（借金の返済）", amountYen: thousand(465_699) },
  ]),
  expenseByNatureNote:
    "人件費・扶助費・公債費は、法律や契約で支出が義務づけられ削りにくい「義務的経費」で、合わせて50.4億円（歳出の53.3%）です。その他は、投資及び出資金3,980万円、維持補修費1,656万円、積立金1,068万円など。",
  accounts: [
    {
      label: "一般会計",
      currentYen: thousand(9_453_000),
      previousYen: thousand(9_049_000),
    },
    {
      label: "国民健康保険事業特別会計",
      currentYen: thousand(1_961_598),
      previousYen: thousand(1_946_695),
    },
    {
      label: "介護保険事業特別会計",
      currentYen: thousand(1_487_821),
      previousYen: thousand(1_520_360),
    },
    {
      label: "後期高齢者医療事業特別会計",
      currentYen: thousand(348_900),
      previousYen: thousand(292_268),
    },
    {
      label: "学校給食事業特別会計",
      currentYen: thousand(145_527),
      previousYen: thousand(144_141),
    },
  ],
  accountsNote: "一般会計と特別会計の合計（水道事業・下水道事業会計を除く）。",
  population: {
    title: "吉岡町の人口",
    points: [
      { label: "令和3年度末", value: 22_161 },
      { label: "令和4年度末", value: 22_388 },
      { label: "令和5年度末", value: 22_548 },
      { label: "令和6年度末", value: 22_620 },
      { label: "令和7年度末", value: 22_798 },
    ],
    note: "各年度末（翌年3月31日現在）の人口。吉岡町「吉岡町の財政状況」（令和3〜7年度決算）の表紙より。",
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
      thousand(7_784_000),
      thousand(8_307_000),
      thousand(9_049_000),
      thousand(9_453_000),
    ],
    settlementYen: [
      10_405_340_137,
      9_246_943_384,
      8_507_438_300,
      8_106_261_084,
      8_594_234_565,
      9_436_007_117,
      undefined,
    ],
    note: "当初予算は町が公開している令和5年度から、決算額（歳出）は令和2年度から。令和2年度は国の新型コロナウイルス感染症への対応（特別定額給付金など）で決算額が大きく増えています。令和8年度は決算がまだありません。",
  },
  settlement: {
    title: "令和7年度決算（一般会計）",
    description:
      "実際に入ったお金と使ったお金。歳入97.0億円、歳出94.4億円で、繰越事業の財源を除いた実質収支は1.1億円の黒字でした。",
    revenue: withOtherCategory(9_704_957_442, [
      { label: "町税", amountYen: 3_364_322_352 },
      { label: "国庫支出金", amountYen: 2_190_719_345 },
      { label: "地方交付税", amountYen: 1_546_429_000 },
      { label: "県支出金", amountYen: 1_015_785_240 },
      { label: "地方消費税交付金", amountYen: 583_694_000 },
      { label: "町債", amountYen: 262_400_000 },
      { label: "繰越金", amountYen: 183_565_751 },
      { label: "諸収入", amountYen: 179_948_759 },
    ]),
    expense: withOtherCategory(9_436_007_117, [
      { label: "民生費", amountYen: 4_183_203_615 },
      { label: "総務費", amountYen: 1_356_970_336 },
      { label: "教育費", amountYen: 1_128_387_837 },
      { label: "衛生費", amountYen: 817_838_099 },
      { label: "公債費", amountYen: 476_684_727 },
      { label: "土木費", amountYen: 459_005_150 },
      { label: "消防費", amountYen: 396_433_130 },
      { label: "農林水産業費", amountYen: 362_363_546 },
    ]),
    note: "吉岡町「吉岡町の財政状況 令和７年度決算」より。",
  },
  health: {
    title: "財政の健全性（令和7年度決算）",
    description: "財政健全化法に基づく健全化判断比率",
    indicators: [
      {
        label: "実質赤字比率・連結実質赤字比率",
        value: "赤字なし",
        description:
          "一般会計など（連結はすべての会計）で赤字が出ていないかの指標。吉岡町はどちらも赤字がありません。",
      },
      {
        label: "実質公債費比率",
        value: "5.4%",
        description:
          "収入の規模に対する借金返済の重さ。前年度の6.0%から下がりました。25%以上になると財政健全化計画が必要になる（早期健全化基準）。",
      },
      {
        label: "将来負担比率",
        value: "なし",
        description:
          "将来支払う必要がある借金などが、貯金や見込まれる収入で賄える状態のため、比率は算出されません（「－」と公表）。市町村の早期健全化基準は350%。",
      },
    ],
  },
  savingsAndDebt: {
    title: "貯金（基金）と借金（町債）",
    description: "令和7年度末の残高",
    tiles: [
      {
        label: "財政調整基金",
        amountYen: 1_778_539_685,
        note: "年度ごとの収入の増減に備える貯金",
      },
      {
        label: "基金の合計",
        amountYen: 2_480_768_285,
        note: "国民健康保険・介護保険の基金を含む",
      },
      {
        label: "町債の残高（一般会計）",
        amountYen: 4_480_195_506,
        note: "町民1人あたり19万6,517円",
      },
      {
        label: "町債の残高（全会計）",
        amountYen: 7_278_895_466,
        note: "水道事業・下水道事業会計を含む",
      },
    ],
    debtTrend: {
      title: "町債の残高（一般会計）の推移",
      categories: [
        "平成28年度",
        "平成29年度",
        "平成30年度",
        "令和元年度",
        "令和2年度",
        "令和3年度",
        "令和4年度",
        "令和5年度",
        "令和6年度",
        "令和7年度",
      ],
      valuesYen: [
        thousand(4_923_727),
        thousand(4_350_041),
        thousand(4_472_503),
        thousand(4_622_593),
        thousand(5_047_656),
        thousand(5_426_047),
        thousand(5_247_945),
        thousand(4_992_034),
        thousand(4_673_225),
        thousand(4_480_194),
      ],
    },
    note: "町債の残高（一般会計）のうち19.2億円は臨時財政対策債などで、国の地方交付税の不足を補うために借りたもの（返済額は後年度の地方交付税で措置されます）。各年度末の残高。",
  },
  sources: [
    {
      label: "令和８年度 一般会計当初予算【総括】（吉岡町）",
      href: "https://www.town.yoshioka.lg.jp/chousei/pdf/de7d890cb7e67a66f35515df79cda39c_4.pdf",
    },
    {
      label: "吉岡町の財政状況 令和７年度決算（吉岡町）",
      href: "https://www.town.yoshioka.lg.jp/chousei/pdf/d94c513da83a4a33a2ad2cde2711d739.pdf",
    },
    {
      label: "当初予算（吉岡町）",
      href: "https://www.town.yoshioka.lg.jp/chousei/zaisei/tousyo_yosan.html",
    },
    {
      label: "財政事情の公表（吉岡町）",
      href: "https://www.town.yoshioka.lg.jp/chousei/zaisei/zaisei_kohyo.html",
    },
    {
      label: "財政健全化法に基づく比率（吉岡町）",
      href: "https://www.town.yoshioka.lg.jp/chousei/zaisei/zaisei_hiritsu.html",
    },
  ],
  disclaimer:
    "このページの金額・人口は、吉岡町が公表している一般会計当初予算の総括、吉岡町の財政状況（決算）、財政健全化法に基づく比率をもとに作成しています。表示では億円・万円に丸めています。1人あたりの金額と前年度からの増減率は、このサイトによる計算です。本サイトは吉岡町・吉岡町議会・チームみらいの公式サイトではありません。正確な数値は吉岡町の公式資料でご確認ください。",
};
