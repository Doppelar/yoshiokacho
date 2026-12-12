import type { Metadata, Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { DirectoryNotice } from "@/features/region-map/server/components/directory-notice";
import { PrefectureStructuredData } from "@/features/region-map/server/components/prefecture-structured-data";
import { TokyoMunicipalityMap } from "@/features/tokyo-map/client/tokyo-municipality-map";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.tokyoMap(), {
  title: "東京都の区市町村 | みらい議会",
  description:
    "東京都の地図から区市町村を選び、各自治体のみらい議会を開きます。現在は中央区、新宿区、世田谷区、品川区、大田区、足立区、墨田区、立川市を公開しています。",
});

export default function TokyoMapPage() {
  return (
    <Container className="pt-24 pb-16 md:pt-12">
      <DirectoryNotice />
      <PrefectureStructuredData prefectureId="tokyo" />
      <div className="mb-8 space-y-3">
        <Link
          href={routes.japanMap() as Route}
          className="text-sm font-bold underline underline-offset-2 hover:opacity-80"
        >
          みらい議会 全国版（全国の都道府県）を見る
        </Link>
        <p className="text-sm font-bold text-primary-accent">東京都</p>
        <h1 className="text-3xl font-bold leading-tight">
          区市町村のみらい議会
        </h1>
        <p className="text-[15px] leading-7 text-black">
          地図上の名前、または一覧のリンクから区市町村のみらい議会を開けます。中央区、新宿区、世田谷区、品川区、大田区、足立区、墨田区、立川市は公開中です。ほかの区市町村は準備中です。
        </p>
      </div>
      <TokyoMunicipalityMap />
    </Container>
  );
}
