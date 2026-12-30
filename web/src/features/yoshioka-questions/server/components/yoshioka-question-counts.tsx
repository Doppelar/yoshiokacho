import "server-only";

import { CouncilQuestionCountsPage } from "@/components/council/question-counts-page";
import type { QuestionRankingEntry } from "@/components/council/question-ranking";
import type { OtaMemberQuestionCount } from "@/features/ota-bills/shared/utils/question-counts";
import { summarizeOtaMemberQuestions } from "@/features/ota-bills/shared/utils/question-counts";
import { routes } from "@/lib/routes";
import { YOSHIOKA_GENERAL_QUESTIONS } from "../../shared/general-questions";
import {
  YOSHIOKA_QUESTION_NOTICE_URLS,
  YOSHIOKA_TERM_LABEL,
} from "../../shared/question-sources";
import { YOSHIOKA_CURRENT_ROSTER } from "../../shared/roster";

/** 吉岡町議会の会議録の一覧 */
const MINUTES_INDEX_URL = "https://www.town.yoshioka.lg.jp/gikai/kaigiroku/";

export function YoshiokaQuestionCounts() {
  // 集計のしかたは太田市と同じ（1つの定例会で1人1回、回数の多い順）なので、同じ関数を使う
  const summary = summarizeOtaMemberQuestions(
    YOSHIOKA_GENERAL_QUESTIONS,
    YOSHIOKA_CURRENT_ROSTER
  );
  const totalTopics = summary.counts.reduce((sum, c) => sum + c.topics, 0);
  // 会期は新しい順に並んでいるので、集計の説明では古い順にする
  const countedSessions = [...summary.sessions].reverse();

  return (
    <CouncilQuestionCountsPage
      backHref={routes.home()}
      backLabel="みらい議会＠吉岡町にもどる"
      termHeading={`吉岡町議会 ${YOSHIOKA_TERM_LABEL}`}
      lede="一般質問は、議員が町の考えをただす場です。1人が1回の定例会で質問できるのは1度までなので、回数はその議員が何回の議会で質問に立ったかを表します。名前の下の「質問した項目を見る」を押すと、何を取り上げたかが開きます。"
      tiles={[
        { label: "集計した定例会", value: `${countedSessions.length}回` },
        { label: "質問に立った議員", value: `${summary.counts.length}人` },
        {
          label: "のべ質問回数",
          value: `${YOSHIOKA_GENERAL_QUESTIONS.length}回`,
        },
        { label: "質問項目の合計", value: `${totalTopics}項目` },
      ]}
      notes={[
        { text: `集計した定例会：${countedSessions.join("、")}` },
        {
          text: "令和8年第4回定例会（12月）は会議録がまだ公開されていないため、通告一覧の内容です。3月の定例会で行われる「町長施政方針に対する質問」は一般質問とは別の質疑なので数えていません。",
          muted: true,
        },
      ]}
      entries={summary.counts.map(toRankingEntry)}
      silentMembers={summary.silentMembers.map(
        (member) => `${member.name}（${member.faction}）`
      )}
      silentDescription="今の議員名簿にいて、集計した定例会で一般質問の記録がなかった議員です。議長は会議の進行役のため、慣例として一般質問を行いません。"
      disclaimer={<YoshiokaQuestionsDisclaimer />}
    />
  );
}

function YoshiokaQuestionsDisclaimer() {
  const latestNoticeUrl = Object.values(YOSHIOKA_QUESTION_NOTICE_URLS).at(-1);
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-bold text-black">掲載内容について</h2>
      <p className="text-xs leading-relaxed text-mirai-text-note">
        質問者と質問項目は、吉岡町議会が定例会ごとに公開している「一般質問通告一覧」の「質問事項」をそのまま掲載しています（要約はしていません。表の折り返しで分かれた語はつなげています）。質問者が実際に質問に立ったことは、公開済みの会議録の目次で確かめています。党派は今の議員名簿のものです。項目の数は通告された大項目の数で、「（1）」などの要旨は数えていません。本サイトは吉岡町・吉岡町議会・チームみらいの公式サイトではありません。
      </p>
      <ul className="space-y-1 text-xs leading-relaxed text-mirai-text-note">
        {latestNoticeUrl && (
          <li>
            <a
              href={latestNoticeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              出典：吉岡町議会「令和8年第4回定例会
              一般質問通告一覧」（ほかの定例会も同じ形式のPDF）
            </a>
          </li>
        )}
        <li>
          <a
            href={MINUTES_INDEX_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            出典：吉岡町議会「会議録」
          </a>
        </li>
      </ul>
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
