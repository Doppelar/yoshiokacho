import { describe, expect, it } from "vitest";
import { SHIZUOKA_MUNICIPALITIES } from "./municipalities";

describe("静岡県の市町への公開リンク", () => {
  it.each([
    ["静岡市", "https://mirai-gikai-shizuoka.vercel.app/"],
    ["浜松市", "https://mirai-gikai-hamamatsu.vercel.app/"],
    ["沼津市", "https://mirai-numazu.com"],
    ["熱海市", "https://mirai-gikai-atami.vercel.app/"],
    ["富士宮市", "https://mirai-gikai-fujinomiya.vercel.app/"],
    ["伊東市", "https://mirai-gikai-ito.vercel.app/"],
    ["島田市", "https://mirai-gikai-shimada.vercel.app/"],
    ["富士市", "https://mirai-gikai-fuji.vercel.app/"],
    ["磐田市", "https://mirai-gikai-iwata.vercel.app/"],
    ["焼津市", "https://mirai-gikai-yaizu.vercel.app/"],
    ["掛川市", "https://mirai-gikai-kakegawa.vercel.app/"],
    ["藤枝市", "https://mirai-gikai-fujieda.vercel.app/"],
  ])("%sを指定されたサイトへ案内する", (name, href) => {
    expect(
      SHIZUOKA_MUNICIPALITIES.find((item) => item.name === name)
    ).toMatchObject({ status: "live", href, external: true });
  });

  it("浜松市は MUSE 版を別サイトとして併記する", () => {
    expect(
      SHIZUOKA_MUNICIPALITIES.find((item) => item.name === "浜松市")
        ?.additionalSites
    ).toEqual([
      {
        label: "別サイト",
        href: "https://muse.ai/s/mirai-gikai-hamamatsu-shi-ac79q4xwmxvxyc/EdEKFo3f6SXL-Bz3ONSTd2he2WJdVMCrOAjVwQHSsDc",
      },
    ]);
  });
});
