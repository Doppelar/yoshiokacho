import type { PopulationPoint } from "../types";

/**
 * 住民基本台帳人口(各年度末)
 * 出典: 高崎市議会 令和7年第3回定例会 一般質問での執行部答弁
 * (web/src/features/takasaki-bills/shared/deliberations-r7-3.ts に収録)
 * 「各年度末の住民基本台帳人口は、令和4年度末36万8,109人、
 *   令和5年度末36万6,547人、令和6年度末36万4,634人。」
 */
export const TAKASAKI_POPULATION_TREND: readonly PopulationPoint[] = [
  { label: "令和4年度末", value: 368_109 },
  { label: "令和5年度末", value: 366_547 },
  { label: "令和6年度末", value: 364_634 },
];

export const TAKASAKI_POPULATION_SOURCE_NOTE =
  "住民基本台帳人口(令和7年第3回定例会 一般質問・執行部答弁より)";
