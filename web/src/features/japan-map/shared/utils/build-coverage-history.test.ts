import { describe, expect, it } from "vitest";
import {
  buildCoverageChart,
  countCoverageByKind,
  countMuseOverlap,
  coverageAxisMax,
  coverageSpanInDays,
  totalOf,
  withCurrentPoint,
} from "./build-coverage-history";

const MUSE = "https://muse.ai/s/mirai-gikai-example-shi-abc/def";

describe("countCoverageByKind", () => {
  it("MUSE版とそれ以外に分けて数える", () => {
    expect(
      countCoverageByKind([
        {
          prefectureId: "gunma",
          municipalities: [
            { name: "吉岡町", status: "live", href: "/" },
            { name: "高崎市", status: "live", href: MUSE },
            { name: "前橋市", status: "upcoming" },
          ],
        },
      ])
    ).toEqual({ muse: 1, localEdition: 1, total: 2 });
  });

  it("同じ都道府県の同じ市区町村は1つとして数える", () => {
    expect(
      countCoverageByKind([
        {
          prefectureId: "nara",
          municipalities: [
            { name: "奈良市", status: "live", href: MUSE },
            { name: "奈良市", status: "live", href: MUSE },
          ],
        },
      ]).total
    ).toBe(1);
  });

  it("両方の公開形態があれば、登録順によらずみらい議会地方版に1件計上する", () => {
    const municipalities = [
      { name: "川崎市 ", status: "live", href: MUSE },
      { name: "川崎市", status: "live", href: "/kawasaki" },
    ] as const;
    for (const entries of [municipalities, [...municipalities].reverse()]) {
      expect(
        countCoverageByKind([
          { prefectureId: "kanagawa", municipalities: entries },
        ])
      ).toEqual({ muse: 0, localEdition: 1, total: 1 });
    }
  });

  it("同じ名前でも都道府県が違えば別に数える", () => {
    expect(
      countCoverageByKind([
        {
          prefectureId: "hokkaido",
          municipalities: [{ name: "伊達市", status: "live", href: MUSE }],
        },
        {
          prefectureId: "fukushima",
          municipalities: [{ name: "伊達市", status: "live", href: MUSE }],
        },
      ]).total
    ).toBe(2);
  });

  it("リンクのない公開済みは数えない", () => {
    expect(
      countCoverageByKind([
        {
          prefectureId: "hyogo",
          municipalities: [{ name: "宝塚市", status: "live", href: "  " }],
        },
      ]).total
    ).toBe(0);
  });

  it("同じ市の別サイトは自治体として数えない", () => {
    expect(
      countCoverageByKind([
        {
          prefectureId: "kanagawa",
          municipalities: [
            {
              name: "川崎市",
              status: "live",
              href: "https://example.vercel.app/",
              additionalSites: [{ label: "別サイト", href: MUSE }],
            },
          ],
        },
      ])
    ).toEqual({ muse: 0, localEdition: 1, total: 1 });
  });
});

describe("withCurrentPoint", () => {
  const history = [
    { date: "2026-12-01", muse: 10, localEdition: 2 },
    { date: "2026-12-05", muse: 20, localEdition: 3 },
  ];

  it("記録の最後と今の数が同じならそのまま返す", () => {
    expect(
      withCurrentPoint(
        history,
        { muse: 20, localEdition: 3, total: 23 },
        "2026-12-07"
      )
    ).toBe(history);
  });

  it("今の数が違えば今日の点を足す", () => {
    expect(
      withCurrentPoint(
        history,
        { muse: 25, localEdition: 3, total: 28 },
        "2026-12-07"
      ).at(-1)
    ).toEqual({ date: "2026-12-07", muse: 25, localEdition: 3 });
  });

  it("同じ日の記録があれば置き換えて重複させない", () => {
    const updated = withCurrentPoint(
      history,
      { muse: 21, localEdition: 3, total: 24 },
      "2026-12-05"
    );
    expect(updated).toHaveLength(2);
    expect(updated.at(-1)).toEqual({
      date: "2026-12-05",
      muse: 21,
      localEdition: 3,
    });
  });

  it("記録が空でも今日の点だけで成り立つ", () => {
    expect(
      withCurrentPoint([], { muse: 1, localEdition: 0, total: 1 }, "2026-12-07")
    ).toEqual([{ date: "2026-12-07", muse: 1, localEdition: 0 }]);
  });
});

describe("coverageAxisMax", () => {
  it.each([
    [0, 20],
    [18, 20],
    [21, 40],
    [398, 400],
    [400, 400],
    [401, 500],
    [501, 600],
    [1700, 1800],
  ])("最大%iなら目盛りの最大は%i", (maxTotal, expected) => {
    expect(coverageAxisMax(maxTotal)).toBe(expected);
  });
});

describe("buildCoverageChart", () => {
  const history = [
    { date: "2026-10-13", muse: 0, localEdition: 18 },
    { date: "2026-10-23", muse: 10, localEdition: 18 },
    { date: "2026-11-12", muse: 160, localEdition: 40 },
  ];

  it("横位置は日付の間隔どおりに並べる", () => {
    const { points } = buildCoverageChart(history);
    // 10/13 から 11/12 までの30日のうち、10/23 は10日目。
    expect(points.map((point) => Math.round(point.x))).toEqual([0, 33, 100]);
  });

  it("縦位置は目盛りの最大値に対する割合で、合計が上端になる", () => {
    const chart = buildCoverageChart(history);
    expect(chart.axisMax).toBe(200);
    expect(chart.points.at(-1)).toMatchObject({
      total: 200,
      localEditionY: 20,
      totalY: 100,
    });
  });

  it("目盛りは0から最大値まで等間隔で並ぶ", () => {
    expect(buildCoverageChart(history).ticks).toEqual([0, 100, 200]);
  });

  it("記録が1点だけでも横位置が決まる", () => {
    const { points } = buildCoverageChart([history[0]]);
    expect(points).toHaveLength(1);
    expect(points[0].x).toBe(0);
  });
});

describe("totalOf と coverageSpanInDays", () => {
  it("合計はMUSE版とそれ以外の和", () => {
    expect(totalOf({ date: "2026-12-07", muse: 363, localEdition: 35 })).toBe(
      398
    );
  });

  it("期間は最初と最後の記録の日数", () => {
    expect(
      coverageSpanInDays([
        { date: "2026-10-13", muse: 0, localEdition: 18 },
        { date: "2026-12-07", muse: 363, localEdition: 35 },
      ])
    ).toBe(55);
  });

  it("記録が1点以下なら0日", () => {
    expect(coverageSpanInDays([])).toBe(0);
    expect(
      coverageSpanInDays([{ date: "2026-10-13", muse: 0, localEdition: 18 }])
    ).toBe(0);
  });
});

describe("countMuseOverlap", () => {
  it("みらい議会地方版として数えた市町村のうち、MUSE版もあるものを数える", () => {
    expect(
      countMuseOverlap([
        {
          prefectureId: "gunma",
          municipalities: [
            {
              name: "高崎市",
              status: "live",
              href: "/takasaki",
              museHref: MUSE,
            },
            { name: "桐生市", status: "live", href: MUSE },
            { name: "前橋市", status: "live", href: "/maebashi" },
          ],
        },
        {
          prefectureId: "shiga",
          municipalities: [
            {
              name: "草津市",
              status: "live",
              href: "https://example.vercel.app/",
              additionalSites: [{ label: "別サイト", href: MUSE }],
            },
          ],
        },
      ])
    ).toBe(2);
  });

  it("別サイトがどちらもMUSE以外、または準備中のものは数えない", () => {
    expect(
      countMuseOverlap([
        {
          prefectureId: "kanagawa",
          municipalities: [
            {
              name: "相模原市",
              status: "live",
              href: "https://a.vercel.app/",
              additionalSites: [
                { label: "別サイト", href: "https://b.vercel.app/" },
              ],
            },
            { name: "横浜市", status: "upcoming", museHref: MUSE },
          ],
        },
      ])
    ).toBe(0);
  });
});
