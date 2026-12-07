import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_HISTORY } from "./municipality-coverage-history";
import { MUNICIPALITY_COVERAGE_REGIONS } from "./municipality-coverage-regions";
import { countCoverageByKind, totalOf } from "./utils/build-coverage-history";
import { calculateMunicipalityCoverage } from "./utils/calculate-municipality-coverage";

describe("掲載自治体数の記録", () => {
  it("日付は YYYY-MM-DD で、古い順に重複なく並ぶ", () => {
    const dates = MUNICIPALITY_COVERAGE_HISTORY.map((point) => point.date);
    for (const date of dates) {
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    expect(dates).toEqual([...dates].toSorted());
    expect(new Set(dates).size).toBe(dates.length);
  });

  it("件数は0以上で、同じ値が続かない", () => {
    let previous: string | null = null;
    for (const point of MUNICIPALITY_COVERAGE_HISTORY) {
      expect(point.muse).toBeGreaterThanOrEqual(0);
      expect(point.localEdition).toBeGreaterThanOrEqual(0);
      expect(totalOf(point)).toBeGreaterThan(0);
      const current = `${point.muse}:${point.localEdition}`;
      expect(current).not.toBe(previous);
      previous = current;
    }
  });

  it("MUSE版とそれ以外の内訳の合計が、全国ページの掲載数と一致する", () => {
    const current = countCoverageByKind(MUNICIPALITY_COVERAGE_REGIONS);
    expect(current.muse + current.localEdition).toBe(
      calculateMunicipalityCoverage(MUNICIPALITY_COVERAGE_REGIONS).published
    );
  });

  it("記録の最後は今の掲載数以下にする（追加分は今日の点として足す）", () => {
    const last =
      MUNICIPALITY_COVERAGE_HISTORY[MUNICIPALITY_COVERAGE_HISTORY.length - 1];
    const current = countCoverageByKind(MUNICIPALITY_COVERAGE_REGIONS);
    expect(last).toBeDefined();
    expect(totalOf(last)).toBeLessThanOrEqual(current.total);
  });
});
