import type { Metadata } from "next";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { WAKAYAMA_MUNICIPALITIES } from "@/features/wakayama-map/shared/municipalities";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.wakayamaMap(), {
  title: "和歌山県の市町村 | みらい議会",
  description: "和歌山県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="和歌山県"
      prefectureCode="30"
      imageSrc="/img/wakayama-municipality-map.svg"
      municipalities={WAKAYAMA_MUNICIPALITIES}
    />
  );
}
