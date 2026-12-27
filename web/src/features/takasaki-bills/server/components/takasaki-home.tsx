import "server-only";

import { ArrowUpRight, Banknote, MessagesSquare } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import {
  CouncilSessionOverview,
  SPLIT_ITEMS_SECTION_ID,
} from "@/components/council/session-overview";
import { SessionPicker } from "@/components/council/session-picker";
import {
  CouncilVoiceSummary,
  VoiceCounts,
} from "@/components/council/voice-summary";
import { Container } from "@/components/layouts/container";
import { Card } from "@/components/ui/card";
import type { DifficultyLevelEnum } from "@/features/bill-difficulty/shared/types";
import { getCouncilVoiceTallies } from "@/features/council-voice-tally/server/loaders/get-council-voice-tallies";
import type {
  VoiceTallies,
  VoiceTally,
} from "@/features/council-voice-tally/shared/utils/voice-tally";
import { CouncilSwitchBanner } from "@/features/gunma-map/client/council-switch-banner";
import { routes } from "@/lib/routes";
import { TAKASAKI_SESSIONS } from "../../shared/sessions";
import type { TakasakiItem, TakasakiSession } from "../../shared/types";
import { getSessionDebateSummary } from "../../shared/utils/debate-summaries";
import {
  getGeneralQuestions,
  hasCommitteeQuestions,
} from "../../shared/utils/deliberations";
import { groupTakasakiSessionsByYear } from "../../shared/utils/group-sessions";
import { getItemExplanation } from "../../shared/utils/item-explanations";
import {
  findTakasakiItem,
  findTakasakiSession,
} from "../../shared/utils/sessions";
import { tallyItemVotes } from "../../shared/utils/split-votes";
import {
  formatItemName,
  formatResult,
  isSplitVote,
  isUnanimityConfirmed,
  sortItemsForDisplay,
  tallySessionResults,
} from "../../shared/utils/votes";
import { TakasakiDebateSummarySection } from "./takasaki-debate-summary";
import { TakasakiDisclaimer } from "./takasaki-disclaimer";
import {
  GENERAL_QUESTIONS_SECTION_ID,
  TakasakiGeneralQuestions,
} from "./takasaki-general-questions";
import { TakasakiItemIllustration } from "./takasaki-item-illustration";

export async function TakasakiHome({
  sessionId,
  level,
}: {
  sessionId?: string;
  level: DifficultyLevelEnum;
}) {
  const session = findTakasakiSession(sessionId);
  const items = sortItemsForDisplay(session.items);
  const splitItems = items.filter(isSplitVote);
  const otherItems = items.filter((item) => !isSplitVote(item));
  const generalQuestions = getGeneralQuestions(session.id);
  // 会期中は議案がまだなく、議決結果は閉会後に公式の審議結果から追加する
  const awaitingResults = session.items.length === 0;
  const debateSummary = getSessionDebateSummary(session.id);
  const voiceTallies: VoiceTallies = await getCouncilVoiceTallies("takasaki");

  return (
    <Container className="pt-24 pb-16 md:pt-12">
      <CouncilSwitchBanner currentLabel="みらい議会＠高崎市" />

      <section className="rounded-2xl bg-mirai-light-gradient px-5 py-6">
        <p className="text-sm font-bold text-primary-accent">高崎市</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight">
          市議会での議論を
          <br />
          できる限りわかりやすく
        </h1>
        <p className="mt-4 text-[15px] leading-7 text-black">
          みらい議会＠高崎市は、高崎市議会でどんな議論が交わされ、どう決まったかを伝えるページです。議決結果と会派・議員ごとの賛否に加え、会議録をもとに、一般質問での質問と市の答弁、委員会での議案の質疑の要旨を掲載しています。議案ごとに、どなたでも賛成・反対の意見を投稿できます。
        </p>
      </section>

      <CouncilVoiceSummary council="takasaki" tallies={voiceTallies} />

      <Link
        href={routes.takasakiQuestionCounts()}
        className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-primary-accent bg-mirai-brand-mint px-4 py-3 text-mirai-brand-teal-deep transition-colors hover:bg-mirai-gradient-end"
      >
        <span className="inline-flex items-center gap-2 text-sm font-bold">
          <MessagesSquare className="size-4 shrink-0" aria-hidden="true" />
          議員ごとの質問回数と内容を見る
        </span>
        <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
      </Link>

      <Link
        href={routes.takasakiBudget()}
        className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-primary-accent bg-mirai-brand-mint px-4 py-3 text-mirai-brand-teal-deep transition-colors hover:bg-mirai-gradient-end"
      >
        <span className="inline-flex items-center gap-2 text-sm font-bold">
          <Banknote className="size-4 shrink-0" aria-hidden="true" />
          人口・予算まるわかりページを見る
        </span>
        <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
      </Link>

      <SessionPicker
        heading="会期を選ぶ"
        currentId={session.id}
        groups={groupTakasakiSessionsByYear(TAKASAKI_SESSIONS)}
        hrefFor={routes.takasakiHome}
      />
      <section className="flex flex-col gap-2 pt-10">
        <h2 className="text-[22px] font-bold leading-[1.48] text-black">
          {session.name}
        </h2>
        <p className="text-sm text-mirai-text-secondary">
          会期：{session.period}
          {awaitingResults ? "" : `／全${session.items.length}件`}
        </p>
        {generalQuestions && (
          <a
            href={`#${GENERAL_QUESTIONS_SECTION_ID}`}
            className="text-sm font-bold underline underline-offset-2"
          >
            一般質問（{generalQuestions.questions.length}
            人）の
            {generalQuestions.status === "published"
              ? "質問と答弁"
              : "質問項目"}
            を見る
          </a>
        )}
      </section>

      {awaitingResults ? (
        <p className="mt-6 rounded-xl bg-muted px-4 py-3 text-sm leading-6">
          この会期の議案と議決結果は、閉会後に市が公表する「議案等の審議結果」をもとに掲載します。
        </p>
      ) : (
        <CouncilSessionOverview
          tally={tallySessionResults(session.items)}
          unanimityConfirmed={isUnanimityConfirmed(session)}
        />
      )}

      {session.voteDetails === "unconfirmed" && (
        <p className="mt-3 text-xs leading-6 text-mirai-text-secondary">
          この会期は議員別の賛否を掲載していないため、賛否の人数は表示していません。「賛否が分かれた議案」は、市の公式「議案等審議結果一覧」に「賛成多数」「賛成少数」と記載されたものです。
        </p>
      )}
      {splitItems.length > 0 && (
        <section
          id={SPLIT_ITEMS_SECTION_ID}
          className="flex scroll-mt-24 flex-col gap-4 pt-6"
        >
          <h3 className="text-lg font-bold">
            賛否が分かれた議案（{splitItems.length}件）
          </h3>
          {splitItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              session={session}
              voices={voiceTallies[item.id]}
              highlight
            />
          ))}
        </section>
      )}

      {debateSummary && (
        <TakasakiDebateSummarySection
          title="この会期でどんな議論があったか"
          summary={debateSummary}
          level={level}
        />
      )}

      {!awaitingResults && (
        <section className="flex flex-col gap-3 py-10">
          <h3 className="text-lg font-bold">
            {splitItems.length > 0
              ? "そのほかの議案・報告など"
              : "議案・報告など"}
          </h3>
          {otherItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              session={session}
              voices={voiceTallies[item.id]}
            />
          ))}
        </section>
      )}

      {generalQuestions && <TakasakiGeneralQuestions set={generalQuestions} />}

      <TakasakiDisclaimer sourceUrl={session.sourceUrl} />
    </Container>
  );
}

function ItemCard({
  item,
  session,
  voices,
  highlight = false,
}: {
  item: TakasakiItem;
  session: TakasakiSession;
  /** この議案に集まった声。まだなければ undefined */
  voices?: VoiceTally;
  highlight?: boolean;
}) {
  const tally = tallyItemVotes(session, item);
  const explanation = getItemExplanation(item.id);

  return (
    <Link href={routes.takasakiBillDetail(item.id) as Route}>
      <Card
        className={
          highlight
            ? "border-2 border-black p-4 shadow-none transition-colors hover:bg-muted/50"
            : "border p-4 shadow-none transition-colors hover:bg-muted/50"
        }
      >
        <TakasakiItemIllustration itemId={item.id} compact />
        <p className="text-xs font-bold text-primary-accent">
          高崎市議会 {formatItemName(item)}
          {item.committee ? `・${item.committee}` : ""}
        </p>
        <h4
          className={
            highlight
              ? "mt-1 text-xl font-bold leading-snug"
              : "mt-1 text-base font-bold leading-snug"
          }
        >
          {item.title}
        </h4>
        {explanation && (
          <p className="mt-3 text-sm leading-6 text-mirai-text-secondary">
            {explanation.plain[0]}
          </p>
        )}
        <p className="mt-2 text-sm font-bold">
          {formatResult(session, item)}
          {tally && (
            <span className="ml-2 font-normal text-mirai-text-secondary">
              賛成{tally.forCount}・反対{tally.againstCount}
            </span>
          )}
        </p>
        {hasCommitteeQuestions(item.id) && (
          <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs font-bold">
            <MessagesSquare aria-hidden="true" className="h-3.5 w-3.5" />
            委員会での質疑あり
          </p>
        )}
        {voices && <VoiceCounts tally={voices} className="mt-2" />}
      </Card>
    </Link>
  );
}
