import { describe, expect, it } from "vitest";
import { MIYAGI_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "仙台市",
    "04100",
    "https://muse.ai/s/mirai-gikai-sendai-shi-zm6xjgt7txfxjb/SPITCqHLZQVQPYGE8upgvFMoMny1qY56Jr8tbK-yjTI",
  ],
  [
    "石巻市",
    "04202",
    "https://muse.ai/s/mirai-gikai-ishinomaki-shi-hxd70xnm52xgxlh/ne7BJZrnOYL2iVQVk29V1KqGQpT4Ndmgs7eFD4WKMUc",
  ],
  [
    "塩竈市",
    "04203",
    "https://muse.ai/s/mirai-gikai-shiogama-shi-txl6xd5xuxy37xxx0/xHK8iFj4JSlPyoxdwTKlIz0YmsB2VEE0vIyzJGrSb3U",
  ],
  [
    "気仙沼市",
    "04205",
    "https://muse.ai/s/mirai-gikai-kesennuma-shi-xjc6x0cxfhxixoxhxf/zKv3m17B3jEFAZOM9EaLdiLw_O7ZTG-st9aK9BxYCnc",
  ],
  [
    "多賀城市",
    "04209",
    "https://muse.ai/s/mirai-gikai-tagajo-shi-kxb6xqxrrxvexu5xa/-dggdASfRIp89-51NDae2i2KG0L4K56UrxLEu02itQQ",
  ],
  [
    "登米市",
    "04212",
    "https://muse.ai/s/mirai-gikai-tome-shi-xvs6xwxi19xzxgaf/lkmJlUjco8NBQ2Cu_ZSmY5W1_mFptHEg8oNVdqircR8",
  ],
] as const;

describe("宮城県の市町村への公開リンク", () => {
  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(MIYAGI_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      MIYAGI_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });
});
