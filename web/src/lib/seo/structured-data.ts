import { SITE_URL } from "../site-url";
import { NATIONAL_SITE_NAME } from "./national-site";

/** 検索エンジン向けの構造化データ（schema.org、JSON-LD）。 */
export type JsonLd = Record<string, unknown>;

type Crumb = { name: string; path: string };
type ListItem = { name: string; url: string };

/** サイト内のパスを絶対URLにする。外部サイトのURLはそのまま返す。 */
export function absoluteUrl(pathOrUrl: string, siteUrl = SITE_URL): string {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  return pathOrUrl === "/" ? `${siteUrl}/` : `${siteUrl}${pathOrUrl}`;
}

export function websiteJsonLd(siteUrl = SITE_URL): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: NATIONAL_SITE_NAME,
    alternateName: ["みらい議会 地方版", "みらい議会 全国"],
    url: `${siteUrl}/`,
    inLanguage: "ja",
  };
}

export function breadcrumbJsonLd(
  crumbs: readonly Crumb[],
  siteUrl = SITE_URL
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path, siteUrl),
    })),
  };
}

type PageInput = {
  path: string;
  name: string;
  description: string;
};

export function webPageJsonLd(page: PageInput, siteUrl = SITE_URL): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.name,
    description: page.description,
    url: absoluteUrl(page.path, siteUrl),
    inLanguage: "ja",
    isPartOf: { "@id": `${siteUrl}/#website` },
  };
}

/** 一覧のページ（全国の都道府県、都道府県の市町村）。items は一覧に載せる公開済みのリンク。 */
export function collectionPageJsonLd(
  page: PageInput & { items: readonly ListItem[] },
  siteUrl = SITE_URL
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: page.name,
    description: page.description,
    url: absoluteUrl(page.path, siteUrl),
    inLanguage: "ja",
    isPartOf: { "@id": `${siteUrl}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: page.items.length,
      itemListElement: page.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.url, siteUrl),
      })),
    },
  };
}

/** <script type="application/ld+json"> に入れる文字列。</script> で閉じられないよう < を逃がす。 */
export function serializeJsonLd(data: JsonLd | readonly JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
