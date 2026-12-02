import { describe, expect, it } from "vitest";
import { excludeCompletedRegionPrefectures } from "./exclude-completed-region-prefectures";
import type { CompletedRegion } from "./get-completed-regions";

const PREFECTURES = [
  { id: "31", name: "鳥取県", region: "中国" },
  { id: "32", name: "島根県", region: "中国" },
  { id: "02", name: "青森県", region: "東北" },
  { id: "20", name: "長野県", region: "中部" },
] as const;

const CHUGOKU: CompletedRegion = {
  region: "中国",
  label: "中国地方",
  prefectureTotal: 5,
  municipalityTotal: 107,
  shortNames: ["鳥取", "島根", "岡山", "広島", "山口"],
};

const TOHOKU: CompletedRegion = {
  region: "東北",
  label: "東北地方",
  prefectureTotal: 6,
  municipalityTotal: 227,
  shortNames: ["青森", "岩手", "宮城", "秋田", "山形", "福島"],
};

describe("地方ごと達成した県を一覧から外す", () => {
  it("達成した地方の県だけを取り除く", () => {
    expect(
      excludeCompletedRegionPrefectures([...PREFECTURES], [CHUGOKU]).map(
        (item) => item.name
      )
    ).toEqual(["青森県", "長野県"]);
  });

  it("達成した地方がなければ何も取り除かない", () => {
    expect(
      excludeCompletedRegionPrefectures([...PREFECTURES], [])
    ).toHaveLength(PREFECTURES.length);
  });

  it("複数の地方が達成していればまとめて取り除く", () => {
    expect(
      excludeCompletedRegionPrefectures(
        [...PREFECTURES],
        [CHUGOKU, TOHOKU]
      ).map((item) => item.name)
    ).toEqual(["長野県"]);
  });
});
