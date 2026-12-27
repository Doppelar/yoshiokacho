import { describe, expect, it } from "vitest";
import {
  changeRatePercent,
  formatChangeRate,
  formatOkuParts,
  formatOkuShort,
  perCapitaManParts,
} from "./budget-format";

describe("formatOkuParts", () => {
  it("億円は小数第1位まで", () => {
    expect(formatOkuParts(175_220_000_000)).toEqual({
      value: "1,752.2",
      unit: "億円",
    });
    expect(formatOkuParts(98_000_000_000)).toEqual({
      value: "980.0",
      unit: "億円",
    });
  });

  it("1兆円以上は兆を付ける", () => {
    expect(formatOkuParts(2_253_490_000_000)).toEqual({
      value: "2兆2,534.9",
      unit: "億円",
    });
  });

  it("1億円未満は万円", () => {
    expect(formatOkuParts(87_832_000)).toEqual({
      value: "8,783",
      unit: "万円",
    });
  });
});

describe("formatChangeRate", () => {
  it("符号を付ける", () => {
    expect(formatChangeRate(6.4)).toBe("+6.4%");
    expect(formatChangeRate(-0.3)).toBe("-0.3%");
    expect(formatChangeRate(0)).toBe("±0%");
  });
});

describe("formatOkuShort", () => {
  it("数値と単位をつなげる", () => {
    expect(formatOkuShort(67_425_160_000)).toBe("674.3億円");
  });
});

describe("changeRatePercent", () => {
  it("前年度からの増減率を小数第1位で", () => {
    expect(changeRatePercent(98_000_000, 99_800_000)).toBe(-1.8);
    expect(changeRatePercent(9_453_000, 9_049_000)).toBe(4.5);
    expect(changeRatePercent(87_832, 91_863)).toBe(-4.4);
  });

  it("前年度が0なら0", () => {
    expect(changeRatePercent(10, 0)).toBe(0);
  });
});

describe("perCapitaManParts", () => {
  it("1人あたりを万円単位(小数第1位)で", () => {
    expect(perCapitaManParts(98_000_000_000, 222_049)).toEqual({
      value: "44.1",
      unit: "万円",
    });
    expect(perCapitaManParts(9_453_000_000, 22_798)).toEqual({
      value: "41.5",
      unit: "万円",
    });
  });

  it("人口が0なら0", () => {
    expect(perCapitaManParts(100, 0)).toEqual({ value: "0", unit: "万円" });
  });
});
