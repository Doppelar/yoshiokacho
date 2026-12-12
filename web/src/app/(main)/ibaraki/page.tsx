import type { Metadata } from "next";
import { IBARAKI_MUNICIPALITIES } from "@/features/ibaraki-map/shared/municipalities";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.ibarakiMap(), {
  title: "茨城県の市町村 | みらい議会",
  description: "茨城県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="茨城県"
      prefectureCode="08"
      imageSrc="/img/ibaraki-municipality-map.svg"
      municipalities={IBARAKI_MUNICIPALITIES}
    />
  );
}
