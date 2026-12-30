import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { IBARAKI_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "水戸市",
    "08201",
    "https://muse.ai/s/mirai-gikai-mito-shi-xci7qqgxw3xply/6qHDuQd2a2wglIU7qptocNcA3p2STleaUicQiEqgZEs",
  ],
  ["城里町", "08310", "https://mirai-gikai-shirosato.vercel.app/"],
] as const;

describe("茨城県の市町村への公開リンク", () => {
  it("全国地図の茨城県は外部サイトではなく県内地図を開く", () => {
    const ibaraki = PREFECTURES.find(
      (prefecture) => prefecture.id === "ibaraki"
    );
    expect(ibaraki?.status).toBe("live");
    expect(ibaraki?.href).toBe(routes.ibarakiMap());
    expect(ibaraki?.external).not.toBe(true);
  });

  it("44市町村を全国の掲載率集計に登録する", () => {
    expect(IBARAKI_MUNICIPALITIES).toHaveLength(44);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.ibaraki).toBe(44);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "ibaraki"
      )?.municipalities
    ).toBe(IBARAKI_MUNICIPALITIES);
  });

  it("自治体コードは茨城県（08）のものに揃える", () => {
    for (const item of IBARAKI_MUNICIPALITIES) {
      expect(item.id).toMatch(/^08\d{3}$/);
    }
  });

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(IBARAKI_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject(
      {
        name,
        status: "live",
        href,
        external: true,
      }
    );
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      IBARAKI_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/ibaraki-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      IBARAKI_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
