import { describe, expect, it } from "vitest";
import { OTA_BILLS } from "../bills";
import { isOtaSplitVote, tallyOtaSessionResults } from "./votes";

describe("太田市の賛否が分かれた採決の判定", () => {
  it("賛成多数・賛成少数は賛否が分かれたものとする", () => {
    expect(isOtaSplitVote({ vote: "賛成多数" })).toBe(true);
    expect(isOtaSplitVote({ vote: "賛成少数" })).toBe(true);
  });

  it("賛成全員は賛否が分かれていない", () => {
    expect(isOtaSplitVote({ vote: "賛成全員" })).toBe(false);
  });

  it("採決のない報告は賛否が分かれていない", () => {
    expect(isOtaSplitVote({ vote: null })).toBe(false);
  });
});

describe("太田市の会期の議決結果の集計", () => {
  it("可決・否決・報告と、全会一致・賛否が分かれたものを数え分ける", () => {
    expect(
      tallyOtaSessionResults([
        { vote: "賛成全員", status: "可決" },
        { vote: "賛成全員", status: "認定" },
        { vote: "賛成多数", status: "可決" },
        { vote: "賛成少数", status: "否決" },
        { vote: null, status: "報告" },
      ])
    ).toEqual({
      total: 5,
      passed: 3,
      rejected: 1,
      reports: 1,
      undecided: 0,
      unanimous: 2,
      split: 2,
    });
  });

  it("議案がなければすべて0になる", () => {
    expect(tallyOtaSessionResults([])).toEqual({
      total: 0,
      passed: 0,
      rejected: 0,
      reports: 0,
      undecided: 0,
      unanimous: 0,
      split: 0,
    });
  });

  it("実データでは採決したものの合計が、報告以外の件数と一致する", () => {
    const tally = tallyOtaSessionResults(OTA_BILLS);
    expect(tally.unanimous + tally.split).toBe(tally.total - tally.reports);
    expect(tally.passed + tally.rejected).toBe(tally.total - tally.reports);
    expect(tally.split).toBeGreaterThan(0);
  });
});
