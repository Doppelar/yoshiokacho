import { describe, expect, it } from "vitest";
import {
  PREFECTURE_MAP_PATH_SET,
  PREFECTURE_MAP_PATHS,
} from "./prefecture-map-paths";
import { routes } from "./routes";

describe("都道府県の市町村地図のパス", () => {
  it("routes の *Map をすべて拾う", () => {
    expect(PREFECTURE_MAP_PATHS).toContain(routes.gunmaMap());
    expect(PREFECTURE_MAP_PATHS).toContain(routes.ehimeMap());
    expect(PREFECTURE_MAP_PATHS.length).toBeGreaterThan(20);
  });

  it("全国地図は都道府県ではないので含めない", () => {
    expect(PREFECTURE_MAP_PATHS).not.toContain(routes.japanMap());
  });

  it("重複がない", () => {
    expect(PREFECTURE_MAP_PATH_SET.size).toBe(PREFECTURE_MAP_PATHS.length);
  });
});
