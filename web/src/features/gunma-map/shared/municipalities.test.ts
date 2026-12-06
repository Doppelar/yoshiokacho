import { describe, expect, it } from "vitest";
import { isMuseUrl } from "@/features/region-map/shared/utils/is-muse-url";
import { GUNMA_MUNICIPALITIES } from "./municipalities";

describe("群馬県の市町村データ", () => {
  it("吉岡町はサイト内ページを本体にして MUSE 版を併記する", () => {
    const yoshioka = GUNMA_MUNICIPALITIES.find(
      (item) => item.id === "yoshioka"
    );
    expect(yoshioka?.href).toBe("/");
    expect(yoshioka?.external).not.toBe(true);
    expect(yoshioka?.museHref).toBe(
      "https://muse.ai/s/mirai-gikai-yoshioka-machi-pxt73xzx0pxmygf/gl9Y6yu6HEuDEAIuoJ5Gyx115ak1GHG5Nu8iH_2d1UQ"
    );
  });

  it("museHref は MUSE のページだけを指す", () => {
    const withMuseHref = GUNMA_MUNICIPALITIES.filter((item) => item.museHref);
    expect(withMuseHref.map((item) => item.name)).toEqual(["吉岡町"]);
    for (const item of withMuseHref) {
      expect(isMuseUrl(item.museHref)).toBe(true);
    }
  });
});
