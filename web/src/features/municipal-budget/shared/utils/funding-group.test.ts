import { describe, expect, it } from "vitest";
import { fundingGroupOf } from "./funding-group";

describe("fundingGroupOf", () => {
  it("税・譲与税・交付金・地方交付税は使い道が自由なお金", () => {
    for (const label of [
      "市税",
      "町税",
      "地方譲与税",
      "地方消費税交付金",
      "地方特例交付金",
      "地方交付税",
    ]) {
      expect(fundingGroupOf(label)).toBe("general");
    }
  });

  it("国庫支出金・県支出金は補助金など", () => {
    expect(fundingGroupOf("国庫支出金")).toBe("grant");
    expect(fundingGroupOf("県支出金")).toBe("grant");
  });

  it("市債・町債は借金", () => {
    expect(fundingGroupOf("市債")).toBe("bond");
    expect(fundingGroupOf("町債")).toBe("bond");
  });

  it("それ以外はその他", () => {
    for (const label of ["諸収入", "繰入金", "使用料及び手数料", "その他"]) {
      expect(fundingGroupOf(label)).toBe("other");
    }
  });
});
