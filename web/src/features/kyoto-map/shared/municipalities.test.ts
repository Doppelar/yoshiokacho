import { describe, expect, it } from "vitest";
import { KYOTO_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "京都市",
    "26100",
    "https://muse.ai/s/mierumirai-kyoto-shi-ban-yxu6g2pxkovxtxo/Cc68nvIWYFZcg3NjqjR0E9E2S9UogAqcGxvjqrH5Btg",
  ],
  [
    "長岡京市",
    "26209",
    "https://muse.ai/s/mirai-gikai-nagaokakyou-shi-qo6xqwxdwixb7m/_x_CP2LKOq4hyPCvSSKkjvqN_TFkeprlv1Urq0U37Bc",
  ],
  ["八幡市", "26210", "https://hiromi-ohno.net/mierumirai/"],
  [
    "南丹市",
    "26213",
    "https://muse.ai/s/mirai-gikai-nantan-shi-xit6xebxtxexrax0xy/TWMvbVfsMm9KBEgYWzxoGy6ZWGZzSNvOR7S7004aauY",
  ],
] as const;

describe("京都府の市町村への公開リンク", () => {
  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(KYOTO_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      KYOTO_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });
});
