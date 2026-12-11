import "server-only";

import type { CoverageChart } from "../../shared/utils/build-coverage-history";

/** 「2026-11-15」を「11/15」にする。 */
function monthDay(date: string): string {
  const [, month, day] = date.split("-");
  return `${Number(month)}/${Number(day)}`;
}

function areaPath(
  points: CoverageChart["points"],
  upper: (point: CoverageChart["points"][number]) => number,
  lower: (point: CoverageChart["points"][number]) => number
): string {
  const top = points
    .map((point) => `${point.x},${100 - upper(point)}`)
    .join(" ");
  const bottom = [...points]
    .reverse()
    .map((point) => `${point.x},${100 - lower(point)}`)
    .join(" ");
  return `${top} ${bottom}`;
}

function linePoints(
  points: CoverageChart["points"],
  value: (point: CoverageChart["points"][number]) => number
): string {
  return points.map((point) => `${point.x},${100 - value(point)}`).join(" ");
}

/**
 * 掲載自治体数の推移を積み上げ面グラフで描く。
 * 下がみらい議会地方版、上がMUSE版で、面の上端が合計になる。
 * 目盛りと日付は HTML で置くので、横に伸ばしても文字がゆがまない。
 */
export function CoverageHistoryChart({ chart }: { chart: CoverageChart }) {
  const { points, ticks, axisMax } = chart;
  const last = points.at(-1);
  if (!last) return null;
  // 日付のラベルは最初・最後と、その間を3つに割った位置の近くだけ出す。
  const labelled = new Set(
    [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
      let nearest = 0;
      for (const [index, point] of points.entries()) {
        if (
          Math.abs(point.x - ratio * 100) <
          Math.abs(points[nearest].x - ratio * 100)
        ) {
          nearest = index;
        }
      }
      return nearest;
    })
  );

  return (
    <figure className="mt-6">
      <div className="flex gap-2">
        <div className="relative mb-9 w-10 shrink-0">
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 -translate-y-1/2 text-[11px] tabular-nums text-mirai-text-muted"
              style={{ top: `${100 - (tick / axisMax) * 100}%` }}
            >
              {tick}
            </span>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div className="relative h-44 sm:h-56 lg:h-64">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="h-full w-full"
              role="img"
              aria-label={`掲載自治体数の推移。${monthDay(points[0].date)}の${
                points[0].total
              }自治体から、${monthDay(last.date)}の${last.total}自治体まで。`}
            >
              {ticks.map((tick) => (
                <line
                  key={tick}
                  x1="0"
                  x2="100"
                  y1={100 - (tick / axisMax) * 100}
                  y2={100 - (tick / axisMax) * 100}
                  className="stroke-mirai-border"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <polygon
                points={areaPath(
                  points,
                  (point) => point.localEditionY,
                  () => 0
                )}
                className="fill-primary-accent"
              />
              <polygon
                points={areaPath(
                  points,
                  (point) => point.totalY,
                  (point) => point.localEditionY
                )}
                className="fill-topic-industry"
              />
              <polyline
                points={linePoints(points, (point) => point.localEditionY)}
                fill="none"
                className="stroke-white"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          <div className="relative mt-1 h-8">
            {points.map(
              (point, index) =>
                labelled.has(index) && (
                  <span
                    key={point.date}
                    className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-[11px] tabular-nums text-mirai-text-muted"
                    style={{
                      left: `${point.x}%`,
                      transform:
                        point.x === 0
                          ? "none"
                          : point.x === 100
                            ? "translateX(-100%)"
                            : undefined,
                    }}
                  >
                    {monthDay(point.date)}
                  </span>
                )
            )}
          </div>
        </div>
      </div>
      <figcaption className="mt-1 text-xs leading-5 text-mirai-text-muted">
        面の上端が合計の掲載自治体数です。横の間隔は日付どおりで、掲載数が変わった日だけを点にしています。
      </figcaption>
    </figure>
  );
}
