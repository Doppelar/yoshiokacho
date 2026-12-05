import { describe, expect, it } from "vitest";
import { NARA_MUNICIPALITIES } from "./municipalities";

describe("奈良県の市町村への公開リンク", () => {
  it.each([
    [
      "nara",
      "https://muse.ai/s/mirai-gikai-nara-shi-xpxk7axsxkxkxgxbxzr/r96HIZXIrW475u6rFMPga2wYJlGUlxNSVY0Z7jbSU4g",
    ],
    [
      "ikoma",
      "https://muse.ai/s/mirai-gikai-ikoma-shi-pxq7axsk6xwxjexp/xI30iSEIh0VTKMsA3iG6IMydA_vXiqgx-IL8r7k_nUY",
    ],
  ])("%sを指定されたサイトへ案内する", (id, href) => {
    expect(NARA_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      status: "live",
      href,
      external: true,
    });
  });
});
