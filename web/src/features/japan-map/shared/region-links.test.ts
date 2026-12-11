import { describe, expect, it } from "vitest";
import { PREFECTURE_REGIONS } from "./prefectures";
import { REGION_LINKS } from "./region-links";

describe("地方名からの案内先", () => {
  it("東北はみらい議会置き場 東北版へ案内する", () => {
    expect(REGION_LINKS.東北).toBe(
      "https://mirai-gikai-okiba-tohoku-masa-61a0.vercel.app/"
    );
  });

  it("案内先は実在する地方名にだけ付ける", () => {
    for (const region of Object.keys(REGION_LINKS)) {
      expect(PREFECTURE_REGIONS).toContain(region);
    }
  });
});
