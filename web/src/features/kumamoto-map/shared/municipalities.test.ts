import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { KUMAMOTO_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  ["八代市", "43202", "https://mirai-gikai-yatsushiro-web.vercel.app/"],
] as const;

describe("熊本県の市町村への公開リンク", () => {
  it("全国地図の熊本県は外部サイトではなく県内地図を開く", () => {
    const kumamoto = PREFECTURES.find(
      (prefecture) => prefecture.id === "kumamoto"
    );
    expect(kumamoto?.status).toBe("live");
    expect(kumamoto?.href).toBe(routes.kumamotoMap());
    expect(kumamoto?.external).not.toBe(true);
  });

  it("45市町村を全国の掲載率集計に登録する", () => {
    expect(KUMAMOTO_MUNICIPALITIES).toHaveLength(45);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.kumamoto).toBe(45);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "kumamoto"
      )?.municipalities
    ).toBe(KUMAMOTO_MUNICIPALITIES);
  });

  it("自治体コードは熊本県（43）のものに揃える", () => {
    for (const item of KUMAMOTO_MUNICIPALITIES) {
      expect(item.id).toMatch(/^43\d{3}$/);
    }
  });

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(
      KUMAMOTO_MUNICIPALITIES.find((item) => item.id === id)
    ).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      KUMAMOTO_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/kumamoto-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      KUMAMOTO_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
