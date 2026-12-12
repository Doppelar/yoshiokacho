import type { MetadataRoute } from "next";

/**
 * robots.txt の内容。
 * プレビュー環境は Vercel の認証で守られているが、設定が外れても本番と重複して
 * 検索結果に載らないよう、プレビューと明示されたときだけクロールを止める。
 */
export function buildRobots(
  vercelEnv: string | undefined,
  siteUrl: string
): MetadataRoute.Robots {
  if (vercelEnv === "preview") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // API・開発用プレビュー・インタビューのプレビューは検索結果に載せない
      disallow: ["/api/", "/dev/", "/preview/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
