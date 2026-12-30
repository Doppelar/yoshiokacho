import { describe, expect, it } from "vitest";
import { summarizeOtaMemberQuestions } from "@/features/ota-bills/shared/utils/question-counts";
import { YOSHIOKA_GENERAL_QUESTIONS } from "./general-questions";
import {
  YOSHIOKA_QUESTION_NOTICE_URLS,
  YOSHIOKA_TERM_START_DATE,
} from "./question-sources";
import { YOSHIOKA_CURRENT_ROSTER } from "./roster";

describe("吉岡町の一般質問データ", () => {
  it("すべて今の任期（令和5年4月30日から）の一般質問になっている", () => {
    expect(
      YOSHIOKA_GENERAL_QUESTIONS.filter(
        (question) => question.date < YOSHIOKA_TERM_START_DATE
      )
    ).toEqual([]);
  });

  it("任期中の定例会15回ぶんがそろい、どれにも通告一覧の出典がある", () => {
    const sessions = [
      ...new Set(YOSHIOKA_GENERAL_QUESTIONS.map((q) => q.sessionName)),
    ];
    expect(sessions).toHaveLength(15);
    expect(sessions.sort()).toEqual(
      Object.keys(YOSHIOKA_QUESTION_NOTICE_URLS).sort()
    );
  });

  it("質問した議員は全員、今の議員名簿にいる", () => {
    const names = new Set(YOSHIOKA_CURRENT_ROSTER.map((m) => m.name));
    expect(
      YOSHIOKA_GENERAL_QUESTIONS.filter((q) => !names.has(q.member))
    ).toEqual([]);
  });

  it("1人が1つの定例会で質問するのは1度まで", () => {
    const keys = YOSHIOKA_GENERAL_QUESTIONS.map(
      (q) => `${q.sessionName}:${q.member}`
    );
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("どの回にも質問項目があり、空の項目はない", () => {
    expect(
      YOSHIOKA_GENERAL_QUESTIONS.filter(
        (q) =>
          q.topics.length === 0 ||
          q.topics.some((topic) => topic.title.trim() === "")
      )
    ).toEqual([]);
  });

  it("新しい日付から順に並んでいる", () => {
    const dates = YOSHIOKA_GENERAL_QUESTIONS.map((q) => q.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("集計すると、全員が少なくとも1回は質問している", () => {
    const summary = summarizeOtaMemberQuestions(
      YOSHIOKA_GENERAL_QUESTIONS,
      YOSHIOKA_CURRENT_ROSTER
    );
    expect(summary.silentMembers).toEqual([]);
    expect(summary.sessions[0]).toBe("令和8年第4回定例会");
  });
});
