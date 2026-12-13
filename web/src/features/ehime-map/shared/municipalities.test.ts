import { describe, expect, it } from "vitest";
import { EHIME_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "松山市",
    "38201",
    "https://muse.ai/s/mierumirai-matsuyama-shi-ban-x0xb6g2pxoxgfxn5/HGLuUHXbtMLNIuRKlHNHD1Nv7Btjqw7bFfeRLwYng2U",
  ],
  [
    "今治市",
    "38202",
    "https://muse.ai/s/mirai-gikai-imabari-shi-exg7fwoxevxpog/52lDI6bfxp4IH1AGv6U3xrNfp99gptdxXDuXXPslkG8",
  ],
  [
    "東温市",
    "38215",
    "https://muse.ai/s/mierumirai-touonshi-ban-ii6n57k6xwko/hp8cQB_9VMo_tIRJ5AEllu5ktMg-ulxwuJ2mkOhzK10",
  ],
  [
    "新居浜市",
    "38205",
    "https://muse.ai/s/mirai-gikai-niihama-shi-fxy7fwxfnwxxx0b/wi3DMQ5WwN7ebvVADxLtDcRNAgxk_TLhHSWh0oUga94",
  ],
  [
    "西条市",
    "38206",
    "https://muse.ai/s/mirai-gikai-saijo-shi-it7fwxsxoauxhy/BYPMbAO4HCB6FWMyFWdlUBtoWOD1AFnbFJDZbyCOEmU",
  ],
  [
    "伊予市",
    "38210",
    "https://muse.ai/s/mierumirai-iyo-shi-ban-ia6oixx88exlxo/4EzRNfij8vnSgNWoUWqpqp-i3eHgJOq0Q3kynxakbG4",
  ],
  [
    "四国中央市",
    "38213",
    "https://muse.ai/s/mirai-gikai-shikokuchuo-shi-xrxx7fxzgrlxg91/pdhd6soCno5xEqhZgu5iVdL7jFY8cbq6qowfQ0Sy4Sk",
  ],
  [
    "久万高原町",
    "38386",
    "https://muse.ai/s/mierumirai-kumakogen-cho-ban-fxi6oixx0exirz/f4D9Daw8mUk2l6JeJ8y4J53Jd-MGwX31thEvGX7NFoU",
  ],
  [
    "松前町",
    "38401",
    "https://muse.ai/s/mierumirai-masaki-cho-ban-xtxb6o3xocyx0xc1/4RjYMU8WgIw3FdhmFiGLtGZH6ZJHT389DrfnQ4_ss0c",
  ],
  [
    "砥部町",
    "38402",
    "https://muse.ai/s/mierumirai-tobe-cho-ban-xgxv6nxwpxtxzrd2/3eLTW13LpRXEtaSR_kFebLFddqXM_cuQFQ5hqE8Vgc0",
  ],
] as const;

describe("愛媛県の市町村への公開リンク", () => {
  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(EHIME_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      EHIME_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });
});
