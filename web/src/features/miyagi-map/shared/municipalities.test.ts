import { describe, expect, it } from "vitest";
import { MIYAGI_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  ["仙台市", "04100", "https://mirai-gikai-sendai.vercel.app/"],
  ["石巻市", "04202", "https://mirai-gikai-ishinomaki.vercel.app/"],
  [
    "塩竈市",
    "04203",
    "https://muse.ai/s/mirai-gikai-shiogama-shi-txl6xd5xuxy37xxx0/xHK8iFj4JSlPyoxdwTKlIz0YmsB2VEE0vIyzJGrSb3U",
  ],
  ["気仙沼市", "04205", "https://mirai-gikai-kesennuma.vercel.app/"],
  ["白石市", "04206", "https://mirai-gikai-shiroishi-miyagi.vercel.app/"],
  ["名取市", "04207", "https://mirai-gikai-natori.vercel.app/"],
  ["角田市", "04208", "https://mirai-gikai-kakuda.vercel.app/"],
  ["多賀城市", "04209", "https://mirai-gikai-tagajo.vercel.app/"],
  ["岩沼市", "04211", "https://mirai-gikai-iwanuma-miyagi.vercel.app/"],
  ["登米市", "04212", "https://mirai-gikai-tome.vercel.app/"],
  ["栗原市", "04213", "https://mirai-gikai-kurihara.vercel.app/"],
  ["東松島市", "04214", "https://mirai-gikai-higashimatsushima.vercel.app/"],
  ["大崎市", "04215", "https://mirai-gikai-osaki.vercel.app/"],
  ["富谷市", "04216", "https://mirai-gikai-tomiya.vercel.app/"],
  ["蔵王町", "04301", "https://mirai-gikai-zao.vercel.app/"],
  ["七ヶ宿町", "04302", "https://mirai-gikai-shichikashuku.vercel.app/"],
  ["大河原町", "04321", "https://mirai-gikai-ogawara.vercel.app/"],
  ["村田町", "04322", "https://mirai-gikai-murata.vercel.app/"],
  ["柴田町", "04323", "https://mirai-gikai-shibata.vercel.app/"],
  ["川崎町", "04324", "https://mirai-gikai-kawasaki.vercel.app/"],
  ["丸森町", "04341", "https://mirai-gikai-marumori.vercel.app/"],
  ["亘理町", "04361", "https://mirai-gikai-watari.vercel.app/"],
  ["山元町", "04362", "https://mirai-gikai-yamamoto.vercel.app/"],
  ["松島町", "04401", "https://mirai-gikai-matsushima.vercel.app/"],
  ["七ヶ浜町", "04404", "https://mirai-gikai-shichigahama.vercel.app/"],
  ["利府町", "04406", "https://mirai-gikai-rifu.vercel.app/"],
  ["大和町", "04421", "https://mirai-gikai-taiwa.vercel.app/"],
  ["大郷町", "04422", "https://mirai-gikai-osato.vercel.app/"],
  ["大衡村", "04424", "https://mirai-gikai-ohira.vercel.app/"],
  ["色麻町", "04444", "https://mirai-gikai-shikama.vercel.app/"],
  ["加美町", "04445", "https://mirai-gikai-kami.vercel.app/"],
  ["涌谷町", "04501", "https://mirai-gikai-wakuya.vercel.app/"],
  ["美里町", "04505", "https://mirai-gikai-misato.vercel.app/"],
  ["女川町", "04581", "https://mirai-gikai-onagawa.vercel.app/"],
  ["南三陸町", "04606", "https://mirai-gikai-minamisanriku.vercel.app/"],
] as const;

describe("宮城県の市町村への公開リンク", () => {
  it("女川町は新しいサイトを開き、MUSE版を別サイトとして併記する", () => {
    expect(
      MIYAGI_MUNICIPALITIES.find((item) => item.id === "04581")
    ).toMatchObject({
      href: "https://mirai-gikai-onagawa.vercel.app/",
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-onagawacho-xwxv73xs13xs8xpxo/prZMwBh7imkCr0YKowM05CDKa-M6z8GwkvlY6jtueEw",
        },
      ],
    });
  });

  it("東松島市は新しいサイトを開き、MUSE版を別サイトとして併記する", () => {
    expect(
      MIYAGI_MUNICIPALITIES.find((item) => item.id === "04214")
    ).toMatchObject({
      href: "https://mirai-gikai-higashimatsushima.vercel.app/",
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-higashimatsushima-shi-ixq75lxeq80xac/Jr6pxribEtAcYOLAOSUoM7dXdVKDFKsL_sT5dqsXGM8",
        },
      ],
    });
  });

  it("登米市は新しいサイトを開き、MUSE版を別サイトとして併記する", () => {
    expect(
      MIYAGI_MUNICIPALITIES.find((item) => item.id === "04212")
    ).toMatchObject({
      href: "https://mirai-gikai-tome.vercel.app/",
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-tome-shi-oe74xq2xfvixsxk/MU4WKQZyqhpl_G3cBJw19HdgSuxT_iPIh6UMOJI9j5s",
        },
      ],
    });
  });

  it("石巻市は新しいサイトを開き、MUSE版を別サイトとして併記する", () => {
    expect(
      MIYAGI_MUNICIPALITIES.find((item) => item.id === "04202")
    ).toMatchObject({
      href: "https://mirai-gikai-ishinomaki.vercel.app/",
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-ishinomaki-shi-hxd70xnm52xgxlh/ne7BJZrnOYL2iVQVk29V1KqGQpT4Ndmgs7eFD4WKMUc",
        },
      ],
    });
  });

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
