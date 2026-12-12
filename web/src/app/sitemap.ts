import type { MetadataRoute } from "next";
import { getBills } from "@/features/bills/server/loaders/get-bills";
import { PREFECTURE_MAP_PATHS } from "@/lib/prefecture-map-paths";
import { routes } from "@/lib/routes";
import { SITE_URL } from "@/lib/site-url";

/**
 * 検索エンジンに知らせる固定ページ。
 * 都道府県の市町村地図は routes から自動で集めるので、県を足しても追記不要。
 */
const STATIC_PATHS: readonly { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: routes.billsList(), priority: 0.9 },
  { path: routes.japanMap(), priority: 1 },
  { path: routes.municipalityCoverageHistory(), priority: 0.5 },
  { path: routes.localEditionUpdates(), priority: 0.5 },
  { path: routes.takasakiHome(), priority: 0.8 },
  { path: routes.takasakiQuestionCounts(), priority: 0.7 },
  { path: routes.otaHome(), priority: 0.8 },
  { path: routes.otaQuestionCounts(), priority: 0.7 },
  ...PREFECTURE_MAP_PATHS.map((path) => ({ path, priority: 0.7 })),
];

/**
 * 議案の取得に失敗しても sitemap 自体は返す。
 * 全部が500になると、固定ページまで検索エンジンに届かなくなるため。
 */
async function getBillsForSitemap() {
  try {
    return await getBills();
  } catch (error) {
    console.error("sitemap: 議案の取得に失敗しました", error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const bills = await getBillsForSitemap();

  return [
    ...STATIC_PATHS.map(({ path, priority }) => ({
      // ルート（"/"）だけは末尾スラッシュを付けない
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority,
    })),
    ...bills.map((bill) => ({
      url: `${SITE_URL}${routes.billDetail(bill.id)}`,
      lastModified: new Date(bill.updated_at),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
