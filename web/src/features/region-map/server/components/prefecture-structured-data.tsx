import "server-only";

import { JsonLdScript } from "@/components/seo/json-ld";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { NATIONAL_SITE_NAME } from "@/lib/seo/national-site";
import {
  breadcrumbJsonLd,
  collectionPageJsonLd,
} from "@/lib/seo/structured-data";

/** 都道府県の市町村地図ページの構造化データ（パンくずと、公開済みの市町村の一覧）。 */
export function PrefectureStructuredData({
  prefectureId,
}: {
  prefectureId: string;
}) {
  const prefecture = PREFECTURES.find((item) => item.id === prefectureId);
  if (!prefecture?.href || prefecture.external) return null;
  const items = MUNICIPALITY_COVERAGE_REGIONS.filter(
    (region) => region.prefectureId === prefectureId
  ).flatMap((region) =>
    region.municipalities.flatMap((municipality) => {
      const href = municipality.href?.trim();
      return municipality.status === "live" && href
        ? [{ name: municipality.name, url: href }]
        : [];
    })
  );
  const name = `${prefecture.name}の市町村のみらい議会`;
  return (
    <JsonLdScript
      data={[
        collectionPageJsonLd({
          path: prefecture.href,
          name,
          description: `${prefecture.name}の地図と一覧から、市町村のみらい議会を探せます。`,
          items,
        }),
        breadcrumbJsonLd([
          { name: NATIONAL_SITE_NAME, path: routes.japanMap() },
          { name: prefecture.name, path: prefecture.href },
        ]),
      ]}
    />
  );
}
