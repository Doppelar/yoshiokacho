import { describe, expect, it } from "vitest";
import { HIROSHIMA_MUNICIPALITIES } from "./municipalities";

describe("広島県の市町村データ", () => {
  it("東広島市は muse.ai の連載ページへ案内する", () => {
    expect(
      HIROSHIMA_MUNICIPALITIES.find((item) => item.name === "東広島市")
    ).toMatchObject({
      status: "live",
      href: "https://muse.ai/s/mirai-gikai-higashihiroshima-shi-dh6g0xzxdxixsxgr/k-CSaxKpDlU4j7GPmOOCBsD9MNdA0iD4ERKpD4uz3dQ",
      external: true,
    });
  });

  it("工事中の市町村はない", () => {
    expect(
      HIROSHIMA_MUNICIPALITIES.filter((item) => item.underConstruction)
    ).toEqual([]);
  });
});
