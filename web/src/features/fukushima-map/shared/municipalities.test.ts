import { describe, expect, it } from "vitest";
import { FUKUSHIMA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "会津若松市",
    "07202",
    "https://muse.ai/s/mirai-gikai-aizuwakamatsu-shi-yxb6lxq8xelxygxm/WYg5gDVoP7Xxy08NL-Iz8qUIImSzP_uq3ppDnLmsW3o",
  ],
  [
    "大玉村",
    "07322",
    "https://muse.ai/s/mirai-gikai-otama-mura-xoxx6xxxmqxxxfxo2w/z_40AyxrR8L1Z3kB8TNfFs3CF9weVPkdV40Xvfl_mg0",
  ],
  [
    "天栄村",
    "07344",
    "https://muse.ai/s/mirai-gikai-tenei-mura-gp6xxxmruxbxog6/jWUtdj6OaPv_jw8KWQBvaaoYjkXPNgHYdy4aXLUMpAM",
  ],
  [
    "西会津町",
    "07405",
    "https://muse.ai/s/mierumirai-nishiaizu-machi-kj6lxmlxkxyxluxo/JICgA8cO7rjskczgypCkEbEC1vyevhI7omFA6a_Bfvw",
  ],
  [
    "会津坂下町",
    "07421",
    "https://muse.ai/s/mirai-gikai-aizubange-machi-zxb71xpxkcj8z3/-WhkmZQho4b7S3ci7KEOBVLiwg5FWujPZA16T7V8x60",
  ],
] as const;

describe("福島県の市町村への公開リンク", () => {
  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(
      FUKUSHIMA_MUNICIPALITIES.find((item) => item.id === id)
    ).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      FUKUSHIMA_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });
});
