import type { Metadata } from "next";
import { Container } from "@/components/layouts/container";
import { JsonLdScript } from "@/components/seo/json-ld";
import { IryoForumBanner } from "@/features/iryo-forum/server/components/iryo-forum-banner";
import { JapanPrefectureMap } from "@/features/japan-map/client/japan-prefecture-map";
import { PrefectureCouncilLink } from "@/features/japan-map/client/prefecture-council-link";
import { LocalEditionLinkCollection } from "@/features/japan-map/server/components/local-edition-link-collection";
import { MunicipalityCoverage } from "@/features/japan-map/server/components/municipality-coverage";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { getCompletedPrefectures } from "@/features/japan-map/shared/utils/get-completed-prefectures";
import { ApplicationCallToAction } from "@/features/local-edition-applications/client/components/application-call-to-action";
import { LocalEditionChangelog } from "@/features/local-edition-changelog/client/components/local-edition-changelog";
import { FeedbackBoardLink } from "@/features/local-edition-feedback/server/components/feedback-board-link";
import { DirectoryNotice } from "@/features/region-map/server/components/directory-notice";
import { routes } from "@/lib/routes";
import {
  NATIONAL_SITE_NAME,
  nationalPageMetadata,
} from "@/lib/seo/national-site";
import {
  breadcrumbJsonLd,
  collectionPageJsonLd,
  websiteJsonLd,
} from "@/lib/seo/structured-data";

const title = "みらい議会 全国版｜全国の地方議会・自治体議会をAIで可視化";
const description =
  "みらい議会 全国版は、全国の都道府県・市区町村の地方議会で審議されている議案を、AIでわかりやすく解説する「みらい議会」を集めたサイトです。日本地図や一覧から、全国の自治体のみらい議会を探して閲覧できます。";

export const metadata: Metadata = nationalPageMetadata(routes.japanMap(), {
  title,
  description,
  keywords: [
    "みらい議会 全国版",
    "みらい議会",
    "みらい議会 地方版",
    "地方議会",
    "自治体",
    "議会",
    "議案",
    "議事録",
    "AI",
  ],
});

export default function JapanMapPage() {
  const completedPrefectureIds = getCompletedPrefectures(
    MUNICIPALITY_COVERAGE_REGIONS
  ).map((item) => item.prefectureId);
  const prefectureItems = PREFECTURES.flatMap((prefecture) =>
    prefecture.status === "live" && prefecture.href
      ? [{ name: prefecture.name, url: prefecture.href }]
      : []
  );

  return (
    <Container className="pt-24 pb-16 md:pt-12">
      <JsonLdScript
        data={[
          websiteJsonLd(),
          collectionPageJsonLd({
            path: routes.japanMap(),
            name: NATIONAL_SITE_NAME,
            description,
            items: prefectureItems,
          }),
          breadcrumbJsonLd([
            { name: NATIONAL_SITE_NAME, path: routes.japanMap() },
          ]),
        ]}
      />
      <IryoForumBanner />
      <DirectoryNotice />
      <MunicipalityCoverage />
      <div className="mb-8 space-y-3">
        <p className="text-sm font-bold text-primary-accent">
          全国の都道府県のみらい議会
        </p>
        <h1 className="text-3xl font-bold leading-tight">みらい議会 全国版</h1>
        <p className="text-[15px] leading-7 text-black">
          全国の地方議会で審議されている議案を、AIでわかりやすく解説する「みらい議会」を、地図または一覧から探せます。公開済みの都道府県は今すぐ開けます。
        </p>
      </div>
      <ApplicationCallToAction />
      <PrefectureCouncilLink />
      <JapanPrefectureMap completedPrefectureIds={completedPrefectureIds} />
      <FeedbackBoardLink />
      <LocalEditionChangelog />
      <LocalEditionLinkCollection />
    </Container>
  );
}
