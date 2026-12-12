import type { Metadata } from "next";
import { GIFU_MUNICIPALITIES } from "@/features/gifu-map/shared/municipalities";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.gifuMap(), {
  title: "岐阜県の市町村 | みらい議会",
  description: "岐阜県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="岐阜県"
      prefectureCode="21"
      imageSrc="/img/gifu-municipality-map.svg"
      municipalities={GIFU_MUNICIPALITIES}
    />
  );
}
