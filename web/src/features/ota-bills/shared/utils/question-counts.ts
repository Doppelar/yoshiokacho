import type {
  OtaCouncilMember,
  OtaGeneralQuestion,
  OtaQuestionTopic,
} from "../types/ota-bill";

/**
 * 任期のはじまり。太田市議会議員一般選挙は令和5年4月23日に行われ、
 * 今の任期はその後の令和5年6月定例会から始まっている。
 * OTA_GENERAL_QUESTIONS はこの日より後のものだけを生成しているため、
 * ここでは絞り込まず、データがそうなっていることをテストで確かめる。
 */
export const OTA_TERM_START_DATE = "2023-04-23";

/** 集計期間の見出しに使う表記 */
export const OTA_TERM_LABEL = "今の任期（令和5年4月の選挙から）";

export type OtaMemberQuestionCount = {
  member: string;
  faction: string;
  /** 一般質問に立った回数（1つの定例会につき最大1回） */
  times: number;
  /** 質問した項目の数。小項目は大項目の内訳なので数えない */
  topics: number;
  /** 質問した日ごとの項目。新しい日から順に並ぶ */
  days: {
    sessionName: string;
    date: string;
    minutesUrl?: string;
    topics: readonly OtaQuestionTopic[];
  }[];
};

export type OtaQuestionSummary = {
  /** 集計した定例会。新しい順 */
  sessions: string[];
  /** 質問回数の多い順。同数なら項目数の多い順、それも同じなら名前順 */
  counts: OtaMemberQuestionCount[];
  /** 集計期間に一度も質問しなかった、今の名簿の議員 */
  silentMembers: OtaCouncilMember[];
  /** 棒グラフの基準にする、1人あたりの最大項目数 */
  maxTopics: number;
};

/**
 * 一般質問の記録から、議員別の質問回数と質問項目をまとめる。
 *
 * 一般質問は1つの定例会で1人1回までなので、回数は「何回の議会で質問に立ったか」を表す。
 * 議員を辞めた人も記録には残るため、会派は今の名簿から引き、
 * 名簿にない人は会派を空にする。
 */
export function summarizeOtaMemberQuestions(
  questions: readonly OtaGeneralQuestion[],
  roster: readonly OtaCouncilMember[]
): OtaQuestionSummary {
  const factions = new Map(
    roster.map((member) => [member.name, member.faction])
  );
  const counts = new Map<string, OtaMemberQuestionCount>();
  const sessions: string[] = [];

  for (const question of questions) {
    if (!sessions.includes(question.sessionName)) {
      sessions.push(question.sessionName);
    }
    const current = counts.get(question.member) ?? {
      member: question.member,
      faction: factions.get(question.member) ?? "",
      times: 0,
      topics: 0,
      days: [],
    };
    current.times += 1;
    current.topics += question.topics.length;
    current.days.push({
      sessionName: question.sessionName,
      date: question.date,
      minutesUrl: question.minutesUrl,
      topics: question.topics,
    });
    counts.set(question.member, current);
  }

  const sorted = [...counts.values()].sort(
    (a, b) =>
      b.times - a.times ||
      b.topics - a.topics ||
      a.member.localeCompare(b.member, "ja")
  );

  return {
    sessions,
    counts: sorted,
    silentMembers: roster.filter((member) => !counts.has(member.name)),
    maxTopics: sorted.reduce((max, item) => Math.max(max, item.topics), 0),
  };
}
