import { describe, expect, it } from "vitest";
import { CHIBA_MUNICIPALITIES } from "./municipalities";

describe("千葉県の市町村への公開リンク", () => {
  it("富津市を指定されたサイトへ案内する", () => {
    expect(
      CHIBA_MUNICIPALITIES.find((item) => item.id === "futtsu")
    ).toMatchObject({
      status: "live",
      href: "https://muse.ai/s/mirai-gikai-futtsu-shi-lxn6xmcixoxnxyxo7/i_iVHWTyf0ODv_HJuFGJLj0Dlzf_zHaGs66JM5H9a7w",
      external: true,
    });
  });
});
