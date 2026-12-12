import { describe, expect, it } from "vitest";
import { shortPrefectureName } from "./short-prefecture-name";

describe("shortPrefectureName", () => {
  it("都・府・県を外し、北海道はそのまま返す", () => {
    expect(shortPrefectureName("群馬県")).toBe("群馬");
    expect(shortPrefectureName("東京都")).toBe("東京");
    expect(shortPrefectureName("京都府")).toBe("京都");
    expect(shortPrefectureName("大阪府")).toBe("大阪");
    expect(shortPrefectureName("神奈川県")).toBe("神奈川");
    expect(shortPrefectureName("北海道")).toBe("北海道");
  });
});
