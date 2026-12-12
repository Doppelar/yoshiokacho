import type { Metadata, Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { GunmaMunicipalityMap } from "@/features/gunma-map/client/gunma-municipality-map";
import { DirectoryNotice } from "@/features/region-map/server/components/directory-notice";
import { PrefectureStructuredData } from "@/features/region-map/server/components/prefecture-structured-data";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.gunmaMap(), {
  title: "群馬県の市町村 | みらい議会",
  description:
    "群馬県の地図から市町村を選び、各自治体のみらい議会を開きます。公開済みの市町村は、地図または一覧から開けます。",
});

export default function GunmaMapPage() {
  return (
    <Container className="pt-24 pb-16 md:pt-12">
      <DirectoryNotice />
      <PrefectureStructuredData prefectureId="gunma" />
      <div className="mb-8 space-y-3">
        <Link
          href={routes.japanMap() as Route}
          className="text-sm font-bold underline underline-offset-2 hover:opacity-80"
        >
          みらい議会 全国版（全国の都道府県）を見る
        </Link>
        <p className="text-sm font-bold text-primary-accent">群馬県</p>
        <h1 className="text-3xl font-bold leading-tight">市町村のみらい議会</h1>
        <p className="text-[15px] leading-7 text-black">
          地図上の名前、または一覧のリンクから市町村のみらい議会を開けます。公開済みの市町村は今すぐ開けます。ほかの市町村は準備中です。
        </p>
      </div>
      <GunmaMunicipalityMap />
    </Container>
  );
}
