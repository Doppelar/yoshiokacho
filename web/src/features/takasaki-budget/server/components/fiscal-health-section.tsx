import {
  FISCAL_2025_FUNDS,
  FISCAL_2025_INDICATORS,
  FISCAL_2025_LOCAL_BONDS_YEN,
} from "../../shared/data/fiscal-2025-indicators";
import { formatYenInOku } from "../../shared/utils/format-yen";
import { StatTile } from "./stat-tile";

/** 財政の健全性(令和7年度決算カード) */
export function FiscalHealthSection() {
  const funds = [
    { label: "財政調整基金", amountYen: FISCAL_2025_FUNDS.fiscalAdjustmentYen },
    { label: "減債基金", amountYen: FISCAL_2025_FUNDS.debtReductionYen },
    { label: "その他の基金", amountYen: FISCAL_2025_FUNDS.otherYen },
  ];

  return (
    <section
      id="health"
      className="space-y-5 scroll-mt-24 rounded-3xl bg-white p-5 md:p-8"
    >
      <div>
        <h2 className="text-xl font-bold text-budget-ink">
          財政の健全性（令和7年度決算）
        </h2>
        <p className="mt-1 text-xs text-mirai-text-note">
          決算カード（普通会計）の主な指標
        </p>
      </div>

      <dl className="grid gap-3 sm:grid-cols-2">
        {FISCAL_2025_INDICATORS.map((indicator) => (
          <div
            key={indicator.label}
            className="rounded-2xl bg-budget-surface p-4"
          >
            <dt className="text-xs font-bold text-mirai-text-note">
              {indicator.label}
            </dt>
            <dd className="mt-1 text-xl font-bold text-budget-ink tabular-nums">
              {indicator.value}
            </dd>
            <dd className="mt-1 text-xs leading-relaxed text-mirai-text-note">
              {indicator.description}
            </dd>
          </div>
        ))}
      </dl>

      <div className="space-y-2">
        <h3 className="text-sm font-bold text-black">
          貯金（基金）と借金（地方債）
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <StatTile
            label="基金の残高"
            value={formatYenInOku(FISCAL_2025_FUNDS.totalYen)}
          />
          <StatTile
            label="地方債の残高"
            value={formatYenInOku(FISCAL_2025_LOCAL_BONDS_YEN)}
          />
        </div>
        <ul className="divide-y text-xs">
          {funds.map((fund) => (
            <li
              key={fund.label}
              className="flex items-baseline justify-between gap-3 py-2"
            >
              <span className="font-bold text-black">{fund.label}</span>
              <span className="text-mirai-text-note">
                {formatYenInOku(fund.amountYen)}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-xs leading-relaxed text-mirai-text-note">
          財政調整基金は年度ごとの収入の増減に備える貯金、減債基金は借金の返済に備える貯金。
          ここでの金額は普通会計（国の統計の基準）によるもので、「市の保有財産・市債残高」の一般会計の金額とは範囲が異なります。
        </p>
      </div>
    </section>
  );
}
