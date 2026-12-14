import { describe, expect, it } from "vitest";
import { HOKKAIDO_MUNICIPALITIES } from "./municipalities";

/**
 * 公開済みの全市町村。データの並び順に合わせる。
 * 179市町村あり案内先は個別に挙げないので、公開範囲だけをここで固定する。
 */
const LIVE_NAMES = [
  "札幌市",
  "函館市",
  "旭川市",
  "室蘭市",
  "釧路市",
  "帯広市",
  "北見市",
  "夕張市",
  "岩見沢市",
  "網走市",
  "留萌市",
  "苫小牧市",
  "稚内市",
  "美唄市",
  "江別市",
  "赤平市",
  "紋別市",
  "士別市",
  "名寄市",
  "三笠市",
  "根室市",
  "千歳市",
  "滝川市",
  "砂川市",
  "深川市",
  "富良野市",
  "登別市",
  "伊達市",
  "北広島市",
  "石狩市",
  "新篠津村",
  "島牧村",
  "真狩村",
  "留寿都村",
  "泊村",
  "神恵内村",
  "赤井川村",
  "愛別町",
  "占冠村",
  "音威子府村",
  "初山別村",
  "猿払村",
  "西興部村",
  "えりも町",
  "中札内村",
  "更別村",
  "足寄町",
  "陸別町",
  "浦幌町",
  "釧路町",
  "厚岸町",
  "浜中町",
  "標茶町",
  "弟子屈町",
  "鶴居村",
  "白糠町",
  "別海町",
  "中標津町",
  "標津町",
  "羅臼町",
];

describe("北海道の市町村への公開リンク", () => {
  it.each([
    [
      "砂川市",
      "01226",
      "https://muse.ai/s/mirai-gikai-sunagawa-shi-xuxq6xwxixlxjxixbxaxk/m6FNq8tqTl1Gt9ImUSjftNv9G9ZJ5LpwloP8Y2x283A",
    ],
    [
      "富良野市",
      "01229",
      "https://muse.ai/s/mirai-gikai-furano-shi-yxh78axx02xnnm/syq5VbIUZ_B6GbE-oy9hTX8wUzM7_1YxIk92mZ-lre8",
    ],
    [
      "北広島市",
      "01234",
      "https://muse.ai/s/mirai-gikai-kitahiroshima-shi-pxw6xwxjfxuvcxfd/uDnU3rQpZk9YO2vldNLznJuMIbgHJqBKj-mrv0d8pDI",
    ],
  ])("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(
      HOKKAIDO_MUNICIPALITIES.find((item) => item.id === id)
    ).toMatchObject({ name, status: "live", href, external: true });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      HOKKAIDO_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_NAMES);
  });
});
