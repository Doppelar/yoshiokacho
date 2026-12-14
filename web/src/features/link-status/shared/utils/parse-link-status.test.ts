import { describe, expect, it } from "vitest";
import { formatCheckedAt, parseLinkStatus } from "./parse-link-status";

describe("parseLinkStatus", () => {
  it("自動チェックが書き出した結果を読み取る", () => {
    const status = parseLinkStatus({
      version: 1,
      latest: {
        checkedAt: "2026-12-14T09:23:00.000Z",
        runUrl: "https://github.com/run/1",
        checked: 540,
        broken: [
          {
            name: "吉岡町",
            reason: "HTTP 404",
            url: "https://a.example/",
            prefectureId: "gunma",
          },
        ],
        skipped: [],
      },
      history: [
        {
          checkedAt: "2026-12-14T09:23:00.000Z",
          runUrl: "https://github.com/run/1",
          checked: 540,
          broken: 1,
          skipped: 0,
        },
      ],
    });
    expect(status?.latest.checked).toBe(540);
    expect(status?.latest.broken).toEqual([
      {
        name: "吉岡町",
        reason: "HTTP 404",
        url: "https://a.example/",
        prefectureId: "gunma",
      },
    ]);
    expect(status?.history).toHaveLength(1);
  });

  it.each([
    ["中身がない", null],
    ["latest がない", { history: [] }],
    ["日時が読めない", { latest: { checkedAt: "きのう" } }],
  ])("%sときは null を返す", (_label, value) => {
    expect(parseLinkStatus(value)).toBeNull();
  });

  it("項目の型が違うものは、空や0にして読み進める", () => {
    const status = parseLinkStatus({
      latest: {
        checkedAt: "2026-12-14T09:23:00.000Z",
        checked: "たくさん",
        broken: [{ name: 1, reason: "HTTP 500" }, "壊れた行"],
      },
      history: [{ checkedAt: "" }, { checkedAt: "2026-12-13T09:00:00.000Z" }],
    });
    expect(status?.latest.checked).toBe(0);
    expect(status?.latest.broken).toEqual([
      { name: "", reason: "HTTP 500", url: "", prefectureId: "" },
    ]);
    expect(status?.latest.skipped).toEqual([]);
    expect(status?.history.map((entry) => entry.checkedAt)).toEqual([
      "2026-12-13T09:00:00.000Z",
    ]);
  });
});

describe("formatCheckedAt", () => {
  it("日本時間で月日と時刻を表す", () => {
    expect(formatCheckedAt("2026-12-14T09:23:00.000Z")).toBe("12月14日 18:23");
  });

  it("読めない日時は空文字にする", () => {
    expect(formatCheckedAt("きのう")).toBe("");
  });
});
