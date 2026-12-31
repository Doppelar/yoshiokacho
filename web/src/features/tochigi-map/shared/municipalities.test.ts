import { describe, expect, it } from "vitest";
import { TOCHIGI_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "鹿沼市",
    "09205",
    "https://muse.ai/s/mirai-gikai-kanuma-shi-xsxx6xv4gxhxmyixy/oZl9bWVqN-9TcR9C-ary5Ys-_3SFyrABapXZYdjUhx0",
  ],
  [
    "日光市",
    "09206",
    "https://muse.ai/s/mirai-gikai-nikko-shi-xqxe6xxxwacsxdku/n5wIeiIcxk8ODv8nSZeMOoyFB90KKDrv1LsCddQuxME",
  ],
  [
    "矢板市",
    "09211",
    "https://muse.ai/s/mirai-gikai-yaita-shi-gxp7nxlxp8xmsxzxy/vNhVCMrsSrXBEFG2y1XIFbFlhLWaWpIGkf3BbmyihzA",
  ],
  [
    "さくら市",
    "09214",
    "https://muse.ai/s/mirai-gikai-sakura-shi-ec7exixtssxhr6/voh3xUKKpGT5zzBf63s8GbKTr53SomD-5SbW10hKCjY",
  ],
  [
    "下野市",
    "09216",
    "https://muse.ai/s/mirai-gikai-shimotsuke-shi-pi6xwmxzxfxxxi0xx/jG7t2xwKPfGC0ThdfKRViYsDZIog8F18WwSxaipoJCk",
  ],
  ["上三川町", "09301", "https://mirai-gikai-kaminokawa.vercel.app/"],
  [
    "芳賀町",
    "09345",
    "https://muse.ai/s/mirai-gikai-haga-machi-vxv7af1rqovxp/L89p4Rl67jRm1ws89XfXTJDU37eBZ5ZMjciNE5y4rhU",
  ],
  ["那須町", "09407", "https://mirai-gikai-nasu.vercel.app/"],
  [
    "那珂川町",
    "09411",
    "https://muse.ai/s/mirai-gikai-nakagawa-machi-jxp7aedmsxbxpxp/trQ6rXZ9je1930nDfA6nMFykbN3h63r2q4mNnXhGtX8",
  ],
] as const;

describe("栃木県の市町村への公開リンク", () => {
  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(TOCHIGI_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject(
      {
        name,
        status: "live",
        href,
        external: true,
      }
    );
  });

  it("無断引用禁止の宇都宮市・栃木市・益子町はリンクを外す", () => {
    for (const id of ["09201", "09203", "09342"]) {
      const item = TOCHIGI_MUNICIPALITIES.find((entry) => entry.id === id);
      expect(item?.href).toBeUndefined();
      expect(item?.additionalSites).toBeUndefined();
    }
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      TOCHIGI_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });
});
