import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { YAMAGATA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  ["山形市", "06201", "https://mirai-gikai-yamagata.vercel.app/"],
  ["米沢市", "06202", "https://mirai-gikai-yonezawa.vercel.app/"],
  ["鶴岡市", "06203", "https://mirai-gikai-tsuruoka.vercel.app/"],
  ["中山町", "06302", "https://mirai-nakayama.vercel.app/"],
] as const;

describe("山形県の市町村への公開リンク", () => {
  it("米沢市は新しいサイトを開き、MUSE版を別サイトとして併記する", () => {
    expect(
      YAMAGATA_MUNICIPALITIES.find((item) => item.id === "06202")
    ).toMatchObject({
      href: "https://mirai-gikai-yonezawa.vercel.app/",
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-yonezawa-shi-wxj74xqpvhtx0xq/9aN6KcS9OfME0aMSJ81_nNWcYTFf90SB1BeMKl9J9Ss",
        },
      ],
    });
  });
  it("全国地図の山形県は外部サイトではなく県内地図を開く", () => {
    const yamagata = PREFECTURES.find(
      (prefecture) => prefecture.id === "yamagata"
    );
    expect(yamagata?.status).toBe("live");
    expect(yamagata?.href).toBe(routes.yamagataMap());
    expect(yamagata?.external).not.toBe(true);
  });

  it("35市町村を全国の掲載率集計に登録する", () => {
    expect(YAMAGATA_MUNICIPALITIES).toHaveLength(35);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.yamagata).toBe(35);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "yamagata"
      )?.municipalities
    ).toBe(YAMAGATA_MUNICIPALITIES);
  });

  it("自治体コードは山形県（06）のものに揃える", () => {
    for (const item of YAMAGATA_MUNICIPALITIES) {
      expect(item.id).toMatch(/^06\d{3}$/);
    }
  });

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(
      YAMAGATA_MUNICIPALITIES.find((item) => item.id === id)
    ).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      YAMAGATA_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/yamagata-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      YAMAGATA_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
