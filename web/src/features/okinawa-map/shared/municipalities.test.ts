import { describe, expect, it } from "vitest";
import { OKINAWA_MUNICIPALITIES } from "./municipalities";

describe("沖縄県の市町村データ", () => {
  it("石垣市は案内先を残したまま工事中として示す", () => {
    expect(
      OKINAWA_MUNICIPALITIES.find((item) => item.name === "石垣市")
    ).toMatchObject({
      status: "live",
      href: "https://ishigaki-gikai-app-web-coral.vercel.app/",
      external: true,
      underConstruction: true,
    });
  });
});
