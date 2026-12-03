import "server-only";

import { CouncilQuestionCountsPage } from "@/components/council/question-counts-page";
import type {
  QuestionRankingEntry,
  QuestionTopic,
  QuestionTopicGroup,
} from "@/components/council/question-ranking";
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
    <CouncilQuestionCountsPage
      backHref={routes.takasakiHome()}
      backLabel="みらい議会＠高崎市にもどる"
      termHeading={`高崎市議会 ${TAKASAKI_TERM_LABEL}`}
      lede="一般質問は、議員が市の考えをただす場です。1人が1回の議会で質問できるのは1度までなので、回数はその議員が何回の議会で質問に立ったかを表します。名前の下の「質問した項目を見る」を押すと、何を取り上げたかが開きます。"
      tiles={[
        { label: "集計した会期", value: `${countedSessions.length}会期` },
        { label: "質問に立った議員", value: `${summary.counts.length}人` },
        { label: "のべ質問回数", value: `${totalTimes}回` },
        { label: "質問項目の合計", value: `${totalTopics}項目` },
      ]}
      notes={[
        {
          text: `集計した会期：${countedSessions
            .map((session) => session.name)
            .join("、")}`,
        },
        { text: missingNote, muted: true },
      ]}
      entries={summary.counts.map(toRankingEntry)}
      silentMembers={summary.silentMembers.map(
        (member) =>
          `${member.name}（${member.faction}${member.wasChair ? "・議長" : ""}）`
      )}
      silentDescription="集計した会期の会議録に、一般質問・総括質疑の記録がなかった議員です。議長は会議の進行役のため、慣例として一般質問を行いません。"
      disclaimer={<TakasakiDisclaimer sourceUrl={sourceUrl} />}
    />
  );
}

/** 集計結果を、議会で共通のランキング表示が受け取る形に直す */
function toRankingEntry(
  count: TakasakiMemberQuestionCount
): QuestionRankingEntry {
  // 会期ごとにまとめる（items は新しい会期から順に入っている）
  const groups: (QuestionTopicGroup & { topics: QuestionTopic[] })[] = [];
  for (const item of count.items) {
    const heading = `${item.sessionName}（${item.date}）${
      item.kind === "representative" ? "／総括質疑" : ""
    }`;
    const last = groups.at(-1);
    if (last && last.heading === heading)
      last.topics.push({ title: item.title });
    else
      groups.push({
        heading,
        topics: [{ title: item.title }],
        minutesUrl: item.minutesUrl,
      });
  }

  return {
    member: count.member,
    faction: count.faction,
    times: count.generalQuestions + count.representativeQuestions,
    topics: count.topics,
    // 内訳は、一般質問だけの議員には書かない（「◯回」と同じ情報になるため）
    detail:
      count.representativeQuestions > 0
        ? `内訳：一般質問${count.generalQuestions}回・総括質疑${count.representativeQuestions}回`
        : undefined,
    groups,
  };
}
