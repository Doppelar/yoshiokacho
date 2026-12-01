import { describe, expect, it } from "vitest";
import type {
  TakasakiGeneralQuestion,
  TakasakiGeneralQuestionSet,
  TakasakiSession,
} from "../types";
import {
  filterTakasakiSessionsInTerm,
  isRegularSession,
  summarizeMemberQuestions,
  type TakasakiQuestionSummaryInput,
} from "./question-counts";

function createQuestion(
  member: string,
  faction: string,
  topicTitles: readonly string[]
): TakasakiGeneralQuestion {
  return {
    date: "6月11日",
    member,
    faction,
    minutesUrl: "https://example.com/minutes",
    topics: topicTitles.map((title) => ({ title, points: [], exchanges: [] })),
  };
}

function createInput(
  id: string,
  name: string,
  members: TakasakiSession["members"],
  chair: string,
  questions?: TakasakiGeneralQuestionSet
): TakasakiQuestionSummaryInput {
  return { session: { id, name, members, chair }, questions };
}

const MEMBERS = [
  { name: "青木", faction: "A会" },
  { name: "井上", faction: "B会" },
  { name: "上田", faction: "B会" },
];

describe("議員別の質問回数", () => {
  it("会期をまたいで回数と項目数を合計し、多い順に並べる", () => {
    const summary = summarizeMemberQuestions([
      createInput("s1", "令和8年第4回定例会", MEMBERS, "上田", {
        status: "published",
        questions: [createQuestion("青木", "A会", ["道路", "公園", "学校"])],
      }),
      createInput("s2", "令和8年第5回定例会", MEMBERS, "上田", {
        status: "published",
        questions: [
          createQuestion("井上", "B会", [
            "ごみ",
            "water",
            "防災",
            "医療",
            "税",
          ]),
          createQuestion("青木", "A会", ["交通", "福祉"]),
        ],
      }),
    ]);

    expect(
      summary.counts.map(({ member, generalQuestions, topics }) => ({
        member,
        generalQuestions,
        topics,
      }))
    ).toEqual([
      { member: "青木", generalQuestions: 2, topics: 5 },
      { member: "井上", generalQuestions: 1, topics: 5 },
    ]);
    expect(summary.maxTopics).toBe(5);
    expect(summary.sessions).toEqual([
      { id: "s1", name: "令和8年第4回定例会" },
      { id: "s2", name: "令和8年第5回定例会" },
    ]);
  });

  it("質問した項目を、会期名とあわせて残す", () => {
    const summary = summarizeMemberQuestions([
      createInput("s1", "令和8年第5回定例会", MEMBERS, "上田", {
        status: "published",
        questions: [createQuestion("青木", "A会", ["道路", "公園"])],
      }),
    ]);

    expect(summary.counts[0].items).toEqual([
      {
        sessionId: "s1",
        sessionName: "令和8年第5回定例会",
        date: "6月11日",
        kind: "general",
        title: "道路",
        minutesUrl: "https://example.com/minutes",
      },
      {
        sessionId: "s1",
        sessionName: "令和8年第5回定例会",
        date: "6月11日",
        kind: "general",
        title: "公園",
        minutesUrl: "https://example.com/minutes",
      },
    ]);
  });

  it("総括質疑も回数に数え、一般質問とは別に持つ", () => {
    const summary = summarizeMemberQuestions([
      createInput("s1", "令和8年第5回定例会", MEMBERS, "上田", {
        status: "published",
        questions: [createQuestion("青木", "A会", ["道路"])],
        representativeQuestions: [
          createQuestion("青木", "A会", ["予算", "税"]),
        ],
      }),
    ]);

    const [first] = summary.counts;
    expect(first.generalQuestions).toBe(1);
    expect(first.representativeQuestions).toBe(1);
    expect(first.topics).toBe(3);
    expect(first.items.map((item) => item.kind)).toEqual([
      "general",
      "representative",
      "representative",
    ]);
  });

  it("一度も質問しなかった議員を、議長だったかどうかとあわせて返す", () => {
    const summary = summarizeMemberQuestions([
      createInput("s1", "令和8年第5回定例会", MEMBERS, "上田", {
        status: "published",
        questions: [createQuestion("青木", "A会", ["道路"])],
      }),
    ]);

    expect(summary.silentMembers).toEqual([
      { name: "井上", faction: "B会", wasChair: false },
      { name: "上田", faction: "B会", wasChair: true },
    ]);
  });

  it("質問データのない定例会は未収録として残し、臨時会は残さない", () => {
    const summary = summarizeMemberQuestions([
      createInput("s1", "令和8年第2回定例会", MEMBERS, "上田"),
      createInput("s2", "令和8年第1回臨時会", MEMBERS, "上田"),
    ]);

    expect(summary.missingRegularSessions).toEqual([
      { id: "s1", name: "令和8年第2回定例会" },
    ]);
    expect(summary.sessions).toEqual([]);
    expect(summary.counts).toEqual([]);
    expect(summary.silentMembers).toEqual([]);
    expect(summary.maxTopics).toBe(0);
  });
});

describe("任期で会期をしぼる", () => {
  const sessions = [
    { id: "r8-5" },
    { id: "r5-3" },
    { id: "r5-2" },
    { id: "r5-1" },
    { id: "r4-5" },
  ];

  it("新しい順の並びから、任期の最初の会期までを取る", () => {
    expect(filterTakasakiSessionsInTerm(sessions, "r5-2")).toEqual([
      { id: "r8-5" },
      { id: "r5-3" },
      { id: "r5-2" },
    ]);
  });

  it("最初の会期が見つからなければ全件返す", () => {
    expect(filterTakasakiSessionsInTerm(sessions, "r9-9")).toEqual(sessions);
  });
});

describe("定例会かどうか", () => {
  it("臨時会だけを除く", () => {
    expect(isRegularSession("令和8年第5回定例会")).toBe(true);
    expect(isRegularSession("令和8年第1回臨時会")).toBe(false);
  });
});
