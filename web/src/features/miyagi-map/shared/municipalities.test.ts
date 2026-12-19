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
  [
    "気仙沼市",
    "04205",
    "https://muse.ai/s/mirai-gikai-kesennuma-shi-xjc6x0cxfhxixoxhxf/zKv3m17B3jEFAZOM9EaLdiLw_O7ZTG-st9aK9BxYCnc",
  ],
  [
    "白石市",
    "04206",
    "https://muse.ai/s/mirai-gikai-shiroishi-shi-hu74xusxvuz9d/Oci3Xu6-iCLX6Kuh-LfP88jk-LEaWzuQsOVL23spyrY",
  ],
  ["名取市", "04207", "https://mirai-gikai-natori.vercel.app/"],
  ["多賀城市", "04209", "https://mirai-gikai-tagajo.vercel.app/"],
  ["登米市", "04212", "https://mirai-gikai-tome.vercel.app/"],
  ["東松島市", "04214", "https://mirai-gikai-higashimatsushima.vercel.app/"],
  [
    "大崎市",
    "04215",
    "https://muse.ai/s/mirai-gikai-osaki-shi-xbu713mobhxtx0/NicOKgq9Cfc7zouHxhfyey28wFEHmkcB-DWeHa7DEoU",
  ],
  [
    "富谷市",
    "04216",
    "https://muse.ai/s/mirai-gikai-tomiya-shi-aq75jaxxxoxk1e/8biQ8mONF_fAAV9fgSVaiuA05xiNZjNgYKGe1e7m_mc",
  ],
  [
    "川崎町",
    "04324",
    "https://muse.ai/s/mirai-gikai-kawasaki-machi-xvxt74xpxeuxw8xuxp/GBGZNeoGoVT5-oJX07iDIniWcppm96c83KWor87SkVU",
  ],
  [
    "利府町",
    "04406",
    "https://muse.ai/s/mirai-gikai-rifu-cho-xixu75n5u1hxlxy/nbFRZYIRu2JcDuLN42oXCuK8hihMf9bcMDSGHMmynBs",
  ],
  ["女川町", "04581", "https://mirai-gikai-onagawa.vercel.app/"],
  [
    "南三陸町",
    "04606",
    "https://muse.ai/s/mirai-gikai-minamisanriku-cho-xlf75q9xk8exgxr/FKdaPXmtknYCAcJX7tZVa16tRG_dacqTSvVu5vFsF4g",
  ],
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
