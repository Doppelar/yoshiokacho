import { FISCAL_2025_SETTLEMENT_CARD_URL } from "../../shared/data/fiscal-2025-indicators";
import { FISCAL_2026_INITIAL_BUDGET_SOURCE_URL } from "../../shared/data/fiscal-2026-initial-budget";

const SOURCES = [
  {
    label:
      "令和８年度（２０２６年度）当初予算の概要及び主要事業（高崎市財政課）",
    href: FISCAL_2026_INITIAL_BUDGET_SOURCE_URL,
  },
  {
    label: "令和7年度 決算状況（決算カード）（高崎市財政課）",
    href: FISCAL_2025_SETTLEMENT_CARD_URL,
  },
];

export function TakasakiBudgetDisclaimer() {
  return (
    <div className="space-y-3 pb-6">
      <h2 className="text-sm font-bold text-black">このページについて</h2>
      <p className="text-xs leading-relaxed text-mirai-text-note">
        このページの金額・人口は、高崎市財政課が公表している令和8年度当初予算の概要・令和7年度決算カード、高崎市議会だより「令和8年第5回定例会号」に掲載された
        令和7年度決算の認定(議案第92号・93号)、令和8年度上半期(4月〜9月末)予算の執行状況、
        および過去の一般質問での執行部答弁(住民基本台帳人口)をもとに作成しています。
        掲載資料は万円未満を四捨五入しているため、内訳の合計と全体の金額が一致しない場合があります。
        本サイトは高崎市・高崎市議会・チームみらいの公式サイトではありません。
        正確な数値は高崎市の公式資料でご確認ください。
      </p>
      <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-mirai-text-note">
        {SOURCES.map((source) => (
          <li key={source.href}>
            <a
              href={source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:opacity-80"
            >
              {source.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-xs leading-relaxed text-mirai-text-note">
        問い合わせ先(高崎市): 高崎市役所 027-321-1111 / 財政課 027-321-1214
      </p>
    </div>
  );
}
