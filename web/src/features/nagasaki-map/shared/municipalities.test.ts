import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { NAGASAKI_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "平戸市",
    "42207",
    "https://muse.ai/s/mirai-gikai-hirado-shi-mu70xsxsxtxkg48/woJyDQewiMlUzazIIxDk4Fz9y0xoywgs6bzC2Oj-J-s",
  ],
] as const;

describe("長崎県の市町村への公開リンク", () => {
  it("全国地図の長崎県は外部サイトではなく県内地図を開く", () => {
    const nagasaki = PREFECTURES.find(
      (prefecture) => prefecture.id === "nagasaki"
    );
    expect(nagasaki?.status).toBe("live");
    expect(nagasaki?.href).toBe(routes.nagasakiMap());
    expect(nagasaki?.external).not.toBe(true);
  });

  it("21市町村を全国の掲載率集計に登録する", () => {
    expect(NAGASAKI_MUNICIPALITIES).toHaveLength(21);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.nagasaki).toBe(21);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "nagasaki"
      )?.municipalities
    ).toBe(NAGASAKI_MUNICIPALITIES);
  });

  it("自治体コードは長崎県（42）のものに揃える", () => {
    for (const item of NAGASAKI_MUNICIPALITIES) {
      expect(item.id).toMatch(/^42\d{3}$/);
    }
  });

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(
      NAGASAKI_MUNICIPALITIES.find((item) => item.id === id)
    ).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      NAGASAKI_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/nagasaki-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      NAGASAKI_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
