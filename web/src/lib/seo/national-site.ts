import type { Metadata } from "next";

/** 全国版（/japan 以下と都道府県の市町村地図）のサイト名。 */
export const NATIONAL_SITE_NAME = "みらい議会 全国版";

/** 全国版の共有カード画像。 */
export const NATIONAL_OG_IMAGE = {
  url: "/img/local-edition-ogp.png",
  width: 1200,
  height: 630,
  alt: "みらい議会 全国版 — 全国の市町村のみらい議会",
} as const;

type PageMetadata = Omit<Metadata, "title" | "description"> & {
  title: string;
  description: string;
};

/**
 * 全国版のページのメタデータ。canonical と、そのページ自身のタイトル・説明の共有カードを付ける。
 * 共有カードを付けないと、ルートの「みらい議会＠吉岡町」のカードが引き継がれてしまう。
 */
export function nationalPageMetadata(
  path: string,
  metadata: PageMetadata
): Metadata {
  const { title, description } = metadata;
  return {
    ...metadata,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName: NATIONAL_SITE_NAME,
      title,
      description,
      url: path,
      images: [NATIONAL_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: NATIONAL_OG_IMAGE.url, alt: NATIONAL_OG_IMAGE.alt }],
    },
  };
}
