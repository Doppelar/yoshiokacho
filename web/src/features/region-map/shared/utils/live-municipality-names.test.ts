import { describe, expect, it } from "vitest";
import { formatLiveMunicipalityNames } from "./live-municipality-names";

describe("formatLiveMunicipalityNames", () => {
  it("公開済みの市町村だけをデータの並びどおりに連結する", () => {
    expect(
      formatLiveMunicipalityNames([
        { name: "君津市", status: "live" },
        { name: "千葉市", status: "upcoming" },
        { name: "富津市", status: "live" },
        { name: "いすみ市", status: "live" },
      ])
    ).toBe("君津市、富津市、いすみ市");
  });

  it("公開済みが1件なら区切り文字を付けない", () => {
    expect(
      formatLiveMunicipalityNames([
        { name: "奈良市", status: "live" },
        { name: "天理市", status: "upcoming" },
      ])
    ).toBe("奈良市");
  });

  it("公開済みがなければ空文字を返す", () => {
    expect(
      formatLiveMunicipalityNames([{ name: "天理市", status: "upcoming" }])
    ).toBe("");
  });
});
