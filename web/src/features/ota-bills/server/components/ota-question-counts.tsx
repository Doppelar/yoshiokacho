import "server-only";

import { CouncilQuestionCountsPage } from "@/components/council/question-counts-page";
import type { QuestionRankingEntry } from "@/components/council/question-ranking";
import { OTA_GENERAL_QUESTIONS } from "@/features/ota-bills/shared/general-questions";
import { OTA_CURRENT_ROSTER } from "@/features/ota-bills/shared/roster";
import type { OtaMemberQuestionCount } from "@/features/ota-bills/shared/utils/question-counts";
import {
  OTA_TERM_LABEL,
  summarizeOtaMemberQuestions,
} from "@/features/ota-bills/shared/utils/question-counts";
import { routes } from "@/lib/routes";

/** 一般質問の質問者と質問項目の出典 */
const SOURCE_URL = "http://ota.gijiroku.com/voices/g07_Shitsumon.asp";

export function OtaQuestionCounts() {
  const summary = summarizeOtaMemberQuestions(
    OTA_GENERAL_QUESTIONS,
    OTA_CURRENT_ROSTER
  );
  const totalTopics = summary.counts.reduce((sum, c) => sum + c.topics, 0);
  // 会期は新しい順に並んでいるので、集計の説明では古い順にする
  const countedSessions = [...summary.sessions].reverse();

  return (
    <CouncilQuestionCountsPage
      backHref={routes.otaHome()}
      backLabel="みらい議会＠太田市にもどる"
      termHeading={`太田市議会 ${OTA_TERM_LABEL}`}
      lede="一般質問は、議員が市の考えをただす場です。1人が1回の定例会で質問できるのは1度までなので、回数はその議員が何回の議会で質問に立ったかを表します。名前の下の「質問した項目を見る」を押すと、何を取り上げたかが開きます。"
      tiles={[
        { label: "集計した定例会", value: `${countedSessions.length}回` },
        { label: "質問に立った議員", value: `${summary.counts.length}人` },
        {
          label: "のべ質問回数",
          value: `${OTA_GENERAL_QUESTIONS.length}回`,
        },
        { label: "質問項目の合計", value: `${totalTopics}項目` },
      ]}
      notes={[{ text: `集計した定例会：${countedSessions.join("、")}` }]}
      entries={summary.counts.map(toRankingEntry)}
      silentMembers={summary.silentMembers.map(
        (member) => `${member.name}（${member.faction}）`
      )}
      silentDescription="今の議員名簿にいて、集計した定例会で一般質問の記録がなかった議員です。議長は会議の進行役のため、慣例として一般質問を行いません。"
      disclaimer={<OtaQuestionsDisclaimer />}
    />
  );
}

function OtaQuestionsDisclaimer() {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-bold text-black">掲載内容について</h2>
      <p className="text-xs leading-relaxed text-mirai-text-note">
        質問者と質問項目は、太田市議会の会議録検索システムの「質問者」一覧に記載されたものをそのまま掲載しています（要約はしていません）。会派は今の議員名簿のもので、任期の途中で会派を移った場合も今の会派で表示します。項目の数は通告された大項目の数で、「（1）」などの内訳は数えていません。本サイトは太田市・太田市議会・チームみらいの公式サイトではありません。
      </p>
      <p className="text-xs leading-relaxed text-mirai-text-note">
        <a
          href={SOURCE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          出典：太田市議会 会議録検索システム「質問者」一覧
        </a>
      </p>
    </div>
  );
}

/** 集計結果を、議会で共通のランキング表示が受け取る形に直す */
function toRankingEntry(count: OtaMemberQuestionCount): QuestionRankingEntry {
  return {
    member: count.member,
    faction: count.faction,
    times: count.times,
    topics: count.topics,
    groups: count.days.map((day) => ({
      heading: `${day.sessionName}（${day.date}）`,
      minutesUrl: day.minutesUrl,
      topics: day.topics,
    })),
  };
}
