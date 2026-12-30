import { describe, expect, it } from "vitest";
import {
  daysSince,
  describeFirstBroken,
  formatCheckedAt,
  parseLinkStatus,
} from "./parse-link-status";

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
            firstBrokenAt: "2026-12-13T01:00:00.000Z",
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
        firstBrokenAt: "2026-12-13T01:00:00.000Z",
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
      {
        name: "",
        reason: "HTTP 500",
        url: "",
        prefectureId: "",
        firstBrokenAt: "",
      },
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

describe("自動チェックでは確かめられなかったリンク", () => {
  it("開けないリンクとは別に読み取り、古い結果ファイルでは空にする", () => {
    const base = {
      checkedAt: "2026-12-30T00:00:00.000Z",
      runUrl: "",
      checked: 3,
      broken: [],
      skipped: [],
    };
    const status = parseLinkStatus({
      latest: {
        ...base,
        unverified: [
          {
            name: "大分市",
            reason: "自動チェックからのアクセスを断られた（HTTP 403）",
            url: "https://oita.example/",
            prefectureId: "oita",
          },
        ],
      },
      history: [],
    });
    expect(status?.latest.unverified.map((item) => item.name)).toEqual([
      "大分市",
    ]);
    expect(status?.latest.broken).toEqual([]);
    expect(
      parseLinkStatus({ latest: base, history: [] })?.latest.unverified
    ).toEqual([]);
  });
});

describe("開けないリンクを初めて確認した日時", () => {
  it("日本時間の日付で、何日前からかを数える", () => {
    // 12月24日 10:14（日本時間）から 12月29日 12:33（日本時間）まで
    expect(
      daysSince("2026-12-24T01:14:00.000Z", "2026-12-29T03:33:00.000Z")
    ).toBe(5);
    // 日本時間で同じ日なら0日
    expect(
      daysSince("2026-12-28T15:30:00.000Z", "2026-12-29T03:33:00.000Z")
    ).toBe(0);
    expect(daysSince("", "2026-12-29T03:33:00.000Z")).toBeNull();
  });

  it("日時と、何日前からかを並べて書く", () => {
    expect(
      describeFirstBroken(
        "2026-12-24T01:14:00.000Z",
        "2026-12-29T03:33:00.000Z"
      )
    ).toBe("12月24日 10:14（5日前から）");
    expect(
      describeFirstBroken(
        "2026-12-29T03:33:00.000Z",
        "2026-12-29T03:33:00.000Z"
      )
    ).toBe("12月29日 12:33（今回が初めて）");
  });

  it("記録がないときは空文字にする", () => {
    expect(describeFirstBroken("", "2026-12-29T03:33:00.000Z")).toBe("");
  });
});
