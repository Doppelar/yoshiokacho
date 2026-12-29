import { describe, expect, it } from "vitest";
import { SHIZUOKA_MUNICIPALITIES } from "./municipalities";

describe("静岡県の市町への公開リンク", () => {
  it.each([
    ["静岡市", "https://mirai-gikai-shizuoka.vercel.app/"],
    ["浜松市", "https://mirai-gikai-hamamatsu.vercel.app/"],
    ["沼津市", "https://mirai-gikai-numazu.vercel.app/"],
    ["熱海市", "https://mirai-gikai-atami.vercel.app/"],
    ["富士宮市", "https://mirai-gikai-fujinomiya.vercel.app/"],
    ["伊東市", "https://mirai-gikai-ito.vercel.app/"],
    ["島田市", "https://mirai-gikai-shimada.vercel.app/"],
    ["富士市", "https://mirai-gikai-fuji.vercel.app/"],
    ["磐田市", "https://mirai-gikai-iwata.vercel.app/"],
    ["焼津市", "https://mirai-gikai-yaizu.vercel.app/"],
    ["掛川市", "https://mirai-gikai-kakegawa.vercel.app/"],
    ["藤枝市", "https://mirai-gikai-fujieda.vercel.app/"],
    ["御殿場市", "https://mirai-gikai-gotemba.vercel.app/"],
    ["袋井市", "https://mirai-gikai-fukuroi.vercel.app/"],
    ["下田市", "https://mirai-gikai-shimoda.vercel.app/"],
    ["裾野市", "https://mirai-gikai-susono.vercel.app/"],
    ["湖西市", "https://mirai-gikai-kosai.vercel.app/"],
    ["伊豆市", "https://mirai-gikai-izu.vercel.app/"],
    ["御前崎市", "https://mirai-gikai-omaezaki.vercel.app/"],
    ["菊川市", "https://mirai-gikai-kikugawa.vercel.app/"],
    ["伊豆の国市", "https://mirai-gikai-izunokuni.vercel.app/"],
    ["牧之原市", "https://mirai-gikai-makinohara.vercel.app/"],
    ["東伊豆町", "https://mirai-gikai-higashiizu.vercel.app/"],
    ["河津町", "https://mirai-gikai-kawazu.vercel.app/"],
    ["南伊豆町", "https://mirai-gikai-minamiizu.vercel.app/"],
    ["松崎町", "https://mirai-gikai-matsuzaki.vercel.app/"],
    ["西伊豆町", "https://mirai-gikai-nishiizu.vercel.app/"],
    ["函南町", "https://mirai-gikai-kannami.vercel.app/"],
    ["清水町", "https://mirai-gikai-shimizu.vercel.app/"],
    ["小山町", "https://mirai-gikai-oyama.vercel.app/"],
    ["吉田町", "https://mirai-gikai-yoshida.vercel.app/"],
    ["川根本町", "https://mirai-gikai-kawanehon.vercel.app/"],
    ["森町", "https://mirai-gikai-mori.vercel.app/"],
    ["三島市", "https://mirai-gikai-mishima.vercel.app/"],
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

  it("沼津市はこれまでのサイトを別サイトとして併記する", () => {
    expect(
      SHIZUOKA_MUNICIPALITIES.find((item) => item.name === "沼津市")
        ?.additionalSites
    ).toEqual([{ label: "別サイト", href: "https://mirai-numazu.com" }]);
  });

  it("二次利用の確認中の長泉町を除く34市町を公開済みにする", () => {
    expect(SHIZUOKA_MUNICIPALITIES).toHaveLength(35);
    expect(
      SHIZUOKA_MUNICIPALITIES.filter((item) => item.status !== "live").map(
        (item) => item.name
      )
    ).toEqual(["長泉町"]);
  });
});
