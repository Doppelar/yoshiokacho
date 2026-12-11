import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { FUKUI_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "福井市",
    "18201",
    "https://muse.ai/s/mierumirai-fukui-shi-ban-pxc6vxmkvxdd6j/PCBtmYlqE6IOXCQ-4tgTzgncAa6zME4oe4-fNbThuMM",
  ],
] as const;

describe("福井県の市町村への公開リンク", () => {
  it("全国地図の福井県は外部サイトではなく県内地図を開く", () => {
    const fukui = PREFECTURES.find((prefecture) => prefecture.id === "fukui");
    expect(fukui?.status).toBe("live");
    expect(fukui?.href).toBe(routes.fukuiMap());
    expect(fukui?.external).not.toBe(true);
  });

  it("17市町村を全国の掲載率集計に登録する", () => {
    expect(FUKUI_MUNICIPALITIES).toHaveLength(17);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.fukui).toBe(17);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "fukui"
      )?.municipalities
    ).toBe(FUKUI_MUNICIPALITIES);
  });

  it("自治体コードは福井県（18）のものに揃える", () => {
    for (const item of FUKUI_MUNICIPALITIES) {
      expect(item.id).toMatch(/^18\d{3}$/);
    }
  });

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(FUKUI_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      FUKUI_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/fukui-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      FUKUI_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
