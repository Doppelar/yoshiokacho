import { describe, expect, it } from "vitest";
import { buildRobots } from "./robots";

const SITE = "https://example.vercel.app";

describe("buildRobots", () => {
  it("本番は公開ページのクロールを許可し、sitemap を示す", () => {
    expect(buildRobots("production", SITE)).toEqual({
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/dev/", "/preview/"],
      },
      sitemap: `${SITE}/sitemap.xml`,
    });
  });

  it("環境が分からないときも本番と同じにして、誤ってクロールを止めない", () => {
    expect(buildRobots(undefined, SITE).rules).toMatchObject({ allow: "/" });
  });

  it("プレビュー環境はすべてのクロールを止める", () => {
    expect(buildRobots("preview", SITE)).toEqual({
      rules: { userAgent: "*", disallow: "/" },
    });
  });
});
