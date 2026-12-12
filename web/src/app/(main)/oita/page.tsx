import type { Metadata, Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Button } from "@/components/ui/button";
import { OitaMunicipalityMap } from "@/features/oita-map/client/oita-municipality-map";
import { OITA_PREF_COUNCIL_HREF } from "@/features/oita-map/shared/municipalities";
import { DirectoryNotice } from "@/features/region-map/server/components/directory-notice";
import { PrefectureStructuredData } from "@/features/region-map/server/components/prefecture-structured-data";
import { routes } from "@/lib/routes";
import { nationalPageMetadata } from "@/lib/seo/national-site";

export const metadata: Metadata = nationalPageMetadata(routes.oitaMap(), {
  title: "大分県の市町村 | みらい議会",
  description:
    "大分県の地図から市町村を選び、各自治体のみらい議会を開きます。現在は大分市と大分県議会のみらい議会を公開しています。",
});

export default function OitaMapPage() {
  return (
    <Container className="pt-24 pb-16 md:pt-12">
      <DirectoryNotice />
      <PrefectureStructuredData prefectureId="oita" />
      <div className="mb-8 space-y-3">
        <Link
          href={routes.japanMap() as Route}
          className="text-sm font-bold underline underline-offset-2 hover:opacity-80"
        >
          みらい議会 全国版（全国の都道府県）を見る
        </Link>
        <p className="text-sm font-bold text-primary-accent">大分県</p>
        <h1 className="text-3xl font-bold leading-tight">市町村のみらい議会</h1>
        <p className="text-[15px] leading-7 text-black">
          地図上の名前、または一覧のリンクから市町村のみらい議会を開けます。大分市は公開中です。ほかの市町村は準備中です。
        </p>
      </div>

      <section className="mb-8 rounded-2xl border bg-white p-5">
        <p className="text-sm text-muted-foreground">県のみらい議会</p>
        <h2 className="mt-1 text-2xl font-bold">みらいぎかいっち＠大分県</h2>
        <p className="mt-2 text-sm">
          大分県議会のサイトを別ページで開きます。ほかの都道府県は日本地図から選べます。
        </p>
        <Button asChild className="mt-4">
          <a
            href={OITA_PREF_COUNCIL_HREF}
            target="_blank"
            rel="noopener noreferrer"
          >
            みらいぎかいっち＠大分県を見る
          </a>
        </Button>
      </section>

      <OitaMunicipalityMap />
    </Container>
  );
}
