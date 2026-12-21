import type { Metadata } from "next";
import { NAGASAKI_MUNICIPALITIES } from "@/features/nagasaki-map/shared/municipalities";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.nagasakiMap(), {
  title: "長崎県の市町村 | みらい議会",
  description: "長崎県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="長崎県"
      prefectureCode="42"
      imageSrc="/img/nagasaki-municipality-map.svg"
      municipalities={NAGASAKI_MUNICIPALITIES}
    />
  );
}
