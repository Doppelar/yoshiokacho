import type { Metadata } from "next";
import { NaganoMapPage } from "@/features/nagano-map/server/components/nagano-map-page";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.naganoMap(), {
  title: "長野県の市町村 | みらい議会",
  description:
    "長野県の市町村地図から各自治体のみらい議会を選べます。公開済みの市町村は今すぐ開けます。",
});

export default function Page() {
  return <NaganoMapPage />;
}
