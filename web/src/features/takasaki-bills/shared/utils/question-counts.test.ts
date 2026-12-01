import { describe, expect, it } from "vitest";
import type {
  TakasakiGeneralQuestion,
  TakasakiGeneralQuestionSet,
  TakasakiSession,
} from "../types";
import {
  filterTakasakiSessionsByYear,
  summarizeMemberQuestions,
  type TakasakiQuestionSummaryInput,
} from "./question-counts";

function createQuestion(
  member: string,
  faction: string,
  topicCount: number
): TakasakiGeneralQuestion {
  return {
    date: "6月11日",
    member,
    faction,
    topics: Array.from({ length: topicCount }, (_, index) => ({
      title: `項目${index}`,
      points: [],
      exchanges: [],
    })),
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
        questions: [createQuestion("青木", "A会", 3)],
      }),
      createInput("s2", "令和8年第5回定例会", MEMBERS, "上田", {
        status: "published",
        questions: [
          createQuestion("井上", "B会", 5),
          createQuestion("青木", "A会", 2),
        ],
      }),
    ]);

    expect(summary.counts).toEqual([
      {
        member: "青木",
        faction: "A会",
        generalQuestions: 2,
        representativeQuestions: 0,
        topics: 5,
      },
      {
        member: "井上",
        faction: "B会",
        generalQuestions: 1,
        representativeQuestions: 0,
        topics: 5,
      },
    ]);
    expect(summary.maxTopics).toBe(5);
    expect(summary.sessions).toEqual([
      { id: "s1", name: "令和8年第4回定例会" },
      { id: "s2", name: "令和8年第5回定例会" },
    ]);
  });

  it("総括質疑も回数に数え、一般質問とは別に持つ", () => {
    const summary = summarizeMemberQuestions([
      createInput("s1", "令和8年第5回定例会", MEMBERS, "上田", {
        status: "published",
        questions: [createQuestion("青木", "A会", 1)],
        representativeQuestions: [createQuestion("青木", "A会", 2)],
      }),
    ]);

    expect(summary.counts).toEqual([
      {
        member: "青木",
        faction: "A会",
        generalQuestions: 1,
        representativeQuestions: 1,
        topics: 3,
      },
    ]);
  });

  it("一度も質問しなかった議員を、議長だったかどうかとあわせて返す", () => {
    const summary = summarizeMemberQuestions([
      createInput("s1", "令和8年第5回定例会", MEMBERS, "上田", {
        status: "published",
        questions: [createQuestion("青木", "A会", 1)],
      }),
    ]);

    expect(summary.silentMembers).toEqual([
      { name: "井上", faction: "B会", wasChair: false },
      { name: "上田", faction: "B会", wasChair: true },
    ]);
  });

  it("質問データのない会期は集計にも議員名簿にも含めない", () => {
    const summary = summarizeMemberQuestions([
      createInput(
        "s1",
        "令和8年第1回臨時会",
        [{ name: "遠藤", faction: "C会" }],
        "遠藤"
      ),
    ]);

    expect(summary).toEqual({
      sessions: [],
      counts: [],
      silentMembers: [],
      maxTopics: 0,
    });
  });

  it("会期名の先頭で年をしぼる", () => {
    expect(
      filterTakasakiSessionsByYear(
        [
          { name: "令和8年第5回定例会" },
          { name: "令和7年第5回定例会" },
          { name: "令和8年第1回臨時会" },
        ],
        "令和8年"
      )
    ).toEqual([{ name: "令和8年第5回定例会" }, { name: "令和8年第1回臨時会" }]);
  });
});
