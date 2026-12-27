import "server-only";

import type { Route } from "next";
import { LineChart } from "@/components/charts/line-chart";
import { BudgetBarList } from "@/features/takasaki-budget/server/components/budget-bar-list";
import { formatYenInOku } from "@/features/takasaki-budget/shared/utils/format-yen";
import { formatOkuTick } from "@/lib/charts/chart-scale";
import type { MunicipalBudgetData } from "../../shared/types";
import {
  changeRatePercent,
  formatChangeRate,
  formatOkuParts,
  formatOkuShort,
  perCapitaManParts,
} from "../../shared/utils/budget-format";
import { BudgetCard, BudgetDetails } from "./budget-card";
import { BudgetFlowChart } from "./budget-flow-chart";
import { BudgetHero } from "./budget-hero";
import { BudgetPageShell } from "./budget-page-shell";
import { BudgetSectionNav } from "./budget-section-nav";
import { KpiTile } from "./kpi-tile";

const SECTIONS = [
  { id: "flow", label: "お金の流れ" },
  { id: "trend", label: "予算の推移" },
  { id: "population", label: "人口" },
  { id: "settlement", label: "決算" },
  { id: "health", label: "財政の健全性" },
  { id: "savings", label: "貯金と借金" },
] as const;

const formatPeople = (value: number) => `${value.toLocaleString("ja-JP")}人`;

interface MunicipalBudgetPageProps {
  data: MunicipalBudgetData;
  backHref: Route;
  backLabel: string;
}

/** 市町村の「予算まるわかり」ページ。データを差し替えて各市町村で使う */
export function MunicipalBudgetPage({
  data,
  backHref,
  backLabel,
}: MunicipalBudgetPageProps) {
  const { generalAccount } = data;
  const general = formatOkuParts(generalAccount.currentYen);
  const generalRate = changeRatePercent(
    generalAccount.currentYen,
    generalAccount.previousYen
  );
  const diff = formatOkuParts(
    Math.abs(generalAccount.currentYen - generalAccount.previousYen)
  );
  const population = data.population.points.at(-1);
  const taxYen =
    data.revenueFlow.find((item) => item.label === data.taxLabel)?.amountYen ??
    0;
  const tax = formatOkuParts(taxYen);
  const accountsCurrent = data.accounts.reduce((s, a) => s + a.currentYen, 0);
  const accountsPrevious = data.accounts.reduce((s, a) => s + a.previousYen, 0);
  const accountsTotal = formatOkuParts(accountsCurrent);
  const firstPopulation = data.population.points[0];
  const populationChange =
    population && firstPopulation
      ? population.value - firstPopulation.value
      : 0;

  return (
    <BudgetPageShell>
      <BudgetHero
        backHref={backHref}
        backLabel={backLabel}
        siteLabel={data.siteLabel}
        title={`${data.name}の予算まるわかり`}
        subtitle={`一般会計 ${general.value}${general.unit}の使いみち`}
        lead={
          <p>
            {data.fiscalYearLabel}の{data.name}一般会計の当初予算は
            <strong>
              {general.value}
              {general.unit}
            </strong>
            。前年度より
            <strong>
              {diff.value}
              {diff.unit}（{Math.abs(generalRate)}%）
            </strong>
            {generalRate >= 0 ? "大きく" : "小さく"}
            なりました。いちばん大きな使いみちは、{data.largestExpenseNote}
            です。
          </p>
        }
      />

      <div className="grid grid-cols-2 gap-3">
        <KpiTile
          label="一般会計 当初予算"
          value={general.value}
          unit={general.unit}
          note={`前年度比 ${formatChangeRate(generalRate)}`}
        />
        <KpiTile
          label="会計の合計"
          value={accountsTotal.value}
          unit={accountsTotal.unit}
          note={`${data.accountsNote}前年度比 ${formatChangeRate(changeRatePercent(accountsCurrent, accountsPrevious))}`}
        />
        {population && (
          <>
            <KpiTile
              label={`${data.residentLabel}1人あたりの予算`}
              {...perCapitaManParts(
                generalAccount.currentYen,
                population.value
              )}
              note={`人口 ${formatPeople(population.value)}（${population.label}）`}
            />
            <KpiTile
              label={`${data.residentLabel}1人あたりの${data.taxLabel}`}
              {...perCapitaManParts(taxYen, population.value)}
              note={`${data.taxLabel} ${tax.value}${tax.unit}`}
            />
          </>
        )}
      </div>
      <p className="-mt-3 text-[11px] text-mirai-text-note">
        1人あたりの金額は、一般会計の当初予算・{data.taxLabel}
        を住民基本台帳人口で割った、このサイトによる計算です。
      </p>

      <BudgetSectionNav items={SECTIONS} />

      <BudgetCard
        id="flow"
        title="どこから入って、何に使われるか"
        description={`${data.fiscalYearLabel} 一般会計の当初予算（年度はじめの計画。年度途中の補正予算は含みません）`}
      >
        <BudgetFlowChart
          revenue={data.revenueFlow}
          expense={data.expenseFlow}
          centerLabel="一般会計"
        />
        <p className="text-xs leading-relaxed text-mirai-text-note">
          {data.flowNote}
        </p>
        <BudgetDetails summary="どんな種類の支出か（性質別）">
          <BudgetBarList
            title="一般会計の歳出（性質別）"
            breakdown={data.expenseByNature}
          />
          <p className="text-xs leading-relaxed text-mirai-text-note">
            {data.expenseByNatureNote}
          </p>
        </BudgetDetails>
        <BudgetDetails summary="会計別の予算">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-xs">
              <thead>
                <tr className="border-b text-left text-mirai-text-note">
                  <th className="py-2 pr-2 font-bold">会計</th>
                  <th className="py-2 pr-2 text-right font-bold">
                    {data.fiscalYearLabel}
                  </th>
                  <th className="py-2 pr-2 text-right font-bold">前年度</th>
                  <th className="py-2 text-right font-bold">増減率</th>
                </tr>
              </thead>
              <tbody>
                {data.accounts.map((row) => (
                  <tr key={row.label} className="border-b">
                    <td className="py-2 pr-2 font-bold text-black">
                      {row.label}
                    </td>
                    <td className="py-2 pr-2 text-right text-black tabular-nums">
                      {formatYenInOku(row.currentYen)}
                    </td>
                    <td className="py-2 pr-2 text-right text-mirai-text-note tabular-nums">
                      {formatYenInOku(row.previousYen)}
                    </td>
                    <td className="py-2 text-right text-mirai-text-note tabular-nums">
                      {formatChangeRate(
                        changeRatePercent(row.currentYen, row.previousYen)
                      )}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 pr-2 font-bold text-black">合計</td>
                  <td className="py-2 pr-2 text-right font-bold text-black tabular-nums">
                    {formatYenInOku(accountsCurrent)}
                  </td>
                  <td className="py-2 pr-2 text-right text-mirai-text-note tabular-nums">
                    {formatYenInOku(accountsPrevious)}
                  </td>
                  <td className="py-2 text-right text-mirai-text-note tabular-nums">
                    {formatChangeRate(
                      changeRatePercent(accountsCurrent, accountsPrevious)
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs leading-relaxed text-mirai-text-note">
            {data.accountsNote}
            増減率は、このサイトが前年度の額から計算したものです。
          </p>
        </BudgetDetails>
      </BudgetCard>

      <BudgetCard
        id="trend"
        title="一般会計の予算の推移"
        description="当初予算（年度はじめの計画）と、補正予算を含めて実際に支出した決算額を年度ごとに並べています。"
      >
        <LineChart
          categories={data.trend.categories}
          series={[
            {
              name: "当初予算",
              strokeClassName: "stroke-budget-general",
              colorClassName: "bg-budget-general",
              values: data.trend.initialYen,
            },
            {
              name: "決算（支出）",
              strokeClassName: "stroke-budget-grant",
              colorClassName: "bg-budget-grant",
              values: data.trend.settlementYen,
            },
          ]}
          formatValue={formatOkuShort}
          formatTick={formatOkuTick}
          ariaLabel={`${data.name}の一般会計の当初予算と決算額の推移`}
        />
        <p className="text-xs leading-relaxed text-mirai-text-note">
          {data.trend.note}H＝平成、R＝令和。
        </p>
      </BudgetCard>

      <BudgetCard
        id="population"
        title={data.population.title}
        description={
          population && firstPopulation
            ? `${firstPopulation.label}から${population.label}までの${data.population.points.length - 1}年で${Math.abs(populationChange).toLocaleString("ja-JP")}人${populationChange < 0 ? "減っています" : "増えています"}。`
            : undefined
        }
      >
        <LineChart
          categories={data.population.points.map((p) => p.label)}
          series={[
            {
              name: "人口",
              strokeClassName: "stroke-budget-general",
              colorClassName: "bg-budget-general",
              values: data.population.points.map((p) => p.value),
            },
          ]}
          formatValue={formatPeople}
          formatTick={(value) => value.toLocaleString("ja-JP")}
          ariaLabel={`${data.population.title}の推移。${data.population.points.map((p) => `${p.label}${formatPeople(p.value)}`).join("、")}`}
        />
        <p className="text-xs leading-relaxed text-mirai-text-note">
          {data.population.note}
        </p>
      </BudgetCard>

      <BudgetCard
        id="settlement"
        title={data.settlement.title}
        description={data.settlement.description}
      >
        <BudgetBarList title="歳入" breakdown={data.settlement.revenue} />
        <BudgetBarList title="歳出" breakdown={data.settlement.expense} />
        <p className="text-xs leading-relaxed text-mirai-text-note">
          {data.settlement.note}
        </p>
      </BudgetCard>

      <BudgetCard
        id="health"
        title={data.health.title}
        description={data.health.description}
      >
        <dl className="grid gap-3 sm:grid-cols-2">
          {data.health.indicators.map((indicator) => (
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
      </BudgetCard>

      <BudgetCard
        id="savings"
        title={data.savingsAndDebt.title}
        description={data.savingsAndDebt.description}
      >
        <div className="grid grid-cols-2 gap-3">
          {data.savingsAndDebt.tiles.map((tile) => {
            const parts = formatOkuParts(tile.amountYen);
            return (
              <div
                key={tile.label}
                className="rounded-2xl bg-budget-surface p-4"
              >
                <p className="text-xs font-bold text-mirai-text-note">
                  {tile.label}
                </p>
                <p className="mt-1 text-budget-ink">
                  <span className="text-xl font-bold tabular-nums">
                    {parts.value}
                  </span>
                  <span className="ml-0.5 text-xs font-bold">{parts.unit}</span>
                </p>
                {tile.note && (
                  <p className="mt-1 text-[11px] leading-relaxed text-mirai-text-note">
                    {tile.note}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        {data.savingsAndDebt.debtTrend && (
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-budget-ink">
              {data.savingsAndDebt.debtTrend.title}
            </h3>
            <LineChart
              categories={data.savingsAndDebt.debtTrend.categories}
              series={[
                {
                  name: "残高",
                  strokeClassName: "stroke-budget-bond",
                  colorClassName: "bg-budget-bond",
                  values: data.savingsAndDebt.debtTrend.valuesYen,
                },
              ]}
              formatValue={formatOkuShort}
              formatTick={formatOkuTick}
              ariaLabel={data.savingsAndDebt.debtTrend.title}
            />
          </div>
        )}
        <p className="text-xs leading-relaxed text-mirai-text-note">
          {data.savingsAndDebt.note}
        </p>
      </BudgetCard>

      <div className="space-y-3 pb-6">
        <h2 className="text-sm font-bold text-budget-ink">
          このページについて
        </h2>
        <p className="text-xs leading-relaxed text-mirai-text-note">
          {data.disclaimer}
        </p>
        <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-mirai-text-note">
          {data.sources.map((source) => (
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
      </div>
    </BudgetPageShell>
  );
}
