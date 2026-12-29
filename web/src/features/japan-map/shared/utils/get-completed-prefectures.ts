import { countQuotationProhibited } from "@/features/region-map/shared/utils/publication-restrictions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "../prefecture-municipality-totals";
import type { CoverageRegion } from "./calculate-municipality-coverage";

export function getCompletedPrefectures(regions: readonly CoverageRegion[]) {
  const publishedByPrefecture = new Map<string, Set<string>>();
  for (const region of regions) {
    const published =
      publishedByPrefecture.get(region.prefectureId) ?? new Set<string>();
    for (const municipality of region.municipalities) {
      if (
        /[市区町村]$/.test(municipality.name) &&
        municipality.status === "live" &&
        municipality.href?.trim()
      ) {
        published.add(municipality.name);
      }
    }
    publishedByPrefecture.set(region.prefectureId, published);
  }

  return [...publishedByPrefecture].flatMap(([prefectureId, published]) => {
    const prefectureTotal = PREFECTURE_MUNICIPALITY_TOTALS[prefectureId];
    // 無断引用禁止のため掲載を控えている市町村は、県の市町村数から外して数える
    const total =
      prefectureTotal &&
      prefectureTotal - countQuotationProhibited(prefectureId);
    return total && published.size === total ? [{ prefectureId, total }] : [];
  });
}
