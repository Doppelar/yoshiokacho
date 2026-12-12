import type { Metadata } from "next";
import { HYOGO_MUNICIPALITIES } from "@/features/hyogo-map/shared/municipalities";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.hyogoMap(), {
  title: "兵庫県の市町村 | みらい議会",
  description: "兵庫県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="兵庫県"
      prefectureCode="28"
      imageSrc="/img/hyogo-municipality-map.svg"
      municipalities={HYOGO_MUNICIPALITIES}
    />
  );
}
