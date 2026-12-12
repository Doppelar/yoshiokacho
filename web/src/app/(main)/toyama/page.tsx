import type { Metadata } from "next";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { TOYAMA_MUNICIPALITIES } from "@/features/toyama-map/shared/municipalities";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.toyamaMap(), {
  title: "富山県の市町村 | みらい議会",
  description: "富山県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="富山県"
      prefectureCode="16"
      imageSrc="/img/toyama-municipality-map.svg"
      municipalities={TOYAMA_MUNICIPALITIES}
    />
  );
}
