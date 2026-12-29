import "server-only";

import Link from "next/link";
import { countQuotationProhibited } from "@/features/region-map/shared/utils/publication-restrictions";
import { routes } from "@/lib/routes";
import { formatJapanIsoDate } from "@/lib/utils/date";
import { MUNICIPALITY_COVERAGE_HISTORY } from "../../shared/municipality-coverage-history";
import { MUNICIPALITY_COVERAGE_REGIONS } from "../../shared/municipality-coverage-regions";
import {
  buildCoverageChart,
  countCoverageByKind,
  countMuseOverlap,
  coverageSpanInDays,
  withCurrentPoint,
} from "../../shared/utils/build-coverage-history";
import {
  COVERAGE_MUNICIPALITY_TOTAL,
  MUNICIPALITY_TOTAL_SOURCE,
  NATIONAL_MUNICIPALITY_TOTAL,
} from "../../shared/utils/calculate-municipality-coverage";
import { CoverageHistoryChart } from "./coverage-history-chart";

function formatMonthDay(date: string): string {
  const [, month, day] = date.split("-");
  return `${Number(month)}月${Number(day)}日`;
}

export function CoverageHistoryBoard() {
  const current = countCoverageByKind(MUNICIPALITY_COVERAGE_REGIONS);
  const museOverlap = countMuseOverlap(MUNICIPALITY_COVERAGE_REGIONS);
  const history = withCurrentPoint(
    MUNICIPALITY_COVERAGE_HISTORY,
    current,
    formatJapanIsoDate(new Date())
  );
  const chart = buildCoverageChart(history);
  const first = chart.points[0];
  const last = chart.points[chart.points.length - 1];
  const days = coverageSpanInDays(history);
  const percentage = (current.total / COVERAGE_MUNICIPALITY_TOTAL) * 100;

  const summary = [
    {
      label: "合計",
      value: current.total,
      description: "公開リンクのある市区町村（1自治体につき1件）",
      swatch: null,
    },
    {
      label: "MUSE版",
      value: current.muse,
      description: "muse.ai で公開",
      swatch: "bg-topic-industry",
    },
    {
      label: "みらい議会地方版",
      value: current.localEdition,
      description: "このサイト内のページ・有志の方のサイト",
      swatch: "bg-primary-accent",
    },
  ] as const;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 md:pt-12 lg:px-8">
      <div className="mb-8 space-y-3">
        <Link
          href={routes.japanMap()}
          className="text-sm font-bold text-primary-accent underline underline-offset-2"
        >
          みらい議会 全国版（全国の都道府県）を見る
        </Link>
        <h1 className="text-3xl font-bold leading-tight">掲載自治体数の推移</h1>
        <p className="text-base leading-7 text-mirai-text">
          みらい議会を公開している市区町村が、どのように増えてきたかの記録です。
          {formatMonthDay(first.date)}の{first.total}自治体から、
          {formatMonthDay(last.date)}の{last.total}自治体まで
          {days > 0 && `（${days}日間）`}。
          {`全国${NATIONAL_MUNICIPALITY_TOTAL.toLocaleString("ja-JP")}自治体から無断引用禁止の${countQuotationProhibited()}自治体を除いた${COVERAGE_MUNICIPALITY_TOTAL.toLocaleString("ja-JP")}自治体のうち`}
          {percentage.toFixed(1)}％です。
        </p>
      </div>

      <section
        aria-label="今の掲載数"
        className="rounded-2xl border border-primary-accent bg-white p-5 md:p-6"
      >
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {summary.map((item) => (
            <div key={item.label}>
              <dt className="flex items-center gap-2 text-sm font-bold text-mirai-text-secondary">
                {item.swatch && (
                  <span
                    aria-hidden="true"
                    className={`inline-block h-3 w-3 rounded-sm ${item.swatch}`}
                  />
                )}
                {item.label}
              </dt>
              <dd className="mt-1 text-3xl font-bold tabular-nums">
                {item.value.toLocaleString("ja-JP")}
                <span className="ml-1 text-sm font-normal text-muted-foreground">
                  自治体
                </span>
              </dd>
              <p className="text-xs leading-5 text-mirai-text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </dl>
        <CoverageHistoryChart chart={chart} />
      </section>

      <section aria-labelledby="coverage-history-table" className="mt-10">
        <h2 id="coverage-history-table" className="mb-3 text-lg font-bold">
          掲載数が変わった日
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-mirai-border bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-mirai-border text-left">
                <th scope="col" className="px-4 py-2 font-bold">
                  日付
                </th>
                <th scope="col" className="px-4 py-2 text-right font-bold">
                  MUSE版
                </th>
                <th scope="col" className="px-4 py-2 text-right font-bold">
                  みらい議会地方版
                </th>
                <th scope="col" className="px-4 py-2 text-right font-bold">
                  合計
                </th>
              </tr>
            </thead>
            <tbody>
              {[...chart.points].reverse().map((point) => (
                <tr
                  key={point.date}
                  className="border-b border-mirai-border last:border-b-0"
                >
                  <th
                    scope="row"
                    className="px-4 py-2 text-left font-normal tabular-nums"
                  >
                    {point.date}
                  </th>
                  <td className="px-4 py-2 text-right tabular-nums">
                    {point.muse.toLocaleString("ja-JP")}
                  </td>
                  <td className="px-4 py-2 text-right tabular-nums">
                    {point.localEdition.toLocaleString("ja-JP")}
                  </td>
                  <td className="px-4 py-2 text-right font-bold tabular-nums">
                    {point.total.toLocaleString("ja-JP")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 space-y-2 text-xs leading-6 text-mirai-text-muted">
        <h2 className="text-sm font-bold text-mirai-text-secondary">
          数え方について
        </h2>
        <p>
          公開リンクのある市区町村を1自治体として数えます（東京23区を含む）。同じ市について複数のサイトがある場合も、自治体の数は1つです。
        </p>
        <p>
          「MUSE版」は muse.ai
          で公開されているもの、「みらい議会地方版」はこのサイト内のページと、有志の方が用意されたサイトです。
        </p>
        <p>
          両方ある市区町村（現在{museOverlap}
          自治体）は、みらい議会地方版として1回だけ数えます。
        </p>
        <p>
          記録はこのリポジトリの production
          ブランチの履歴から数え直したもので、掲載数が変わった日だけを載せています。
          <a
            href={MUNICIPALITY_TOTAL_SOURCE}
            className="ml-1 underline underline-offset-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            全国数の出典：総務省統計局（2025年国勢調査）
          </a>
        </p>
      </section>
    </div>
  );
}
