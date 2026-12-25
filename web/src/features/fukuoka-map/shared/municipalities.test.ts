import { describe, expect, it } from "vitest";
import { FUKUOKA_MUNICIPALITIES } from "./municipalities";

describe("福岡県の市町村への公開リンク", () => {
  it("北九州市を指定されたサイトへ案内する", () => {
    expect(
      FUKUOKA_MUNICIPALITIES.find((item) => item.id === "kitakyushu")
    ).toMatchObject({
      status: "live",
      href: "https://miraigikai-kitakyushu-three.vercel.app/",
      external: true,
    });
  });
});
