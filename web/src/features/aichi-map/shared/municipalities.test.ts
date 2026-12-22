import { describe, expect, it } from "vitest";
import { AICHI_MUNICIPALITIES } from "./municipalities";

describe("愛知県の市町村への公開リンク", () => {
  it.each([
    ["豊橋市", "https://mirai-gikai-toyohashi.vercel.app/"],
    ["岡崎市", "https://mirai-gikai-okazaki.vercel.app/"],
    ["一宮市", "https://mirai-gikai-ichinomiya.vercel.app/"],
    ["瀬戸市", "https://mirai-gikai-seto.vercel.app/"],
    ["半田市", "https://mirai-gikai-handa.vercel.app/"],
    ["春日井市", "https://mirai-gikai-kasugai.vercel.app/"],
    ["豊川市", "https://mirai-gikai-toyokawa.vercel.app/"],
    ["津島市", "https://mirai-gikai-tsushima.vercel.app/"],
    ["碧南市", "https://mirai-gikai-hekinan.vercel.app/"],
    ["刈谷市", "https://mirai-gikai-kariya.vercel.app/"],
  ])("%sを指定されたサイトへ案内する", (name, href) => {
    expect(
      AICHI_MUNICIPALITIES.find((item) => item.name === name)
    ).toMatchObject({ status: "live", href, external: true });
  });

  it("一宮市は MUSE 版を別サイトとして併記する", () => {
    expect(
      AICHI_MUNICIPALITIES.find((item) => item.name === "一宮市")
        ?.additionalSites
    ).toEqual([
      {
        label: "別サイト",
        href: "https://muse.ai/s/mirai-gikai-ichinomiya-shi-xnb6xgmoxuxvxtxuxx/y3cxODPsQx6alhFfQppcGXqFVlrnCPkBp7Yxb65vyJo",
      },
    ]);
  });
});
