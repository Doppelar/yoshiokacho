import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { IWATE_MUNICIPALITIES } from "./municipalities";

describe("岩手県の市町村への公開リンク", () => {
  it("全国地図の岩手県は外部サイトではなく県内地図を開く", () => {
    const iwate = PREFECTURES.find((prefecture) => prefecture.id === "iwate");
    expect(iwate?.status).toBe("live");
    expect(iwate?.href).toBe(routes.iwateMap());
    expect(iwate?.external).not.toBe(true);
  });

  it("33市町村を全国の掲載率集計に登録する", () => {
    expect(IWATE_MUNICIPALITIES).toHaveLength(33);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.iwate).toBe(33);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "iwate"
      )?.municipalities
    ).toBe(IWATE_MUNICIPALITIES);
  });

  it("自治体コードは岩手県（03）のものに揃える", () => {
    for (const item of IWATE_MUNICIPALITIES) {
      expect(item.id).toMatch(/^03\d{3}$/);
    }
  });

  it("大船渡市を指定されたサイトへ案内する", () => {
    expect(
      IWATE_MUNICIPALITIES.find((item) => item.id === "03203")
    ).toMatchObject({
      status: "live",
      href: "https://muse.ai/s/mirai-gikai-ofunato-shi-xqxz78awxlzo7w/GK78nVBcFJzEgoSOzeEuSOz3XOgygfYYH4CnWCMLpmg",
      external: true,
    });
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/iwate-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      IWATE_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
