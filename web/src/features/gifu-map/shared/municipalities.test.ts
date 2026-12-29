import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { GIFU_MUNICIPALITIES } from "./municipalities";

describe("岐阜県の市町村への公開リンク", () => {
  it("全国地図の岐阜県は外部サイトではなく県内地図を開く", () => {
    const gifu = PREFECTURES.find((prefecture) => prefecture.id === "gifu");
    expect(gifu?.status).toBe("live");
    expect(gifu?.href).toBe(routes.gifuMap());
    expect(gifu?.external).not.toBe(true);
  });

  it("42市町村を全国の掲載率集計に登録する", () => {
    expect(GIFU_MUNICIPALITIES).toHaveLength(42);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.gifu).toBe(42);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "gifu"
      )?.municipalities
    ).toBe(GIFU_MUNICIPALITIES);
  });

  it("自治体コードは岐阜県（21）のものに揃える", () => {
    for (const item of GIFU_MUNICIPALITIES) {
      expect(item.id).toMatch(/^21\d{3}$/);
    }
  });

  it("高山市を指定されたサイトへ案内する", () => {
    expect(
      GIFU_MUNICIPALITIES.find((item) => item.id === "21203")
    ).toMatchObject({
      status: "live",
      href: "https://mirai-gikai-takayama.vercel.app/",
      external: true,
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-takayama-shi-xrn78axxxgeexpxn/xculebk0PVucNcjWrsY8cc7iVwrmicahjj8QuvoSGhI",
        },
      ],
    });
  });

  it.each([
    [
      "21213",
      "各務原市",
      "https://mirai-gikai-kakamigahara.vercel.app/",
      "https://muse.ai/s/mirai-gikai-kakamigahara-shi-hw6xvxv1jxaxixy7/8tlCsM-Dl3M9nF08HpCscSwioaPv81Ao5KvyHi5RFuw",
    ],
    [
      "21217",
      "飛騨市",
      "https://mirai-gikai-hida.vercel.app/",
      "https://muse.ai/s/mirai-gikai-hida-shi-xzxs73hxcxfehxexd/o7CKvTdFDUbpfSbA42xJXSlTvCFIXCWaeYTJHvxWncE",
    ],
    [
      "21220",
      "下呂市",
      "https://mirai-gikai-gero.vercel.app/",
      "https://muse.ai/s/mirai-gikai-gero-shi-ba73jkgbqnf/MiB4lJq-_DwGQBNIhw0ZgleYGXBW813W-X3v5M8kf6E",
    ],
  ])("%s %sは新しいサイトへ案内し、MUSE版を別サイトとして残す", (id, name, href, museHref) => {
    expect(GIFU_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
      additionalSites: [{ label: "別サイト", href: museHref }],
    });
  });

  it("岐阜市・大垣市・多治見市・関市・中津川市・美濃市、無断引用禁止の池田町、公式サイトが停止中の東白川村以外の34市町村を公開する", () => {
    expect(
      GIFU_MUNICIPALITIES.filter((item) => item.status !== "live").map(
        (item) => item.name
      )
    ).toEqual([
      "岐阜市",
      "大垣市",
      "多治見市",
      "関市",
      "中津川市",
      "美濃市",
      "池田町",
      "東白川村",
    ]);
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/gifu-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      GIFU_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
