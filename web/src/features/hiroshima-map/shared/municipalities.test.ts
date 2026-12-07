import { describe, expect, it } from "vitest";
import { HIROSHIMA_MUNICIPALITIES } from "./municipalities";

describe("広島県の市町村データ", () => {
  it("東広島市は案内先を残したまま工事中として示す", () => {
    expect(
      HIROSHIMA_MUNICIPALITIES.find((item) => item.name === "東広島市")
    ).toMatchObject({
      status: "live",
      href: "https://mirai-gikai-higashihiroshima-shi.vercel.app/",
      external: true,
      underConstruction: true,
    });
  });

  it("工事中はいま東広島市だけにする", () => {
    expect(
      HIROSHIMA_MUNICIPALITIES.filter((item) => item.underConstruction).map(
        (item) => item.name
      )
    ).toEqual(["東広島市"]);
  });
});
