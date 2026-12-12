import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NATIONAL_OG_IMAGE, NATIONAL_SITE_NAME } from "@/lib/seo/national-site";
import { SITE_URL } from "@/lib/site-url";

const title = NATIONAL_SITE_NAME;
const description =
  "全国の都道府県・市区町村のみらい議会を紹介。日本地図から都道府県・市町村を選び、各地域の議会情報を見られます。";
const image = NATIONAL_OG_IMAGE;

export const metadata: Metadata = {
  // 共有カードの画像URLや検索結果のURLには、このフォークの公開先を使う。
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "みらい議会 全国版",
    "みらい議会 地方版",
    "地方議会",
    "市町村",
    "議案",
  ],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    title,
    description,
    siteName: title,
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: image.url, alt: image.alt }],
  },
};

export default function JapanLayout({ children }: { children: ReactNode }) {
  return children;
}
