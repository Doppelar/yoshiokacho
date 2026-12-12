import { isMuseUrl } from "@/features/region-map/shared/utils/is-muse-url";
import type { CoverageRegion } from "./calculate-municipality-coverage";

/** 掲載数が変わった日の記録。日付は JST の YYYY-MM-DD。 */
export type MunicipalityCoveragePoint = {
  date: string;
  /** MUSE（muse.ai）で公開されている自治体の数 */
  muse: number;
  /** それ以外（みらい議会地方版：このサイト内のページ・有志の方のサイト）で公開されている自治体の数 */
  localEdition: number;
};

export type CoverageCounts = {
  muse: number;
  localEdition: number;
  total: number;
};

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * 今の掲載数を MUSE版とそれ以外に分けて数える。
 * calculateMunicipalityCoverage と同じく、都道府県ごとに市区町村名で重複を除く。
 * 同じ市の別サイト（additionalSites）は自治体として数えない。
 */
export function countCoverageByKind(
  regions: readonly CoverageRegion[]
): CoverageCounts {
  const published = new Map<string, boolean>();
  for (const region of regions) {
    for (const municipality of region.municipalities) {
      const href = municipality.href?.trim();
      if (municipality.status !== "live" || !href) continue;
      const key = `${region.prefectureId}:${municipality.name.trim()}`;
      // 両方の公開形態がある場合は専用サイトに1件だけ計上する。
      published.set(key, isMuseUrl(href) && published.get(key) !== false);
    }
  }
  let muse = 0;
  for (const isMuse of published.values()) if (isMuse) muse += 1;
  return { muse, localEdition: published.size - muse, total: published.size };
}

/**
 * みらい議会地方版として数えた市区町村のうち、MUSE版もあるものの数。
 * 両方ある場合は countCoverageByKind がみらい議会地方版に1件だけ数えるため、その内訳を示すのに使う。
 */
export function countMuseOverlap(regions: readonly CoverageRegion[]): number {
  const overlapping = new Set<string>();
  for (const region of regions) {
    for (const municipality of region.municipalities) {
      const href = municipality.href?.trim();
      if (municipality.status !== "live" || !href || isMuseUrl(href)) continue;
      const otherHrefs = [
        municipality.museHref,
        ...(municipality.additionalSites ?? []).map((site) => site.href),
      ];
      if (otherHrefs.some((other) => isMuseUrl(other))) {
        overlapping.add(`${region.prefectureId}:${municipality.name.trim()}`);
      }
    }
  }
  return overlapping.size;
}

export function totalOf(point: MunicipalityCoveragePoint): number {
  return point.muse + point.localEdition;
}

/**
 * 記録の最後と今の掲載数が違うときは、今日の点を足す。
 * 記録の更新を忘れても、グラフは今の値で終わる。
 */
export function withCurrentPoint(
  history: readonly MunicipalityCoveragePoint[],
  current: CoverageCounts,
  today: string
): readonly MunicipalityCoveragePoint[] {
  const last = history.at(-1);
  if (
    last &&
    last.muse === current.muse &&
    last.localEdition === current.localEdition
  ) {
    return history;
  }
  const point = {
    date: today,
    muse: current.muse,
    localEdition: current.localEdition,
  };
  // 同じ日の記録があれば置き換える。
  return last?.date === today
    ? [...history.slice(0, -1), point]
    : [...history, point];
}

/** 目盛りの最大値を、きりのよい数に切り上げる。 */
export function coverageAxisMax(maxTotal: number): number {
  const step = maxTotal <= 100 ? 20 : maxTotal <= 500 ? 100 : 200;
  return Math.max(step, Math.ceil(maxTotal / step) * step);
}

export type CoverageChartPoint = MunicipalityCoveragePoint & {
  total: number;
  /** 横位置（0〜100％）。期間の長さに対する日付の位置。 */
  x: number;
  /** みらい議会地方版の高さ（0〜100％、下から） */
  localEditionY: number;
  /** 合計の高さ（0〜100％、下から） */
  totalY: number;
};

export type CoverageChart = {
  points: readonly CoverageChartPoint[];
  axisMax: number;
  /** 目盛りの値（下から上へ） */
  ticks: readonly number[];
};

/**
 * 推移グラフの座標を作る。横は日付の間隔どおり、縦は目盛りの最大値に対する割合。
 * SVG は左下を原点として描くので、高さは下からの割合で返す。
 */
export function buildCoverageChart(
  history: readonly MunicipalityCoveragePoint[]
): CoverageChart {
  const axisMax = coverageAxisMax(
    Math.max(0, ...history.map((point) => totalOf(point)))
  );
  const step = axisMax <= 100 ? 20 : axisMax <= 500 ? 100 : 200;
  const ticks = Array.from(
    { length: axisMax / step + 1 },
    (_, index) => index * step
  );
  const times = history.map((point) => Date.parse(`${point.date}T00:00:00Z`));
  const first = times[0] ?? 0;
  const span = (times.at(-1) ?? 0) - first;

  return {
    axisMax,
    ticks,
    points: history.map((point, index) => {
      const total = totalOf(point);
      return {
        ...point,
        total,
        x: span > 0 ? ((times[index] - first) / span) * 100 : 0,
        localEditionY: (point.localEdition / axisMax) * 100,
        totalY: (total / axisMax) * 100,
      };
    }),
  };
}

/** 期間の日数（最初の記録から最後の記録まで）。 */
export function coverageSpanInDays(
  history: readonly MunicipalityCoveragePoint[]
): number {
  if (history.length < 2) return 0;
  const first = Date.parse(`${history[0].date}T00:00:00Z`);
  const last = Date.parse(`${history.at(-1)?.date}T00:00:00Z`);
  return Math.round((last - first) / MILLISECONDS_PER_DAY);
}
