import type { Metadata } from "next";
import { FUKUI_MUNICIPALITIES } from "@/features/fukui-map/shared/municipalities";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.fukuiMap(), {
  title: "福井県の市町村 | みらい議会",
  description: "福井県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="福井県"
      prefectureCode="18"
      imageSrc="/img/fukui-municipality-map.svg"
      municipalities={FUKUI_MUNICIPALITIES}
    />
  );
}
