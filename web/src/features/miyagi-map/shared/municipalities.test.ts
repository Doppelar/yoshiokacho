import { describe, expect, it } from "vitest";
import { MIYAGI_MUNICIPALITIES } from "./municipalities";

describe("宮城県の市町村への公開リンク", () => {
  it.each([
    [
      "04205",
      "https://muse.ai/s/mirai-gikai-kesennuma-shi-xjc6x0cxfhxixoxhxf/zKv3m17B3jEFAZOM9EaLdiLw_O7ZTG-st9aK9BxYCnc",
    ],
    [
      "04212",
      "https://muse.ai/s/mirai-gikai-tome-shi-xvs6xwxi19xzxgaf/lkmJlUjco8NBQ2Cu_ZSmY5W1_mFptHEg8oNVdqircR8",
    ],
  ])("%sを指定されたサイトへ案内する", (id, href) => {
    expect(MIYAGI_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      status: "live",
      href,
      external: true,
    });
  });
});
