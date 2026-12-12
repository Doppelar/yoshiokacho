import type { Metadata } from "next";
import { RegionMapPage } from "@/features/region-map/server/components/region-map-page";
import { SHIMANE_MUNICIPALITIES } from "@/features/shimane-map/shared/municipalities";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.shimaneMap(), {
  title: "島根県の市町村 | みらい議会",
  description: "島根県の市町村地図から各自治体のみらい議会を選べます。",
});

export default function Page() {
  return (
    <RegionMapPage
      portalHref="https://muse.ai/s/mirai-gikai-shimane-xee6sxnxgxb1xexsxs/Eu9aD605Qn5tAmBRip5STTAhbYBjzFJ-lgpiAfKGtkQ"
      prefectureName="島根県"
      prefectureCode="32"
      imageSrc="/img/shimane-municipality-map.svg"
      municipalities={SHIMANE_MUNICIPALITIES}
    />
  );
}
