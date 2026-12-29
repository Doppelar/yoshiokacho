import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "../municipality-coverage-regions";
import { PREFECTURES, type Prefecture } from "../prefectures";
import { getCompletedPrefectures } from "./get-completed-prefectures";
import { getCompletedRegions } from "./get-completed-regions";

function createPrefecture(
  id: string,
  region: Prefecture["region"],
  name = id
): Prefecture {
  return {
    id,
    name,
    region,
    lon: 0,
    lat: 0,
    mapX: 0,
    mapY: 0,
    status: "live",
  };
}

describe("地方単位の全市町村掲載達成", () => {
  it("所属する県がすべて達成した地方だけを返す", () => {
    const prefectures = [
      createPrefecture("tottori", "中国", "鳥取県"),
      createPrefecture("shimane", "中国", "島根県"),
      createPrefecture("kagawa", "四国", "香川県"),
      createPrefecture("ehime", "四国", "愛媛県"),
    ];
    expect(
      getCompletedRegions(prefectures, [
        { prefectureId: "tottori", total: 19 },
        { prefectureId: "shimane", total: 19 },
        { prefectureId: "kagawa", total: 17 },
      ])
    ).toEqual([
      {
        region: "中国",
        label: "中国地方",
        prefectureTotal: 2,
        municipalityTotal: 38,
        shortNames: ["鳥取", "島根"],
      },
    ]);
  });

  it("1県しかない地方は対象外", () => {
    expect(
      getCompletedRegions(
        [createPrefecture("hokkaido", "北海道", "北海道")],
        [{ prefectureId: "hokkaido", total: 179 }]
      )
    ).toEqual([]);
  });

  it("達成した地方がなければ空を返す", () => {
    expect(
      getCompletedRegions(
        [
          createPrefecture("tottori", "中国", "鳥取県"),
          createPrefecture("oita", "九州・沖縄", "大分県"),
        ],
        [{ prefectureId: "tottori", total: 19 }]
      )
    ).toEqual([]);
  });

  it("実データでは中国地方だけが達成し、全5県106市町村になる（鳥取県南部町は無断引用禁止のため除く）", () => {
    expect(
      getCompletedRegions(
        PREFECTURES,
        getCompletedPrefectures(MUNICIPALITY_COVERAGE_REGIONS)
      )
    ).toEqual([
      {
        region: "中国",
        label: "中国地方",
        prefectureTotal: 5,
        municipalityTotal: 106,
        shortNames: ["鳥取", "島根", "岡山", "広島", "山口"],
      },
    ]);
  });
});
