import type { Metadata, Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { HiroshimaMunicipalityMap } from "@/features/hiroshima-map/client/hiroshima-municipality-map";
import { DirectoryNotice } from "@/features/region-map/server/components/directory-notice";
import { PrefectureStructuredData } from "@/features/region-map/server/components/prefecture-structured-data";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.hiroshimaMap(), {
  title: "広島県の市町村 | みらい議会",
  description:
    "広島県の地図から市町村を選び、各自治体のみらい議会を開きます。現在は広島市、安芸高田市、福山市を公開しています。",
});

export default function HiroshimaMapPage() {
  return (
    <Container className="pt-24 pb-16 md:pt-12">
      <DirectoryNotice />
      <PrefectureStructuredData prefectureId="hiroshima" />
      <div className="mb-8 space-y-3">
        <Link
          href={routes.japanMap() as Route}
          className="text-sm font-bold underline underline-offset-2 hover:opacity-80"
        >
          みらい議会 全国版（全国の都道府県）を見る
        </Link>
        <p className="text-sm font-bold text-primary-accent">広島県</p>
        <h1 className="text-3xl font-bold leading-tight">市町村のみらい議会</h1>
        <p className="text-[15px] leading-7 text-black">
          地図上の名前、または一覧のリンクから市町村のみらい議会を開けます。広島市、安芸高田市、福山市は公開中です。ほかの市町村は準備中です。
        </p>
      </div>
      <HiroshimaMunicipalityMap />
    </Container>
  );
}
