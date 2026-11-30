import { describe, expect, it } from "vitest";
import { RUBYFUL_CUSTOM_READINGS } from "./custom-readings";

describe("ふりがなの上書き辞書", () => {
  it("福岡県遠賀町は「おんがちょう」と読む", () => {
    expect(RUBYFUL_CUSTOM_READINGS.遠賀町).toBe("おんがちょう");
  });

  it("読みはすべてひらがなで、空の項目はない", () => {
    for (const [word, reading] of Object.entries(RUBYFUL_CUSTOM_READINGS)) {
      expect(word).not.toBe("");
      expect(reading).toMatch(/^[ぁ-ゟー]+$/);
    }
  });
});
