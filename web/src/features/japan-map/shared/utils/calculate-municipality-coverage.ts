import { countQuotationProhibited } from "@/features/region-map/shared/utils/publication-restrictions";

export type CoverageRegion = {
  prefectureId: string;
  municipalities: readonly {
    name: string;
    status: "live" | "upcoming";
    href?: string;
    /** 同じ市町村について、別の方が作成した版のリンク。掲載率には数えない。 */
    additionalSites?: readonly { label: string; href: string }[];
    /** このサイト内のページと別に用意された MUSE 版のリンク（群馬県）。掲載率には数えない。 */
    museHref?: string;
  }[];
};

// 2025年国勢調査・表III-2の1,719市町村は東京都特別区部を1市とする。
// 特別区を23自治体に数え直す。政令指定都市の行政区は加算しない。
export const NATIONAL_MUNICIPALITY_TOTAL = 1719 - 1 + 23;
/** 掲載率の分母。無断引用禁止のため掲載を控えている市町村を全国の数から外す。 */
export const COVERAGE_MUNICIPALITY_TOTAL =
  NATIONAL_MUNICIPALITY_TOTAL - countQuotationProhibited();
export const MUNICIPALITY_TOTAL_SOURCE =
  "https://www.stat.go.jp/data/kokusei/2025/kekka/pdf/outline.pdf#page=14";

export function calculateMunicipalityCoverage(
  regions: readonly CoverageRegion[]
) {
  const publishedMunicipalities = new Set<string>();
  for (const region of regions) {
    for (const municipality of region.municipalities) {
      if (municipality.status === "live" && municipality.href?.trim()) {
        publishedMunicipalities.add(
          `${region.prefectureId}:${municipality.name.trim()}`
        );
      }
    }
  }
  const published = publishedMunicipalities.size;
  return {
    published,
    total: COVERAGE_MUNICIPALITY_TOTAL,
    percentage: Number(
      ((published / COVERAGE_MUNICIPALITY_TOTAL) * 100).toFixed(1)
    ),
  };
}
