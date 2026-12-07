import type { MunicipalityCoveragePoint } from "./utils/build-coverage-history";

/**
 * 全国の掲載自治体数の推移。掲載数が変わった日だけを、古い順に並べる。
 * `scripts/coverage/generate-coverage-history.mjs` が production の履歴から生成する。
 * 数え方は calculateMunicipalityCoverage と同じ（都道府県ごとに市区町村名で重複を除く）。
 */
export const MUNICIPALITY_COVERAGE_HISTORY: readonly MunicipalityCoveragePoint[] =
  [
    { date: "2026-10-13", muse: 0, localEdition: 18 },
    { date: "2026-10-24", muse: 0, localEdition: 19 },
    { date: "2026-10-25", muse: 0, localEdition: 20 },
    { date: "2026-10-30", muse: 0, localEdition: 21 },
    { date: "2026-11-14", muse: 1, localEdition: 22 },
    { date: "2026-11-15", muse: 190, localEdition: 23 },
    { date: "2026-11-16", muse: 221, localEdition: 31 },
    { date: "2026-11-17", muse: 230, localEdition: 32 },
    { date: "2026-11-18", muse: 243, localEdition: 32 },
    { date: "2026-11-19", muse: 245, localEdition: 32 },
    { date: "2026-11-21", muse: 246, localEdition: 32 },
    { date: "2026-11-23", muse: 249, localEdition: 33 },
    { date: "2026-11-26", muse: 251, localEdition: 33 },
    { date: "2026-11-28", muse: 258, localEdition: 33 },
    { date: "2026-11-29", muse: 283, localEdition: 34 },
    { date: "2026-11-30", muse: 300, localEdition: 34 },
    { date: "2026-12-01", muse: 302, localEdition: 34 },
    { date: "2026-12-02", muse: 305, localEdition: 34 },
    { date: "2026-12-05", muse: 305, localEdition: 35 },
    { date: "2026-12-06", muse: 355, localEdition: 35 },
    { date: "2026-12-07", muse: 363, localEdition: 35 },
  ];
