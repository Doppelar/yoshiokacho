import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { YAMANASHI_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "甲府市",
    "19201",
    "https://muse.ai/s/mirai-gikai-kofu-shi-xao72xm718yxqxs/4Bv7zMLbrl8qwRlfatCOS0p_3MpuSAACHFqV3ikRQ00",
  ],
] as const;

describe("山梨県の市町村への公開リンク", () => {
  it("全国地図の山梨県は外部サイトではなく県内地図を開く", () => {
    const yamanashi = PREFECTURES.find(
      (prefecture) => prefecture.id === "yamanashi"
    );
    expect(yamanashi?.status).toBe("live");
    expect(yamanashi?.href).toBe(routes.yamanashiMap());
    expect(yamanashi?.external).not.toBe(true);
  });

  it("27市町村を全国の掲載率集計に登録する", () => {
    expect(YAMANASHI_MUNICIPALITIES).toHaveLength(27);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.yamanashi).toBe(27);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "yamanashi"
      )?.municipalities
    ).toBe(YAMANASHI_MUNICIPALITIES);
  });

  it("自治体コードは山梨県（19）のものに揃える", () => {
    for (const item of YAMANASHI_MUNICIPALITIES) {
      expect(item.id).toMatch(/^19\d{3}$/);
    }
  });

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(
      YAMANASHI_MUNICIPALITIES.find((item) => item.id === id)
    ).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      YAMANASHI_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/yamanashi-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      YAMANASHI_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
