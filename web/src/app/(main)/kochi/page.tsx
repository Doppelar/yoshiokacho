import type { Metadata } from "next";
import { KOCHI_MUNICIPALITIES } from "@/features/kochi-map/shared/municipalities";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.kochiMap(), {
  title: "高知県の市町村 | みらい議会",
  description: "高知県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="高知県"
      prefectureCode="39"
      imageSrc="/img/kochi-municipality-map.svg"
      municipalities={KOCHI_MUNICIPALITIES}
    />
  );
}
