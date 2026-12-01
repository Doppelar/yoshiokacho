import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // API・開発用プレビュー・インタビューのプレビューは検索結果に載せない
      disallow: ["/api/", "/dev/", "/preview/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
