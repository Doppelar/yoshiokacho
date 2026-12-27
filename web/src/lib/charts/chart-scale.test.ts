import { describe, expect, it } from "vitest";
import {
  formatOkuTick,
  niceTicks,
  positionPercent,
  shortFiscalYearLabel,
} from "./chart-scale";

describe("niceTicks", () => {
  it("0から最大値までを切りのよい間隔で区切る", () => {
    expect(niceTicks(0, 201_846_531_000)).toEqual([
      0, 50_000_000_000, 100_000_000_000, 150_000_000_000, 200_000_000_000,
      250_000_000_000,
    ]);
  });

  it("人口のように0から離れた範囲も最小値・最大値を含む", () => {
    expect(niceTicks(363_150, 368_109, 4)).toEqual([
      362_000, 364_000, 366_000, 368_000, 370_000,
    ]);
  });

  it("最小値と最大値が同じでも幅をもたせる", () => {
    const ticks = niceTicks(100, 100);
    expect(ticks[0]).toBeLessThan(100);
    expect(ticks.at(-1)).toBeGreaterThan(100);
  });

  it("0だけなら0と1", () => {
    expect(niceTicks(0, 0)).toEqual([0, 1]);
  });
});

describe("positionPercent", () => {
  it("範囲内の位置を%で返す", () => {
    expect(positionPercent(5, 0, 10)).toBe(50);
    expect(positionPercent(364_000, 362_000, 370_000)).toBe(25);
  });

  it("範囲外は0〜100にそろえる", () => {
    expect(positionPercent(-1, 0, 10)).toBe(0);
    expect(positionPercent(11, 0, 10)).toBe(100);
  });

  it("範囲の幅が0なら0", () => {
    expect(positionPercent(3, 3, 3)).toBe(0);
  });
});

describe("shortFiscalYearLabel", () => {
  it("和暦の年度を短くする", () => {
    expect(shortFiscalYearLabel("平成29年度")).toBe("H29");
    expect(shortFiscalYearLabel("令和元年度")).toBe("R1");
    expect(shortFiscalYearLabel("令和8年度")).toBe("R8");
    expect(shortFiscalYearLabel("令和4年度末")).toBe("R4");
  });

  it("和暦の年度でなければそのまま", () => {
    expect(shortFiscalYearLabel("2020年")).toBe("2020年");
  });
});

describe("formatOkuTick", () => {
  it("億円単位の目盛り表記", () => {
    expect(formatOkuTick(0)).toBe("0");
    expect(formatOkuTick(50_000_000_000)).toBe("500億");
    expect(formatOkuTick(200_000_000_000)).toBe("2,000億");
  });
});
