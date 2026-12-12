import type { Metadata } from "next";
import { KUMAMOTO_MUNICIPALITIES } from "@/features/kumamoto-map/shared/municipalities";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.kumamotoMap(), {
  title: "熊本県の市町村 | みらい議会",
  description: "熊本県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="熊本県"
      prefectureCode="43"
      imageSrc="/img/kumamoto-municipality-map.svg"
      municipalities={KUMAMOTO_MUNICIPALITIES}
    />
  );
}
