import { describe, expect, it } from "vitest";
import { type ItemClassification, tallyCouncilResults } from "./session-tally";

const passed: ItemClassification = { outcome: "passed", split: false };
const passedSplit: ItemClassification = { outcome: "passed", split: true };
const rejectedSplit: ItemClassification = { outcome: "rejected", split: true };
const report: ItemClassification = { outcome: "report", split: false };
const reportSplit: ItemClassification = { outcome: "report", split: true };
const undecided: ItemClassification = { outcome: "undecided", split: false };

describe("会期の議決結果の集計", () => {
  it("区分ごとに数え、採決したものだけ全会一致と賛否が分かれたものに分ける", () => {
    expect(
      tallyCouncilResults(
        [passed, passed, passedSplit, rejectedSplit, report, undecided],
        (item) => item
      )
    ).toEqual({
      total: 6,
      passed: 3,
      rejected: 1,
      reports: 1,
      undecided: 1,
      unanimous: 2,
      split: 2,
    });
  });

  it("報告と継続審査は賛否の数に入れない", () => {
    const tally = tallyCouncilResults([reportSplit, undecided], (item) => item);
    expect(tally.unanimous + tally.split).toBe(0);
  });

  it("議案がなければすべて0になる", () => {
    expect(tallyCouncilResults([], (item: ItemClassification) => item)).toEqual(
      {
        total: 0,
        passed: 0,
        rejected: 0,
        reports: 0,
        undecided: 0,
        unanimous: 0,
        split: 0,
      }
    );
  });
});
