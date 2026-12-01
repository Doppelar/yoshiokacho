import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "../municipality-coverage-regions";
import { PREFECTURES, type Prefecture } from "../prefectures";
import { getCompletedPrefectures } from "./get-completed-prefectures";
import { getCompletedRegions } from "./get-completed-regions";

function createPrefecture(
  id: string,
  region: Prefecture["region"]
): Prefecture {
  return {
    id,
    name: id,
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
      createPrefecture("tottori", "中国"),
      createPrefecture("shimane", "中国"),
      createPrefecture("kagawa", "四国"),
      createPrefecture("ehime", "四国"),
    ];
    expect(
      getCompletedRegions(prefectures, ["tottori", "shimane", "kagawa"])
    ).toEqual([{ region: "中国", label: "中国地方", total: 2 }]);
  });

  it("1県しかない地方は対象外", () => {
    expect(
      getCompletedRegions(
        [createPrefecture("hokkaido", "北海道")],
        ["hokkaido"]
      )
    ).toEqual([]);
  });

  it("達成した地方がなければ空を返す", () => {
    expect(
      getCompletedRegions(
        [
          createPrefecture("tottori", "中国"),
          createPrefecture("oita", "九州・沖縄"),
        ],
        ["tottori"]
      )
    ).toEqual([]);
  });

  it("実データでは中国地方だけが達成している", () => {
    const completed = getCompletedPrefectures(MUNICIPALITY_COVERAGE_REGIONS);
    expect(
      getCompletedRegions(
        PREFECTURES,
        completed.map((item) => item.prefectureId)
      )
    ).toEqual([{ region: "中国", label: "中国地方", total: 5 }]);
  });
});
