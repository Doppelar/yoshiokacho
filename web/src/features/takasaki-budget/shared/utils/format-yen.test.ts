import { describe, expect, it } from "vitest";
import { formatYenInOku, toPercentageOfTotal } from "./format-yen";

describe("formatYenInOku", () => {
  it("億と万の両方がある金額を「◯億◯万円」にする", () => {
    expect(formatYenInOku(67_939_080_000)).toBe("679億3,908万円");
  });

  it("万未満は切り捨てる", () => {
    expect(formatYenInOku(10_001)).toBe("1万円");
    expect(formatYenInOku(9_999)).toBe("0円");
  });

  it("億未満の金額は「◯万円」のみにする", () => {
    expect(formatYenInOku(50_690_000)).toBe("5,069万円");
  });

  it("万未満の端数がない億単位の金額は「◯億円」のみにする", () => {
    expect(formatYenInOku(2_000_000_000)).toBe("20億円");
  });

  it("0円は「0円」にする", () => {
    expect(formatYenInOku(0)).toBe("0円");
  });

  it("負の金額には符号を付ける", () => {
    expect(formatYenInOku(-50_690_000)).toBe("-5,069万円");
  });
});

describe("toPercentageOfTotal", () => {
  it("小数第1位までの構成比を返す", () => {
    expect(toPercentageOfTotal(67_939_080_000, 176_162_490_000)).toBe(38.6);
  });

  it("合計が0なら0を返す", () => {
    expect(toPercentageOfTotal(100, 0)).toBe(0);
  });
});
