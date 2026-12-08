import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { IWATE_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "大船渡市",
    "03203",
    "https://muse.ai/s/mirai-gikai-ofunato-shi-xqxz78awxlzo7w/GK78nVBcFJzEgoSOzeEuSOz3XOgygfYYH4CnWCMLpmg",
  ],
  [
    "雫石町",
    "03301",
    "https://muse.ai/s/mirai-gikai-shizukuishi-machi-xjxm6xx9yxgkjj9/h8uqOEiKdkXxE_Z4OQkn1uMVsWBqfd6HtldIsPb9Pd0",
  ],
  [
    "葛巻町",
    "03302",
    "https://muse.ai/s/mirai-gikai-kuzumaki-machi-wxr6xx9tmxkhxxxu/AlsGoTF9sn1Hh5PV6ur7dwMicTszGvjT4toKpai329U",
  ],
  [
    "岩手町",
    "03303",
    "https://muse.ai/s/mirai-gikai-iwate-machi-xbn6xxixooxi7xsf/uFmp9KiJUfhK4aA3AJD976ZmZd0aw3O6Vl_GALoKiUw",
  ],
  [
    "紫波町",
    "03321",
    "https://muse.ai/s/mirai-gikai-shiwa-machi-xmxl6xxixisksm6/GM47gvNiyN336rAXWw4QzaOy0rJuOZWIehZ-zUslHT8",
  ],
  [
    "矢巾町",
    "03322",
    "https://muse.ai/s/mirai-gikai-yahaba-machi-txl6xxjxsxrxijx0xf/a1yBtYwMqlg4T-EzVdq24wNNw-a3ihsRF7ro7Jywh1Y",
  ],
  [
    "西和賀町",
    "03366",
    "https://muse.ai/s/mirai-gikai-nishiwaga-machi-wt6xxjxs6zbbxe/lskaMDTcKZ_EibeNge-iimrtkd9ERc_iAL2yBSXfn84",
  ],
  [
    "金ケ崎町",
    "03381",
    "https://muse.ai/s/mirai-gikai-kanegasaki-machi-axk6xxrcxn8lak/ap-vfomIZf3GiSOu05D6cILNxpwIHS2BfOgNgPWp3Fc",
  ],
  [
    "平泉町",
    "03402",
    "https://muse.ai/s/mirai-gikai-hiraizumi-machi-xiu6xxqxduv0xfg/9AubjHxven9Zsff9p8O0XCeRqoseoAcTN__j9r5bCGM",
  ],
  [
    "住田町",
    "03441",
    "https://muse.ai/s/mirai-gikai-sumita-machi-xixh6xxrxaxdxcxixau/2waA36kXenSqxuZvzDpdpXUxupqVc9XBSaw9Ehj9fxw",
  ],
  [
    "大槌町",
    "03461",
    "https://muse.ai/s/mirai-gikai-otsuchi-machi-fxt6xxrxdiwxixpxp/Vjg5yhZ32EF6qGmhy4QnYRlSYYuOUbbPLNmboWAHtfY",
  ],
  [
    "山田町",
    "03482",
    "https://muse.ai/s/mirai-gikai-yamada-machi-exl6xxxh2xc8nr2/2_XvCFBiUwSqoFfwlZIm2yIhCJibt_wIf4NyMXSRo9M",
  ],
  [
    "岩泉町",
    "03483",
    "https://muse.ai/s/mirai-gikai-iwaizumi-machi-xaxz6xxxh14xw9dg/yOTRyKTLUjvoAOr3pqLQpKSBYAMlWmlV-daytK4qEOo",
  ],
  [
    "田野畑村",
    "03484",
    "https://muse.ai/s/mirai-gikai-tanohata-mura-xpu6xxacxdxi8xbxd/Q6uwIwQUc5ya8Noya-lUxQkTcPhG1jWUAapPbC0aiag",
  ],
  [
    "普代村",
    "03485",
    "https://muse.ai/s/mirai-gikai-fudai-mura-hr6xxagxqxwixpxv/H3kXWUgrRJ_gJyibGrZbFslBufBcFdO6wlEY14-meB8",
  ],
  [
    "軽米町",
    "03501",
    "https://muse.ai/s/mirai-gikai-karumai-machi-mq6xxxh8xs8xrc4/sJMJTisxMsDXu1v0az4LQiZ7CRbAXQqsIKbN4SvlD-o",
  ],
  [
    "野田村",
    "03503",
    "https://muse.ai/s/mirai-gikai-noda-mura-xxw6xxjz5xsxd1f/V-uEp1XV-AzJHqHxFd4oTuSzNwaMeITYJMGVA5Sq5n0",
  ],
  [
    "九戸村",
    "03506",
    "https://muse.ai/s/mirai-gikai-kunohe-mura-fxj6xxj10xaxjlxd/svLYKcU8c0JE_L7rq3iJh1PwCPo75L30-Erxv5-mNsM",
  ],
  [
    "洋野町",
    "03507",
    "https://muse.ai/s/mirai-gikai-hirono-machi-nn6xxxhcxhxgsrxd/NEpoCUvh3AV58LZ-tHCFPYI8K-kSzsTTInl7ONgPIsA",
  ],
  [
    "一戸町",
    "03524",
    "https://muse.ai/s/mirai-gikai-ichinohe-machi-x0w6xxxhxcxqxkc31/rZRA_pSN0S8yIqPEyhtRgdhK3BSDtXsqhHFr6GYNWBs",
  ],
] as const;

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

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(IWATE_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      IWATE_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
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
