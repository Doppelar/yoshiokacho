import type { Metadata } from "next";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { YAMAGATA_MUNICIPALITIES } from "@/features/yamagata-map/shared/municipalities";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.yamagataMap(), {
  title: "山形県の市町村 | みらい議会",
  description: "山形県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="山形県"
      prefectureCode="06"
      imageSrc="/img/yamagata-municipality-map.svg"
      municipalities={YAMAGATA_MUNICIPALITIES}
    />
  );
}
