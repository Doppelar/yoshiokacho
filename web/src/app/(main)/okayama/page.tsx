import type { Metadata } from "next";
import { OkayamaMapPage } from "@/features/okayama-map/server/components/okayama-map-page";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.okayamaMap(), {
  title: "岡山県の市町村 | みらい議会",
  description:
    "岡山県の市町村地図から各自治体のみらい議会を選べます。27市町村の公開ページを開けます。",
});

export default function Page() {
  return <OkayamaMapPage />;
}
