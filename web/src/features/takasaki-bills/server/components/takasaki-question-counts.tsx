import "server-only";

import { ArrowLeft, MessagesSquare } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { routes } from "@/lib/routes";
import { TAKASAKI_GENERAL_QUESTIONS } from "../../shared/deliberations";
import { TAKASAKI_SESSIONS } from "../../shared/sessions";
import {
  filterTakasakiSessionsInTerm,
  summarizeMemberQuestions,
  TAKASAKI_TERM_LABEL,
  type TakasakiMemberQuestionCount,
} from "../../shared/utils/question-counts";
import { TakasakiDisclaimer } from "./takasaki-disclaimer";

export function TakasakiQuestionCounts() {
  const sessions = filterTakasakiSessionsInTerm(TAKASAKI_SESSIONS);
  const summary = summarizeMemberQuestions(
    sessions.map((session) => ({
      session,
      questions: TAKASAKI_GENERAL_QUESTIONS[session.id],
    }))
  );
  // 会期は新しい順に並んでいるので、集計の説明では古い順にする
  const countedSessions = [...summary.sessions].reverse();
  const totalTimes = summary.counts.reduce(
    (sum, item) => sum + item.generalQuestions + item.representativeQuestions,
    0
  );
  const totalTopics = summary.counts.reduce(
    (sum, item) => sum + item.topics,
    0
  );
  const sourceUrl = sessions[0]?.sourceUrl ?? "";
  // 未収録の定例会は、集計が任期の全部ではないことを伝えるために名前を出す
  const missing = [...summary.missingRegularSessions].reverse();
  const missingNote =
    missing.length > 0
      ? `一般質問が行われるのは定例会だけです。この任期の定例会${
          countedSessions.length + missing.length
        }回のうち、本サイトが会議録を収録しているのは${countedSessions.length}回ぶんで、${missing
          .map((session) => session.name)
          .join(
            "、"
          )}はまだ含まれていません。そのため、下の回数は任期全体の合計ではありません。`
      : "この任期の定例会はすべて集計に含まれています。";

  return (
    <Container className="pt-24 pb-16 md:pt-12">
      <Link
        href={routes.takasakiHome()}
        className="inline-flex items-center gap-1 text-sm font-bold text-primary-accent underline underline-offset-2"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        みらい議会＠高崎市にもどる
      </Link>

      <section className="mt-5 rounded-2xl bg-mirai-light-gradient px-5 py-6">
        <p className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-accent">
          <MessagesSquare className="size-4" aria-hidden="true" />
          {`高崎市議会 ${TAKASAKI_TERM_LABEL}`}
        </p>
        <h1 className="mt-2 text-3xl font-bold leading-tight">
          議員ごとの
          <br />
          質問回数と内容
        </h1>
        <p className="mt-4 text-[15px] leading-7 text-black">
          一般質問は、議員が市の考えをただす場です。1人が1回の議会で質問できるのは1度までなので、回数はその議員が何回の議会で質問に立ったかを表します。名前の下の「質問した項目を見る」を押すと、何を取り上げたかが開きます。
        </p>
      </section>

      <section
        aria-label="集計のまとめ"
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        <StatTile
          label="集計した会期"
          value={`${countedSessions.length}会期`}
        />
        <StatTile
          label="質問に立った議員"
          value={`${summary.counts.length}人`}
        />
        <StatTile label="のべ質問回数" value={`${totalTimes}回`} />
        <StatTile label="質問項目の合計" value={`${totalTopics}項目`} />
      </section>

      <p className="mt-4 text-sm leading-6 text-mirai-text-secondary">
        {`集計した会期：${countedSessions.map((session) => session.name).join("、")}`}
      </p>
      <p className="mt-2 text-xs leading-6 text-mirai-text-note">
        {missingNote}
      </p>

      <section aria-labelledby="ranking-heading" className="pt-8">
        <h2 id="ranking-heading" className="text-lg font-bold">
          議員別の質問回数と項目数
        </h2>
        <p className="mt-2 text-sm leading-6 text-mirai-text-secondary">
          棒の長さは質問した項目の数です。質問回数が多い順、同じなら項目数が多い順に並べています。
        </p>
        <ol className="mt-4 flex flex-col gap-4">
          {summary.counts.map((count, index) => (
            <MemberRow
              key={count.member}
              rank={index + 1}
              count={count}
              maxTopics={summary.maxTopics}
            />
          ))}
        </ol>
      </section>

      {summary.silentMembers.length > 0 && (
        <section aria-labelledby="silent-heading" className="pt-10">
          <h2 id="silent-heading" className="text-lg font-bold">
            {`この集計で質問がなかった議員（${summary.silentMembers.length}人）`}
          </h2>
          <p className="mt-2 text-sm leading-6 text-mirai-text-secondary">
            集計した会期の会議録に、一般質問・総括質疑の記録がなかった議員です。議長は会議の進行役のため、慣例として一般質問を行いません。
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {summary.silentMembers.map((member) => (
              <li
                key={member.name}
                className="rounded-full border border-mirai-border bg-mirai-surface-grouped px-3 py-1 text-sm"
              >
                {`${member.name}（${member.faction}${member.wasChair ? "・議長" : ""}）`}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="pt-10">
        <TakasakiDisclaimer sourceUrl={sourceUrl} />
      </div>
    </Container>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-mirai-border bg-mirai-surface-grouped p-3">
      <p className="text-xs text-mirai-text-secondary">{label}</p>
      <p className="mt-1 text-xl font-bold text-mirai-text">{value}</p>
    </div>
  );
}

function MemberRow({
  rank,
  count,
  maxTopics,
}: {
  rank: number;
  count: TakasakiMemberQuestionCount;
  maxTopics: number;
}) {
  const times = count.generalQuestions + count.representativeQuestions;
  const width = maxTopics > 0 ? (count.topics / maxTopics) * 100 : 0;
  // 内訳は、一般質問だけの議員には書かない（右の「◯回」と同じ情報になるため）
  const detail =
    count.representativeQuestions > 0
      ? `内訳：一般質問${count.generalQuestions}回・総括質疑${count.representativeQuestions}回`
      : "";

  return (
    <li className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="text-xs tabular-nums text-mirai-text-muted">
          {rank}
        </span>
        <span className="font-bold text-mirai-text">{count.member}</span>
        <span className="text-xs text-mirai-text-secondary">
          {count.faction}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 rounded-full bg-mirai-brand-mint">
          <div
            className="h-2 rounded-full bg-primary-accent"
            style={{ width: `${width}%` }}
          />
        </div>
        <span className="shrink-0 text-sm font-bold tabular-nums text-mirai-text">
          {`${times}回・${count.topics}項目`}
        </span>
      </div>
      {detail && <p className="text-xs text-mirai-text-note">{detail}</p>}
      <MemberTopics member={count.member} items={count.items} />
    </li>
  );
}

function MemberTopics({
  member,
  items,
}: {
  member: string;
  items: TakasakiMemberQuestionCount["items"];
}) {
  if (items.length === 0) return null;
  // 会期ごとにまとめる（items は新しい会期から順に入っている）
  const groups: { heading: string; titles: string[]; minutesUrl?: string }[] =
    [];
  for (const item of items) {
    const heading = `${item.sessionName}（${item.date}）${
      item.kind === "representative" ? "／総括質疑" : ""
    }`;
    const last = groups.at(-1);
    if (last && last.heading === heading) last.titles.push(item.title);
    else
      groups.push({
        heading,
        titles: [item.title],
        minutesUrl: item.minutesUrl,
      });
  }

  return (
    <details className="mt-1 rounded-xl border border-mirai-border bg-mirai-surface-grouped px-3 py-2">
      <summary className="cursor-pointer text-xs font-bold text-primary-accent">
        {`${member}議員が質問した項目を見る（${items.length}項目）`}
      </summary>
      <div className="mt-2 flex flex-col gap-3">
        {groups.map((group) => (
          <div key={group.heading}>
            <p className="text-xs font-bold text-mirai-text-secondary">
              {group.heading}
            </p>
            <ul className="mt-1 flex list-disc flex-col gap-0.5 pl-5 text-sm leading-6 text-mirai-text">
              {group.titles.map((title, index) => (
                // 同じ会期で同じ題の項目が2つ並ぶことがあるので、順番も鍵に混ぜる
                <li key={`${index}-${title}`}>{title}</li>
              ))}
            </ul>
            {group.minutesUrl && (
              <a
                href={group.minutesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-xs underline underline-offset-2"
              >
                この日の会議録を見る
              </a>
            )}
          </div>
        ))}
      </div>
    </details>
  );
}
