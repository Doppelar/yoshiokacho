import { describe, expect, it } from "vitest";
import { KANAGAWA_MUNICIPALITIES } from "./municipalities";

describe("神奈川県の市町村への公開リンク", () => {
  it("伊勢原市を指定されたサイトへ案内する", () => {
    expect(
      KANAGAWA_MUNICIPALITIES.find((item) => item.id === "isehara")
    ).toMatchObject({
      status: "live",
      href: "https://muse.ai/s/mirai-gikai-isehara-shi-rxg6xwexkxfr1xz7/9JcrzM6FDJG0wv5RJxVRS5LRODMPXPK0n6chIhqkTOY",
      external: true,
    });
  });
});
