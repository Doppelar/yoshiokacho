import { describe, expect, it } from "vitest";
import { OTA_GENERAL_QUESTIONS } from "../general-questions";
import { OTA_CURRENT_ROSTER } from "../roster";
import type { OtaGeneralQuestion } from "../types/ota-bill";
import {
  OTA_TERM_START_DATE,
  summarizeOtaMemberQuestions,
} from "./question-counts";

const roster = [
  { name: "青木雅浩", faction: "志友会" },
  { name: "水野正己", faction: "日本共産党" },
  { name: "山田隆史", faction: "太田クラブ" },
];

function question(
  member: string,
  date: string,
  topics: string[],
  sessionName = "令和8年12月定例会"
): OtaGeneralQuestion {
  return {
    sessionName,
    date,
    member,
    topics: topics.map((title) => ({ title })),
  };
}

describe("データが今の任期ぶんだけであること", () => {
  it("すべて令和5年4月の選挙より後の一般質問になっている", () => {
    expect(
      OTA_GENERAL_QUESTIONS.filter(
        (question) => question.date <= OTA_TERM_START_DATE
      )
    ).toEqual([]);
  });
});

describe("議員別の質問回数の集計", () => {
  it("回数・項目数を数え、回数の多い順に並べる", () => {
    const summary = summarizeOtaMemberQuestions(
      [
        question("水野正己", "2026-12-02", ["A", "B"]),
        question("青木雅浩", "2026-12-01", ["C"]),
        question("青木雅浩", "2026-09-05", ["D"], "令和8年9月定例会"),
      ],
      roster
    );
    expect(summary.counts.map((c) => [c.member, c.times, c.topics])).toEqual([
      ["青木雅浩", 2, 2],
      ["水野正己", 1, 2],
    ]);
    expect(summary.maxTopics).toBe(2);
    expect(summary.sessions).toEqual(["令和8年12月定例会", "令和8年9月定例会"]);
  });

  it("回数が同じなら項目数の多い順に並べる", () => {
    const summary = summarizeOtaMemberQuestions(
      [
        question("青木雅浩", "2026-12-01", ["C"]),
        question("水野正己", "2026-12-02", ["A", "B"]),
      ],
      roster
    );
    expect(summary.counts.map((c) => c.member)).toEqual([
      "水野正己",
      "青木雅浩",
    ]);
  });

  it("会派は今の名簿から引き、名簿にない議員は空にする", () => {
    const summary = summarizeOtaMemberQuestions(
      [question("引退 太郎", "2026-12-01", ["A"])],
      roster
    );
    expect(summary.counts[0].faction).toBe("");
  });

  it("一度も質問しなかった名簿の議員を silentMembers に残す", () => {
    const summary = summarizeOtaMemberQuestions(
      [question("青木雅浩", "2026-12-01", ["A"])],
      roster
    );
    expect(summary.silentMembers.map((m) => m.name)).toEqual([
      "水野正己",
      "山田隆史",
    ]);
  });

  it("質問がなければすべて空になる", () => {
    const summary = summarizeOtaMemberQuestions([], roster);
    expect(summary.counts).toEqual([]);
    expect(summary.maxTopics).toBe(0);
    expect(summary.silentMembers).toHaveLength(roster.length);
  });
});

describe("実データの集計", () => {
  it("会派が引けない議員がいない（名簿と表記が揃っている）", () => {
    const summary = summarizeOtaMemberQuestions(
      OTA_GENERAL_QUESTIONS,
      OTA_CURRENT_ROSTER
    );
    expect(summary.counts.filter((c) => c.faction === "")).toEqual([]);
  });

  it("のべ回数と項目数がデータの合計と一致する", () => {
    const summary = summarizeOtaMemberQuestions(
      OTA_GENERAL_QUESTIONS,
      OTA_CURRENT_ROSTER
    );
    expect(summary.counts.reduce((sum, c) => sum + c.times, 0)).toBe(
      OTA_GENERAL_QUESTIONS.length
    );
    expect(summary.counts.reduce((sum, c) => sum + c.topics, 0)).toBe(
      OTA_GENERAL_QUESTIONS.reduce((sum, q) => sum + q.topics.length, 0)
    );
  });
});
