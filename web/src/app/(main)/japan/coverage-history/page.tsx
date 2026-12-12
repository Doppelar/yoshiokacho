import type { Metadata } from "next";
import { JsonLdScript } from "@/components/seo/json-ld";
import { CoverageHistoryBoard } from "@/features/japan-map/server/components/coverage-history-board";
import { routes } from "@/lib/routes";
import {
  NATIONAL_SITE_NAME,
  nationalPageMetadata,
} from "@/lib/seo/national-site";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = nationalPageMetadata(
  routes.municipalityCoverageHistory(),
  {
    title: "掲載自治体数の推移 | みらい議会",
    description:
      "みらい議会を公開している市区町村の数が、どのように増えてきたかをMUSE版とみらい議会地方版に分けて記録しています。",
  }
);

export default function Page() {
  return (
    <>
      <JsonLdScript
        data={[
          webPageJsonLd({
            path: routes.municipalityCoverageHistory(),
            name: "掲載自治体数の推移",
            description: String(metadata.description),
          }),
          breadcrumbJsonLd([
            { name: NATIONAL_SITE_NAME, path: routes.japanMap() },
            {
              name: "掲載自治体数の推移",
              path: routes.municipalityCoverageHistory(),
            },
          ]),
        ]}
      />
      <CoverageHistoryBoard />
    </>
  );
}
