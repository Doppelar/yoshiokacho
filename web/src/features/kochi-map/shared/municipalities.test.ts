import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { KOCHI_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "高知市",
    "39201",
    "https://muse.ai/s/mirai-gikai-kochi-shi-xkb7e8qxlxr0oxa/WCH10RGJyEsxlJnGVjoS6ObitfcCpAm1mdVty2HigXU",
  ],
] as const;

describe("高知県の市町村への公開リンク", () => {
  it("全国地図の高知県は外部サイトではなく県内地図を開く", () => {
    const kochi = PREFECTURES.find((prefecture) => prefecture.id === "kochi");
    expect(kochi?.status).toBe("live");
    expect(kochi?.href).toBe(routes.kochiMap());
    expect(kochi?.external).not.toBe(true);
  });

  it("34市町村を全国の掲載率集計に登録する", () => {
    expect(KOCHI_MUNICIPALITIES).toHaveLength(34);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.kochi).toBe(34);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "kochi"
      )?.municipalities
    ).toBe(KOCHI_MUNICIPALITIES);
  });

  it("自治体コードは高知県（39）のものに揃える", () => {
    for (const item of KOCHI_MUNICIPALITIES) {
      expect(item.id).toMatch(/^39\d{3}$/);
    }
  });

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(KOCHI_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      KOCHI_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/kochi-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      KOCHI_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
