import type { TakasakiGeneralQuestionSet, TakasakiSession } from "../types";

/**
 * 集計のはじまりの会期。
 * 高崎市議会議員選挙は令和5年4月23日に行われ、今の任期はその後の
 * 令和5年第2回臨時会（令和5年5月19日）から始まっている。
 */
export const TAKASAKI_TERM_FIRST_SESSION_ID = "r5-2";

/** 集計期間の見出しに使う表記 */
export const TAKASAKI_TERM_LABEL = "今の任期（令和5年4月の選挙から）";

/**
 * 今の任期の会期だけを選ぶ。
 * 会期は新しい順に並んでいるので、任期の最初の会期までを切り出す。
 * 最初の会期が見つからないときは、取りこぼさないよう全件を返す。
 */
export function filterTakasakiSessionsInTerm<T extends { id: string }>(
  sessions: readonly T[],
  firstSessionId: string = TAKASAKI_TERM_FIRST_SESSION_ID
): T[] {
  const index = sessions.findIndex((session) => session.id === firstSessionId);
  return index < 0 ? [...sessions] : sessions.slice(0, index + 1);
}

/** 一般質問が行われるのは定例会だけで、臨時会では行われない */
export function isRegularSession(name: string): boolean {
  return !name.includes("臨時会");
}

export type TakasakiQuestionSummaryInput = {
  session: Pick<TakasakiSession, "id" | "name" | "members" | "chair">;
  /** その会期の一般質問。データのない会期は undefined */
  questions?: TakasakiGeneralQuestionSet;
};

/** 議員が1つの会期で取り上げた質問の項目 */
export type TakasakiQuestionItem = {
  sessionId: string;
  sessionName: string;
  date: string;
  kind: "general" | "representative";
  title: string;
  minutesUrl?: string;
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
  /** 質問した項目。新しい会期から順に並ぶ */
  items: TakasakiQuestionItem[];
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
  /** 集計期間の定例会のうち、まだ質問データのないもの */
  missingRegularSessions: { id: string; name: string }[];
  /** 質問回数の多い順。同数なら項目数の多い順、それも同じなら名前順 */
  counts: TakasakiMemberQuestionCount[];
  /** 集計期間に一度も質問しなかった議員 */
  silentMembers: TakasakiSilentMember[];
  /** 棒グラフの基準にする、1人あたりの最大項目数 */
  maxTopics: number;
};

/**
 * 会期ごとの一般質問データから、議員別の質問回数と質問項目をまとめる。
 *
 * 一般質問は1会期に1人1回までなので、回数は「何回の議会で質問に立ったか」を表す。
 * 質問データのない会期（会議録が未収録など）は集計から除き、
 * そのうち定例会だったものは missingRegularSessions に残して読者に伝える。
 */
export function summarizeMemberQuestions(
  inputs: readonly TakasakiQuestionSummaryInput[]
): TakasakiQuestionSummary {
  const counts = new Map<string, TakasakiMemberQuestionCount>();
  const sessions: { id: string; name: string }[] = [];
  const missingRegularSessions: { id: string; name: string }[] = [];

  const add = (
    session: TakasakiQuestionSummaryInput["session"],
    question: TakasakiGeneralQuestionSet["questions"][number],
    kind: "general" | "representative"
  ) => {
    const current = counts.get(question.member) ?? {
      member: question.member,
      faction: question.faction,
      generalQuestions: 0,
      representativeQuestions: 0,
      topics: 0,
      items: [],
    };
    current.faction = question.faction || current.faction;
    current.topics += question.topics.length;
    if (kind === "general") current.generalQuestions += 1;
    else current.representativeQuestions += 1;
    for (const topic of question.topics) {
      current.items.push({
        sessionId: session.id,
        sessionName: session.name,
        date: question.date,
        kind,
        title: topic.title,
        minutesUrl: question.minutesUrl,
      });
    }
    counts.set(question.member, current);
  };

  for (const { session, questions } of inputs) {
    if (!questions) {
      if (isRegularSession(session.name)) {
        missingRegularSessions.push({ id: session.id, name: session.name });
      }
      continue;
    }
    sessions.push({ id: session.id, name: session.name });
    for (const question of questions.questions) {
      add(session, question, "general");
    }
    for (const question of questions.representativeQuestions ?? []) {
      add(session, question, "representative");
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
    missingRegularSessions,
    counts: sorted,
    silentMembers: [...roster.values()].filter(
      (member) => !counts.has(member.name)
    ),
    maxTopics: sorted.reduce((max, item) => Math.max(max, item.topics), 0),
  };
}
