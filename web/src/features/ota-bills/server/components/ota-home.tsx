import "server-only";

import { ArrowUpRight, MessagesSquare } from "lucide-react";
import type { Route } from "next";
import Image from "next/image";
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
import { getDifficultyLevel } from "@/features/bill-difficulty/server/loaders/get-difficulty-level";
import type { DifficultyLevelEnum } from "@/features/bill-difficulty/shared/types";
import { getCouncilVoiceTallies } from "@/features/council-voice-tally/server/loaders/get-council-voice-tallies";
import type { VoiceTally } from "@/features/council-voice-tally/shared/utils/voice-tally";
import { CouncilSwitchBanner } from "@/features/gunma-map/client/council-switch-banner";
import { BudgetPageLink } from "@/features/municipal-budget/server/components/budget-page-link";
import {
  getOtaBillsForSession,
  getOtaSession,
  OTA_SESSIONS,
} from "@/features/ota-bills/shared/bills";
import type { OtaBill } from "@/features/ota-bills/shared/types/ota-bill";
import { groupOtaSessionsByFiscalYear } from "@/features/ota-bills/shared/utils/group-sessions";
import { formatOtaVoteSummary } from "@/features/ota-bills/shared/utils/member-votes";
import {
  isOtaSplitVote,
  tallyOtaSessionResults,
} from "@/features/ota-bills/shared/utils/votes";
import { AI_SUMMARY_DISCLAIMER } from "@/lib/disclaimers";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

export async function OtaHome({ sessionId }: { sessionId?: string }) {
  const difficulty = await getDifficultyLevel();
  const session = getOtaSession(sessionId);
  const bills = getOtaBillsForSession(session.id);
  const splitBills = bills.filter(isOtaSplitVote);
  const otherBills = bills.filter((bill) => !isOtaSplitVote(bill));
  const voiceTallies = await getCouncilVoiceTallies("ota");

  return (
    <Container className="pt-24 pb-16 md:pt-12">
      <CouncilSwitchBanner currentLabel="みらい議会＠太田市" />

      <section className="rounded-2xl bg-mirai-light-gradient px-5 py-6">
        <p className="text-sm font-bold text-primary-accent">太田市</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight">
          市議会での議論を
          <br />
          できる限りわかりやすく
        </h1>
        <p className="mt-4 text-[15px] leading-7 text-black">
          令和3年12月から現在までの太田市議会の公式議決一覧に基づき、会期ごとの議案・報告と議決結果を紹介します。賛否が分かれた議案は、令和4年5月以降、議員ごとの賛成・反対も載せています。議案ごとに、どなたでも賛成・反対の意見を投稿できます。
        </p>
      </section>

      <CouncilVoiceSummary council="ota" tallies={voiceTallies} />

      <Link
        href={routes.otaQuestionCounts()}
        className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-primary-accent bg-mirai-brand-mint px-4 py-3 text-mirai-brand-teal-deep transition-colors hover:bg-mirai-gradient-end"
      >
        <span className="inline-flex items-center gap-2 text-sm font-bold">
          <MessagesSquare className="size-4 shrink-0" aria-hidden="true" />
          議員ごとの質問回数と内容を見る
        </span>
        <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
      </Link>

      <BudgetPageLink href={routes.otaBudget()} className="mt-3" />

      <SessionPicker
        heading="会期を選ぶ"
        currentId={session.id}
        groups={groupOtaSessionsByFiscalYear(OTA_SESSIONS)}
        hrefFor={routes.otaHome}
      />

      <p className="mt-4 text-sm text-mirai-text-secondary">
        <a
          href={session.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          この会期の公式議決一覧を見る
        </a>
      </p>

      <section className="flex flex-col gap-2 pt-10">
        <h2 className="text-[22px] font-bold leading-[1.48] text-black">
          {session.name}
        </h2>
        <p className="text-xs text-mirai-text-secondary">
          議案・報告・議会議案 {bills.length}
          件。公式議決一覧で確認した結果を掲載しています。
        </p>
      </section>

      {/* 公式議決一覧が採決すべてに「賛成全員」「賛成多数」を記載しているため全会一致を確認できる */}
      <CouncilSessionOverview
        tally={tallyOtaSessionResults(bills)}
        unanimityConfirmed
      />

      {splitBills.length > 0 && (
        <section
          id={SPLIT_ITEMS_SECTION_ID}
          className="flex scroll-mt-24 flex-col gap-4 pt-6"
        >
          <h3 className="text-lg font-bold">
            賛否が分かれた議案（{splitBills.length}件）
          </h3>
          {splitBills.map((bill) => (
            <BillCard
              key={bill.id}
              bill={bill}
              difficulty={difficulty}
              voices={voiceTallies[bill.id]}
              highlight
            />
          ))}
        </section>
      )}

      <section className="flex flex-col gap-4 py-10">
        <h3 className="text-lg font-bold">
          {splitBills.length > 0
            ? "そのほかの議案・報告など"
            : "議案・報告など"}
        </h3>
        {otherBills.map((bill) => (
          <BillCard
            key={bill.id}
            bill={bill}
            difficulty={difficulty}
            voices={voiceTallies[bill.id]}
          />
        ))}
      </section>

      <div className="space-y-6 pb-6">
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-black">
            掲載コンテンツについて
          </h2>
          <p className="text-xs leading-relaxed text-mirai-text-note">
            {AI_SUMMARY_DISCLAIMER}
          </p>
          <p className="text-xs leading-relaxed text-mirai-text-note">
            公式資料で確認できる議決結果と、既存の解説・画像を掲載しています。確認できない金額や答弁は補っていません。本サイトは太田市・太田市議会・チームみらいの公式サイトではありません。
          </p>
        </div>
      </div>
    </Container>
  );
}

function BillCard({
  bill,
  difficulty,
  voices,
  highlight = false,
}: {
  bill: OtaBill;
  difficulty: DifficultyLevelEnum;
  /** この議案に集まった声。まだなければ undefined */
  voices?: VoiceTally;
  highlight?: boolean;
}) {
  // 公式の議決情報は下に出すので、要約には解説だけを使う
  const explanation =
    difficulty === "hard" ? bill.explanations.hard : bill.explanations.normal;
  const summary = explanation?.split("\n").find((line) => line.trim());

  return (
    <Link href={routes.otaBillDetail(bill.id) as Route}>
      <Card
        className={cn(
          "overflow-hidden border border-black shadow-none transition-colors hover:bg-muted/50",
          highlight && "border-2"
        )}
      >
        <div className="flex items-start gap-4 p-4">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-primary-accent">
              太田市議会 {bill.name}
            </p>
            <h4
              className={cn(
                "mt-1 font-bold",
                highlight ? "text-2xl leading-tight" : "text-xl leading-snug"
              )}
            >
              {bill.officialName}
            </h4>
            <p className="mt-2 text-xs font-bold">
              {bill.status}
              {formatOtaVoteSummary(bill)}
            </p>
            {summary && (
              <p className="mt-2 text-sm text-mirai-text-secondary">
                {summary}
              </p>
            )}
            {voices && <VoiceCounts tally={voices} className="mt-2" />}
          </div>
          {bill.thumbnailUrl && (
            <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg">
              <Image
                src={bill.thumbnailUrl}
                alt={bill.name}
                fill
                className="object-cover"
                sizes="128px"
              />
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
