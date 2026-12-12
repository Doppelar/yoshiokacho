import type { Metadata, Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Button } from "@/components/ui/button";
import { KanagawaMunicipalityMap } from "@/features/kanagawa-map/client/kanagawa-municipality-map";
import {
  KANAGAWA_MUNICIPALITIES,
  KANAGAWA_PREF_COUNCIL_HREF,
} from "@/features/kanagawa-map/shared/municipalities";
import { DirectoryNotice } from "@/features/region-map/server/components/directory-notice";
import { PrefectureStructuredData } from "@/features/region-map/server/components/prefecture-structured-data";
import { formatLiveMunicipalityNames } from "@/features/region-map/shared/utils/live-municipality-names";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

const liveNames = `県のみらい議会、${formatLiveMunicipalityNames(
  KANAGAWA_MUNICIPALITIES
)}`;

export const metadata: Metadata = nationalPageMetadata(routes.kanagawaMap(), {
  title: "神奈川県の市町村 | みらい議会",
  description: `神奈川県の地図から市町村を選び、各自治体のみらい議会を開きます。現在は${liveNames}を公開しています。`,
});

export default function KanagawaMapPage() {
  return (
    <Container className="pt-24 pb-16 md:pt-12">
      <DirectoryNotice />
      <PrefectureStructuredData prefectureId="kanagawa" />
      <div className="mb-8 space-y-3">
        <Link
          href={routes.japanMap() as Route}
          className="text-sm font-bold underline underline-offset-2 hover:opacity-80"
        >
          みらい議会 全国版（全国の都道府県）を見る
        </Link>
        <p className="text-sm font-bold text-primary-accent">神奈川県</p>
        <h1 className="text-3xl font-bold leading-tight">市町村のみらい議会</h1>
        <p className="text-[15px] leading-7 text-black">
          ここは全国マップの神奈川県ページです。地図上の名前、または一覧のリンクから市町村のみらい議会を開けます。
          {liveNames}は公開中です。ほかの市町村は準備中です。
        </p>
      </div>

      <section className="mb-8 rounded-2xl border bg-white p-5">
        <p className="text-sm text-muted-foreground">県のみらい議会</p>
        <h2 className="mt-1 text-2xl font-bold">みらい議会＠神奈川県</h2>
        <p className="mt-2 text-sm">
          神奈川県議会のサイトを別ページで開きます。ほかの都道府県は日本地図から選べます。
        </p>
        <Button asChild className="mt-4">
          <a
            href={KANAGAWA_PREF_COUNCIL_HREF}
            target="_blank"
            rel="noopener noreferrer"
          >
            みらい議会＠神奈川県を見る
          </a>
        </Button>
      </section>

      <KanagawaMunicipalityMap />
    </Container>
  );
}
