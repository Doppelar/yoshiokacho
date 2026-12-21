import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { HYOGO_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  ["姫路市", "28201", "https://mirai-gikai-himeji.vercel.app/"],
  ["加古川市", "28210", "https://mirai-gikai-kakogawa.vercel.app/"],
  ["宝塚市", "28214", "https://mirai-gikai-takarazuka.vercel.app/"],
  [
    "高砂市",
    "28216",
    "https://muse.ai/s/mirai-gikai-takasago-shi-dxu70xsrbspxs3/1bKQw4l96AM4opyKcAw8HraiYcWwC_S6ko6IeXWpDfw",
  ],
] as const;

describe("兵庫県の市町村への公開リンク", () => {
  it("全国地図の兵庫県は外部サイトではなく県内地図を開く", () => {
    const hyogo = PREFECTURES.find((prefecture) => prefecture.id === "hyogo");
    expect(hyogo?.status).toBe("live");
    expect(hyogo?.href).toBe(routes.hyogoMap());
    expect(hyogo?.external).not.toBe(true);
  });

  it("41市町村を全国の掲載率集計に登録する", () => {
    expect(HYOGO_MUNICIPALITIES).toHaveLength(41);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.hyogo).toBe(41);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "hyogo"
      )?.municipalities
    ).toBe(HYOGO_MUNICIPALITIES);
  });

  it("自治体コードは兵庫県（28）のものに揃える", () => {
    for (const item of HYOGO_MUNICIPALITIES) {
      expect(item.id).toMatch(/^28\d{3}$/);
    }
  });

  it("加古川市は MUSE 版を別サイトとして併記する", () => {
    expect(
      HYOGO_MUNICIPALITIES.find((item) => item.id === "28210")?.additionalSites
    ).toEqual([
      {
        label: "別サイト",
        href: "https://muse.ai/s/mirai-gikai-kakogawa-shi-xye70xsfxkxtmxrc/nJ4WaWHvWakujWr9dPSWnDROjyM-upZWLcGmO7K0sq0",
      },
    ]);
  });

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(HYOGO_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      HYOGO_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/hyogo-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      HYOGO_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
