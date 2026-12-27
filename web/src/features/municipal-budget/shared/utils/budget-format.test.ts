import { describe, expect, it } from "vitest";
import {
  formatChangeRate,
  formatOkuParts,
  formatOkuShort,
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
