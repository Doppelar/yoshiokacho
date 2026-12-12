import { describe, expect, it } from "vitest";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  collectionPageJsonLd,
  serializeJsonLd,
  webPageJsonLd,
  websiteJsonLd,
} from "./structured-data";

const SITE = "https://example.vercel.app";

describe("absoluteUrl", () => {
  it("サイト内のパスは絶対URLにし、外部URLはそのまま返す", () => {
    expect(absoluteUrl("/japan", SITE)).toBe(`${SITE}/japan`);
    expect(absoluteUrl("/", SITE)).toBe(`${SITE}/`);
    expect(absoluteUrl("https://muse.ai/s/x", SITE)).toBe(
      "https://muse.ai/s/x"
    );
  });
});

describe("構造化データ", () => {
  it("WebSite は全国版の名前とサイトのURLを持つ", () => {
    expect(websiteJsonLd(SITE)).toMatchObject({
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "みらい議会 全国版",
      url: `${SITE}/`,
    });
  });

  it("パンくずは順番と絶対URLを付ける", () => {
    expect(
      breadcrumbJsonLd(
        [
          { name: "みらい議会 全国版", path: "/japan" },
          { name: "群馬県", path: "/gunma" },
        ],
        SITE
      ).itemListElement
    ).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "みらい議会 全国版",
        item: `${SITE}/japan`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "群馬県",
        item: `${SITE}/gunma`,
      },
    ]);
  });

  it("一覧ページは載せるリンクを ItemList にまとめる", () => {
    const data = collectionPageJsonLd(
      {
        path: "/gunma",
        name: "群馬県の市町村のみらい議会",
        description: "説明",
        items: [
          { name: "高崎市", url: "/takasaki" },
          { name: "桐生市", url: "https://muse.ai/s/x" },
        ],
      },
      SITE
    );
    expect(data).toMatchObject({
      "@type": "CollectionPage",
      url: `${SITE}/gunma`,
      isPartOf: { "@id": `${SITE}/#website` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: 2,
        itemListElement: [
          { position: 1, name: "高崎市", url: `${SITE}/takasaki` },
          { position: 2, name: "桐生市", url: "https://muse.ai/s/x" },
        ],
      },
    });
  });

  it("WebPage はページのURLと説明を持つ", () => {
    expect(
      webPageJsonLd(
        { path: "/japan/x", name: "名前", description: "説明" },
        SITE
      )
    ).toMatchObject({ "@type": "WebPage", url: `${SITE}/japan/x` });
  });

  it("文字列に </script> があっても script 要素を閉じない", () => {
    expect(serializeJsonLd({ name: "</script>" })).not.toContain("</script>");
  });
});
