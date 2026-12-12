import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { WAKAYAMA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "新宮市",
    "30207",
    "https://muse.ai/s/mirai-gikai-shingu-shi-xxn73xezddxwxcxz/yQYqdqvMu49T8yFD7_q8F8J6LDsuoJ_VR8a2ekU-AhE",
  ],
  [
    "古座川町",
    "30424",
    "https://muse.ai/s/mirai-gikai-kozagawa-machi-ke70xgxi4n6xb8/6BUd_iDKqWjAEg64vSzG_cUKLLxO5ZAw5X2CwOBQ62I",
  ],
  [
    "串本町",
    "30428",
    "https://muse.ai/s/mirai-gikai-kushimoto-machi-xxxj70xfxumxdxuxax0/KYP4jXzQsbfaNBKIergjyNLecrjXZjzB1xwvwBA2V3Q",
  ],
] as const;

describe("和歌山県の市町村への公開リンク", () => {
  it("全国地図の和歌山県は外部サイトではなく県内地図を開く", () => {
    const wakayama = PREFECTURES.find(
      (prefecture) => prefecture.id === "wakayama"
    );
    expect(wakayama?.status).toBe("live");
    expect(wakayama?.href).toBe(routes.wakayamaMap());
    expect(wakayama?.external).not.toBe(true);
  });

  it("30市町村を全国の掲載率集計に登録する", () => {
    expect(WAKAYAMA_MUNICIPALITIES).toHaveLength(30);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.wakayama).toBe(30);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "wakayama"
      )?.municipalities
    ).toBe(WAKAYAMA_MUNICIPALITIES);
  });

  it("自治体コードは和歌山県（30）のものに揃える", () => {
    for (const item of WAKAYAMA_MUNICIPALITIES) {
      expect(item.id).toMatch(/^30\d{3}$/);
    }
  });

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(
      WAKAYAMA_MUNICIPALITIES.find((item) => item.id === id)
    ).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      WAKAYAMA_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/wakayama-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      WAKAYAMA_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
