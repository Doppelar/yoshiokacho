import { describe, expect, it } from "vitest";
import { SAITAMA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  ["熊谷市", "kumagaya", "https://mirai-gikai-kumagaya-tamuchi76.vercel.app/"],
  ["所沢市", "tokorozawa", "https://mirai-gikai-tokorozawa.vercel.app/"],
  ["草加市", "soka", "https://mirai-gikai-saitama.github.io/soka/"],
  ["八潮市", "yashio", "https://mirai-gikai-yashio-city.vercel.app/"],
] as const;

describe("埼玉県の市町村への公開リンク", () => {
  it("熊谷市は新しいサイトを開き、MUSE版を別サイトとして併記する", () => {
    expect(
      SAITAMA_MUNICIPALITIES.find((item) => item.id === "kumagaya")
    ).toMatchObject({
      href: "https://mirai-gikai-kumagaya-tamuchi76.vercel.app/",
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-kumagaya-shi-xrxu6xgmxgjewxjh/GBiQ1gPUvXY6aM9bNZ85JfI_nP3Oc4NnK7e8Qrp8h5M",
        },
      ],
    });
  });

  it("草加市は新しいサイトを開き、MUSE版を別サイトとして併記する", () => {
    expect(
      SAITAMA_MUNICIPALITIES.find((item) => item.id === "soka")
    ).toMatchObject({
      href: "https://mirai-gikai-saitama.github.io/soka/",
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-soka-shi-xixe6xttm46xlxz4/sJjp4w5dDQ5thltMJ1dcTsKxEgS-XjCJSSBNOK692Ys",
        },
      ],
    });
  });
  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(SAITAMA_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject(
      { name, status: "live", href, external: true }
    );
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      SAITAMA_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });
});
