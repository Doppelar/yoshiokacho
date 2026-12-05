import type { Metadata } from "next";
import { IWATE_MUNICIPALITIES } from "@/features/iwate-map/shared/municipalities";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";

export const metadata: Metadata = {
  title: "岩手県の市町村 | みらい議会",
  description: "岩手県の市町村地図から各自治体のみらい議会を選べます。",
};

export default function Page() {
  return (
    <RegionMapPage
      prefectureName="岩手県"
      prefectureCode="03"
      imageSrc="/img/iwate-municipality-map.svg"
      municipalities={IWATE_MUNICIPALITIES}
    />
  );
}
