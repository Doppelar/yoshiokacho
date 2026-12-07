import { describe, expect, it } from "vitest";
import { SHIGA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  ["草津市", "kusatsu", "https://mirai-gikai-kusatsu.vercel.app"],
] as const;

describe("滋賀県の市町村への公開リンク", () => {
  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(SHIGA_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      SHIGA_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it("草津市は別の方が作成した版も併記する", () => {
    expect(
      SHIGA_MUNICIPALITIES.find((item) => item.id === "kusatsu")
        ?.additionalSites
    ).toEqual([
      {
        label: "別サイト",
        href: "https://muse.ai/s/mirai-gikai-kusatsu-shi-hy6xpxqdyxyxi3d/26B6MDeKetgYrgKmyVcTtfx2xDd5H-e2g5fe4pjjwEU",
      },
    ]);
  });
});
