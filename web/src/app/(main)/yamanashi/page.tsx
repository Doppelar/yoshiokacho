import type { Metadata } from "next";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { YAMANASHI_MUNICIPALITIES } from "@/features/yamanashi-map/shared/municipalities";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.yamanashiMap(), {
  title: "山梨県の市町村 | みらい議会",
  description: "山梨県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="山梨県"
      prefectureCode="19"
      imageSrc="/img/yamanashi-municipality-map.svg"
      municipalities={YAMANASHI_MUNICIPALITIES}
    />
  );
}
