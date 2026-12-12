import type { Metadata, Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { ChibaMunicipalityMap } from "@/features/chiba-map/client/chiba-municipality-map";
import { CHIBA_MUNICIPALITIES } from "@/features/chiba-map/shared/municipalities";
import { DirectoryNotice } from "@/features/region-map/server/components/directory-notice";
import { PrefectureStructuredData } from "@/features/region-map/server/components/prefecture-structured-data";
import { formatLiveMunicipalityNames } from "@/features/region-map/shared/utils/live-municipality-names";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

const liveNames = formatLiveMunicipalityNames(CHIBA_MUNICIPALITIES);

export const metadata: Metadata = nationalPageMetadata(routes.chibaMap(), {
  title: "千葉県の市町村 | みらい議会",
  description: `千葉県の地図から市町村を選び、各自治体のみらい議会を開きます。現在は${liveNames}を公開しています。`,
});

export default function ChibaMapPage() {
  return (
    <Container className="pt-24 pb-16 md:pt-12">
      <DirectoryNotice />
      <PrefectureStructuredData prefectureId="chiba" />
      <div className="mb-8 space-y-3">
        <Link
          href={routes.japanMap() as Route}
          className="text-sm font-bold underline underline-offset-2 hover:opacity-80"
        >
          みらい議会 全国版（全国の都道府県）を見る
        </Link>
        <p className="text-sm font-bold text-primary-accent">千葉県</p>
        <h1 className="text-3xl font-bold leading-tight">市町村のみらい議会</h1>
        <p className="text-[15px] leading-7 text-black">
          地図上の名前、または一覧のリンクから市町村のみらい議会を開けます。
          {liveNames}は公開中です。ほかの市町村は準備中です。
        </p>
      </div>
      <ChibaMunicipalityMap />
    </Container>
  );
}
