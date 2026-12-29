import "server-only";
import Link from "next/link";
import { countQuotationProhibited } from "@/features/region-map/shared/utils/publication-restrictions";
import { routes } from "@/lib/routes";
import { MUNICIPALITY_COVERAGE_REGIONS } from "../../shared/municipality-coverage-regions";
import {
  calculateMunicipalityCoverage,
  MUNICIPALITY_TOTAL_SOURCE,
} from "../../shared/utils/calculate-municipality-coverage";
import { CompletedPrefectures } from "./completed-prefectures";
import { RestrictedMunicipalities } from "./restricted-municipalities";

export function MunicipalityCoverage() {
  const { published, total, percentage } = calculateMunicipalityCoverage(
    MUNICIPALITY_COVERAGE_REGIONS
  );

  return (
    <section
      aria-label="全国の自治体掲載状況"
      className="mb-8 rounded-2xl border border-primary-accent bg-white p-5 md:p-6"
    >
      <Link
        href={routes.municipalityCoverageHistory()}
        aria-label="掲載自治体数の推移を見る"
        className="block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-accent hover:opacity-80"
      >
        <p className="text-sm font-bold text-primary-accent">
          みらい議会の全国掲載状況
        </p>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <p className="font-bold">
            <span className="text-4xl tabular-nums">
              {published.toLocaleString("ja-JP")}
            </span>
            <span className="ml-2 text-base text-muted-foreground">
              / {total.toLocaleString("ja-JP")} 自治体を掲載
            </span>
          </p>
          <p className="text-2xl font-bold tabular-nums text-primary-accent">
            {percentage.toFixed(1)}％
          </p>
        </div>
        <div
          role="progressbar"
          aria-label="全国の自治体掲載率"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={published}
          className="mt-3 h-3 overflow-hidden rounded-full bg-mirai-brand-mint"
        >
          <div
            className="h-full rounded-full bg-primary-accent"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="mt-3 text-sm font-bold text-primary-accent underline underline-offset-2">
          掲載自治体数の推移を見る
        </p>
      </Link>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        公開リンクのある市区町村を集計。東京23区を含みます。議会の資料の無断引用を禁止している
        {countQuotationProhibited()}自治体は掲載せず、分母からも除いています。
        <a
          href={MUNICIPALITY_TOTAL_SOURCE}
          className="ml-1 underline underline-offset-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          全国数の出典：総務省統計局（2025年国勢調査）
        </a>
      </p>
      <CompletedPrefectures />
      <RestrictedMunicipalities />
    </section>
  );
}
