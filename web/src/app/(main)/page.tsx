import type { Metadata } from "next";
import { Container } from "@/components/layouts/container";
import { About } from "@/components/top/about";
import { ComingSoonSection } from "@/components/top/coming-soon-section";
import { BillDisclaimer } from "@/features/bills/client/components/bill-detail/bill-disclaimer";
import { BillSearchOverlay } from "@/features/bills/client/components/bill-search-overlay";
import { CategoryTabs } from "@/features/bills/server/components/category-tabs";
import { FeaturedBillSection } from "@/features/bills/server/components/featured-bill-section";
import { HomeBillArchive } from "@/features/bills/server/components/home-bill-archive";
import { InterviewOpenBillSection } from "@/features/bills/server/components/interview-open-bill-section";
import { getFeaturedTags } from "@/features/bills/server/loaders/get-featured-tags";
import { getHomeBillArchive } from "@/features/bills/server/loaders/get-home-bill-archive";
import { getSuggestableBills } from "@/features/bills/server/loaders/get-suggestable-bills";
import { loadHomeData } from "@/features/bills/server/loaders/load-home-data";
import { countTagChipItems } from "@/features/bills/shared/utils/tag-chip-items";
import { CurrentDietSession } from "@/features/diet-sessions/client/components/current-diet-session";
import { getCurrentDietSession } from "@/features/diet-sessions/server/loaders/get-current-diet-session";
import { getLatestClosedDietSession } from "@/features/diet-sessions/server/loaders/get-latest-closed-diet-session";
import { CouncilSwitchBanner } from "@/features/gunma-map/client/council-switch-banner";
import { BudgetPageLink } from "@/features/municipal-budget/server/components/budget-page-link";
import { YoshiokaQuestionCountsLink } from "@/features/yoshioka-questions/server/components/yoshioka-question-counts-link";
import { routes } from "@/lib/routes";
import { getJapanTime } from "@/lib/utils/date";

/** カテゴリタブの「注目」から飛ばす先。 */
const FEATURED_ANCHOR = "featured";

// 吉岡町のトップ。クエリ付きのURLで重複して登録されないよう、正規URLを示す
export const metadata: Metadata = {
  alternates: { canonical: routes.home() },
};

export default async function Home() {
  const japanTime = getJapanTime();
  // ゆくゆくタグ機能がマージされたらBFFに統合する
  const [
    { billsByTag, featuredBills, interviewOpenBills, comingSoonBills },
    currentSession,
    latestClosedSession,
    suggestableBills,
    featuredTags,
    archive,
  ] = await Promise.all([
    loadHomeData(),
    getCurrentDietSession(japanTime),
    getLatestClosedDietSession(japanTime),
    getSuggestableBills(),
    getFeaturedTags(),
    getHomeBillArchive(
      `${japanTime.getFullYear()}-${String(japanTime.getMonth() + 1).padStart(2, "0")}-${String(japanTime.getDate()).padStart(2, "0")}`
    ),
  ]);

  const inSession = currentSession !== null;

  // モーダルの件数は全会期の公開議案から数える。チップの飛び先が /bills で、
  // あちらも全会期を数えるため、押す前と後で数字が変わらない。
  // 候補用に取得済みの配列をそのまま使うので、集計のためのクエリは増えない。
  const searchTagChips = countTagChipItems(featuredTags, suggestableBills);

  return (
    <>
      {/* 本日の国会セクション */}
      <CurrentDietSession
        session={currentSession}
        closedSession={latestClosedSession}
        now={japanTime}
      />

      <Container>
        <div className="pt-4">
          <CategoryTabs
            billsByTag={billsByTag}
            featuredAnchor={inSession ? FEATURED_ANCHOR : undefined}
          />
        </div>
        {/* 検索の入口。キーワードとテーマの両方をモーダルに並べる */}
        <div className="flex justify-end pt-2">
          <BillSearchOverlay tags={searchTagChips} bills={suggestableBills} />
        </div>
        {/* 全国の都道府県・群馬県の市町村のみらい議会への入口 */}
        <div className="pt-6">
          <CouncilSwitchBanner currentLabel="みらい議会＠吉岡町" />
        </div>
        <div className="pt-3">
          <YoshiokaQuestionCountsLink />
          <BudgetPageLink href={routes.yoshiokaBudget()} className="mt-3" />
        </div>
      </Container>

      {/* 議案一覧セクション */}
      <Container className="">
        <div className="py-10">
          <main className="flex flex-col gap-16">
            {/*
              AIインタビュー受付中セクション。意見を出せる法案を最初に見せる。
              会期では絞らない（閉会中でも受付中なら案内する）ため、注目と違って
              inSession で出し分けない。
            */}
            <InterviewOpenBillSection bills={interviewOpenBills} />

            {/*
              注目の法案は会期中だけ出す。閉会中に「注目」を掲げても、審議が
              動いていない期間の情報を強調することになる。
              なお getFeaturedBills はアクティブ会期が無いと全件スコープに
              落ちるので、データ側だけでは空にならない。
            */}
            {inSession && (
              <section id={FEATURED_ANCHOR}>
                <FeaturedBillSection bills={featuredBills} />
              </section>
            )}

            {/* 全公開議案を会期・月別にまとめる */}
            <HomeBillArchive
              archive={archive}
              featuredBills={featuredBills}
              interviewOpenBills={interviewOpenBills}
              inSession={inSession}
            />

            {/* Coming soonセクション */}
            <ComingSoonSection bills={comingSoonBills} />
          </main>
        </div>
      </Container>

      <Container>
        {/* みらい議会とは セクション */}
        <About />

        {/* 免責事項 */}
        <BillDisclaimer />
      </Container>
    </>
  );
}
