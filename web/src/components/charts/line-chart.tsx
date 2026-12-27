import {
  niceTicks,
  positionPercent,
  shortFiscalYearLabel,
} from "@/lib/charts/chart-scale";
import { ChartDataTable } from "./chart-data-table";
import { ChartLegend } from "./chart-legend";

export interface LineSeries {
  name: string;
  /** 線の色(例: stroke-budget-general) */
  strokeClassName: string;
  /** 点と凡例の色(例: bg-budget-general) */
  colorClassName: string;
  /** categories と同じ順。値がない年度は undefined(線はそこで止まる) */
  values: readonly (number | undefined)[];
}

interface LineChartProps {
  /** 例: "平成29年度"。軸には「H29」のように短くして表示する */
  categories: readonly string[];
  series: readonly LineSeries[];
  formatValue: (value: number) => string;
  formatTick: (value: number) => string;
  ariaLabel: string;
}

/**
 * 年ごとの推移を折れ線で示す。縦軸は値の範囲に合わせる(0から始めない)ため、
 * 目盛りの数値を必ず表示する。線が1本で点が少ないときだけ各点に値を添え
 * (線が複数だとラベルが重なるため)、全数値は下の表と点のツールチップで確認できる。
 */
export function LineChart({
  categories,
  series,
  formatValue,
  formatTick,
  ariaLabel,
}: LineChartProps) {
  const values = series.flatMap((s) =>
    s.values.filter((v): v is number => v !== undefined)
  );
  const ticks = niceTicks(Math.min(...values), Math.max(...values), 4);
  const low = ticks[0] ?? 0;
  const high = ticks.at(-1) ?? 1;
  const labelAll = series.length === 1 && categories.length <= 6;
  const xOf = (index: number) => ((index + 0.5) / categories.length) * 100;

  const lines = series.map((s) => {
    const points = s.values.flatMap((value, index) =>
      value === undefined
        ? []
        : [
            {
              category: categories[index],
              value,
              x: xOf(index),
              y: positionPercent(value, low, high),
            },
          ]
    );
    return { ...s, points };
  });

  return (
    <figure className="space-y-3">
      {series.length > 1 && <ChartLegend items={series} />}
      <div role="img" aria-label={ariaLabel}>
        <div className="flex gap-2">
          <div className="relative mt-6 h-52 w-14 shrink-0 text-[11px] text-mirai-text-note">
            {ticks.map((tick) => (
              <span
                key={tick}
                className="absolute right-0 translate-y-1/2 tabular-nums"
                style={{ bottom: `${positionPercent(tick, low, high)}%` }}
              >
                {formatTick(tick)}
              </span>
            ))}
          </div>
          <div className="relative mt-6 h-52 flex-1">
            {ticks.map((tick) => (
              <div
                key={tick}
                aria-hidden="true"
                className="absolute inset-x-0 border-t border-border"
                style={{ bottom: `${positionPercent(tick, low, high)}%` }}
              />
            ))}
            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full overflow-visible"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {lines.map((line) => (
                <polyline
                  key={line.name}
                  className={line.strokeClassName}
                  fill="none"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  points={line.points
                    .map((p) => `${p.x},${100 - p.y}`)
                    .join(" ")}
                />
              ))}
            </svg>
            {lines.map((line) =>
              line.points.map((p) => (
                <div
                  key={`${line.name}-${p.category}`}
                  className="absolute -translate-x-1/2 translate-y-1/2"
                  style={{ left: `${p.x}%`, bottom: `${p.y}%` }}
                  title={`${p.category} ${line.name} ${formatValue(p.value)}`}
                >
                  <span
                    className={`block size-2.5 rounded-full ring-2 ring-white ${line.colorClassName}`}
                  />
                  {labelAll && (
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold text-black tabular-nums">
                      {formatValue(p.value)}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
        <div className="mt-1 flex gap-2">
          <div className="w-14 shrink-0" />
          <div className="flex flex-1">
            {categories.map((category) => (
              <span
                key={category}
                className="flex-1 text-center text-[11px] text-mirai-text-note"
              >
                {shortFiscalYearLabel(category)}
              </span>
            ))}
          </div>
        </div>
      </div>
      <ChartDataTable
        columns={series.map((s) => s.name)}
        rows={categories.map((category, index) => ({
          label: category,
          cells: series.map((s) => {
            const value = s.values[index];
            return value === undefined ? "—" : formatValue(value);
          }),
        }))}
      />
    </figure>
  );
}
