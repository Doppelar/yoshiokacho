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
    { date: "2026-12-07", muse: 383, localEdition: 36 },
    { date: "2026-12-08", muse: 397, localEdition: 35 },
    { date: "2026-12-09", muse: 414, localEdition: 36 },
    { date: "2026-12-10", muse: 422, localEdition: 37 },
    { date: "2026-12-11", muse: 449, localEdition: 41 },
    { date: "2026-12-12", muse: 472, localEdition: 44 },
    { date: "2026-12-13", muse: 487, localEdition: 47 },
    { date: "2026-12-14", muse: 488, localEdition: 52 },
    { date: "2026-12-15", muse: 483, localEdition: 63 },
    { date: "2026-12-16", muse: 483, localEdition: 64 },
    { date: "2026-12-18", muse: 481, localEdition: 69 },
    { date: "2026-12-19", muse: 475, localEdition: 78 },
    { date: "2026-12-20", muse: 510, localEdition: 85 },
    { date: "2026-12-21", muse: 508, localEdition: 95 },
    { date: "2026-12-22", muse: 503, localEdition: 125 },
    { date: "2026-12-23", muse: 503, localEdition: 149 },
    { date: "2026-12-24", muse: 502, localEdition: 179 },
    { date: "2026-12-25", muse: 466, localEdition: 241 },
    { date: "2026-12-29", muse: 457, localEdition: 272 },
    { date: "2026-12-30", muse: 457, localEdition: 273 },
    { date: "2026-12-31", muse: 458, localEdition: 273 },
  ];
