import type { TakasakiGeneralQuestionSet, TakasakiSession } from "../types";

/** 質問回数ページで集計する年。会期名の先頭と一致させる */
export const TAKASAKI_QUESTION_COUNT_YEAR = "令和8年";

/** 「令和8年第5回定例会」のような会期名から、その年のものだけを選ぶ */
export function filterTakasakiSessionsByYear<T extends { name: string }>(
  sessions: readonly T[],
  year: string
): T[] {
  return sessions.filter((session) => session.name.startsWith(year));
}

export type TakasakiQuestionSummaryInput = {
  session: Pick<TakasakiSession, "id" | "name" | "members" | "chair">;
  /** その会期の一般質問。データのない会期は undefined */
  questions?: TakasakiGeneralQuestionSet;
};

export type TakasakiMemberQuestionCount = {
  member: string;
  faction: string;
  /** 一般質問に立った回数（1会期につき最大1回） */
  generalQuestions: number;
  /** 総括質疑に立った回数 */
  representativeQuestions: number;
  /** 質問した項目の数（一般質問・総括質疑の合計） */
  topics: number;
};

export type TakasakiSilentMember = {
  name: string;
  faction: string;
  /** 集計した会期のいずれかで議長だったか（議長は慣例として一般質問を行わない） */
  wasChair: boolean;
};

export type TakasakiQuestionSummary = {
  /** 実際に集計できた会期 */
  sessions: { id: string; name: string }[];
  /** 質問回数の多い順。同数なら項目数の多い順、それも同じなら名前順 */
  counts: TakasakiMemberQuestionCount[];
  /** 集計期間に一度も質問しなかった議員 */
  silentMembers: TakasakiSilentMember[];
  /** 棒グラフの基準にする、1人あたりの最大項目数 */
  maxTopics: number;
};

/**
 * 会期ごとの一般質問データから、議員別の質問回数をまとめる。
 *
 * 一般質問は1会期に1人1回までなので、回数は「何回の議会で質問に立ったか」を表す。
 * 質問データのない会期（会議録が未公開など）は集計から除く。
 */
export function summarizeMemberQuestions(
  inputs: readonly TakasakiQuestionSummaryInput[]
): TakasakiQuestionSummary {
  const counts = new Map<string, TakasakiMemberQuestionCount>();
  const sessions: { id: string; name: string }[] = [];

  const add = (
    member: string,
    faction: string,
    topics: number,
    kind: "general" | "representative"
  ) => {
    const current = counts.get(member) ?? {
      member,
      faction,
      generalQuestions: 0,
      representativeQuestions: 0,
      topics: 0,
    };
    current.faction = faction || current.faction;
    current.topics += topics;
    if (kind === "general") current.generalQuestions += 1;
    else current.representativeQuestions += 1;
    counts.set(member, current);
  };

  for (const { session, questions } of inputs) {
    if (!questions) continue;
    sessions.push({ id: session.id, name: session.name });
    for (const question of questions.questions) {
      add(question.member, question.faction, question.topics.length, "general");
    }
    for (const question of questions.representativeQuestions ?? []) {
      add(
        question.member,
        question.faction,
        question.topics.length,
        "representative"
      );
    }
  }

  const sorted = [...counts.values()].sort(
    (a, b) =>
      b.generalQuestions +
        b.representativeQuestions -
        (a.generalQuestions + a.representativeQuestions) ||
      b.topics - a.topics ||
      a.member.localeCompare(b.member, "ja")
  );

  const roster = new Map<string, TakasakiSilentMember>();
  for (const { session, questions } of inputs) {
    if (!questions) continue;
    for (const member of session.members) {
      const entry = roster.get(member.name) ?? {
        name: member.name,
        faction: member.faction,
        wasChair: false,
      };
      entry.faction = member.faction;
      if (member.name === session.chair) entry.wasChair = true;
      roster.set(member.name, entry);
    }
  }

  return {
    sessions,
    counts: sorted,
    silentMembers: [...roster.values()].filter(
      (member) => !counts.has(member.name)
    ),
    maxTopics: sorted.reduce((max, item) => Math.max(max, item.topics), 0),
  };
}
