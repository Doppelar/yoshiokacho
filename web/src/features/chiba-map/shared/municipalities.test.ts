import { describe, expect, it } from "vitest";
import { CHIBA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "千葉市",
    "chiba",
    "https://muse.ai/s/mirai-gikai-chiba-shi-xjy70xan6xrxtjxv/n0vArW0-nN2qv1vaTy-RKhLT8gYej8aCxJeNYxWNSUQ",
  ],
  [
    "館山市",
    "tateyama",
    "https://muse.ai/s/mirai-gikai-tateyama-shi-ba72xlsnzi5xx/ockRdhOxq8lGR47fcPbxLxeh9QFXZxvKC-pZ8UBAfNk",
  ],
  [
    "木更津市",
    "kisarazu",
    "https://muse.ai/s/mirai-gikai-kisarazu-shi-ov6xmy0xrxdah4/h387qvmIXFdX0UaZNLDONsvFcqqd0jK1tVnvwqLo4r8",
  ],
  [
    "松戸市",
    "matsudo",
    "https://mirai-gikai-matsudo.iine-matsudo.workers.dev/",
  ],
  [
    "成田市",
    "narita",
    "https://muse.ai/s/mierumirai-cheng-tian-shi-xmi6mxu8r5xup0/R58HoRcDYt5h0eoi1ZCPsuxHCNKIoAH83c4V99q9VQU",
  ],
  ["佐倉市", "sakura", "https://sakura-gikai-watch.vercel.app/index.html"],
  ["我孫子市", "abiko", "https://claude.ai/artifact/2gutbwTB4FcvSPJYHwgzvs"],
  [
    "鴨川市",
    "kamogawa",
    "https://muse.ai/s/mirai-gikai-kamogawa-shi-ixj6xmy5sjxukxe/A76H2jf2QBAKgodfxR-zJ8qZDmaTkP4cctpdDaHry18",
  ],
  ["君津市", "kimitsu", "https://mirai-gikai-kimitsu-web.vercel.app/"],
  [
    "富津市",
    "futtsu",
    "https://muse.ai/s/mirai-gikai-futtsu-shi-lxn6xmcixoxnxyxo7/i_iVHWTyf0ODv_HJuFGJLj0Dlzf_zHaGs66JM5H9a7w",
  ],
  [
    "浦安市",
    "urayasu",
    "https://muse.ai/s/mirai-gikai-urayasu-shi-ixa6xpxv72xeb72/-IfQUdxS5tNOOfGW-_YqmPm2XtVjsI-GEUKljiE0Xfs",
  ],
  ["いすみ市", "isumi", "https://shigikai-watch-z5ws.vercel.app/"],
] as const;

describe("千葉県の市町村への公開リンク", () => {
  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(CHIBA_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      CHIBA_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });
});
