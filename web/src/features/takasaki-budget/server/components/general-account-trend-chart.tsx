import {
  TAKASAKI_GENERAL_ACCOUNT_TREND,
  TAKASAKI_GENERAL_ACCOUNT_TREND_NOTE,
} from "../../shared/data/general-account-trend";
import { formatYenInOku } from "../../shared/utils/format-yen";
import { rankGeneralAccountTrend } from "../../shared/utils/trend-chart-data";

/**
 * 一般会計 予算の推移(当初予算額 / 決算額)。
 * 2系列(当初・決算)を全年度共通の縮尺で比較する横棒グラフ。
 */
export function GeneralAccountTrendChart() {
  const ranked = rankGeneralAccountTrend(TAKASAKI_GENERAL_ACCOUNT_TREND);

  return (
    <section className="space-y-4 rounded-2xl border bg-white p-6">
      <div>
        <h2 className="text-xl font-bold text-black">一般会計 予算の推移</h2>
        <p className="mt-1 text-xs text-mirai-text-note">
          棒は当初予算額。決算額は補正予算を含めて実際に支出した額です。
        </p>
      </div>

      {/* 凡例(2系列のため表示する) */}
      <div className="flex items-center gap-4 text-xs font-bold">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-full bg-chart-1"
            aria-hidden="true"
          />
          当初予算額
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-full bg-chart-2"
            aria-hidden="true"
          />
          決算額
        </span>
      </div>

      <ul className="space-y-3">
        {ranked.map((year) => (
          <li key={year.label}>
            <p className="mb-1 text-xs font-bold text-black">{year.label}</p>

            <div className="mb-1 flex items-center gap-2">
              <div
                className="h-2.5 flex-1 rounded-full bg-muted"
                role="img"
                aria-label={`${year.label} 当初予算額 ${formatYenInOku(year.initialBudgetYen)}`}
              >
                <div
                  className="h-2.5 rounded-full bg-chart-1"
                  style={{ width: `${year.initialBudgetBarWidthPercentage}%` }}
                />
              </div>
              <span className="w-32 shrink-0 text-right text-xs text-mirai-text-note">
                当初 {formatYenInOku(year.initialBudgetYen)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div
                className="h-2.5 flex-1 rounded-full bg-muted"
                role="img"
                aria-label={
                  year.settlementYen !== undefined
                    ? `${year.label} 決算額 ${formatYenInOku(year.settlementYen)}`
                    : `${year.label} 決算額は年度途中のため未確定`
                }
              >
                {year.settlementBarWidthPercentage !== undefined && (
                  <div
                    className="h-2.5 rounded-full bg-chart-2"
                    style={{ width: `${year.settlementBarWidthPercentage}%` }}
                  />
                )}
              </div>
              <span className="w-32 shrink-0 text-right text-xs text-mirai-text-note">
                {year.settlementYen !== undefined
                  ? `決算 ${formatYenInOku(year.settlementYen)}`
                  : "決算 未確定"}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <p className="text-xs leading-relaxed text-mirai-text-note">
        {TAKASAKI_GENERAL_ACCOUNT_TREND_NOTE}
      </p>
    </section>
  );
}
