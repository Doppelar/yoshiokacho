import { describe, expect, it } from "vitest";
import { KANAGAWA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  ["横浜市", "yokohama", "https://mirai-gikai-yokohama.vercel.app/"],
  [
    "川崎市",
    "kawasaki",
    "https://kawasakimimamorukai.vercel.app/mirai/index.html",
  ],
  ["相模原市", "sagamihara", "https://miraigikai-sagamihara.vercel.app/"],
  ["横須賀市", "yokosuka", "https://mirai-gikai-yokosuka.vercel.app/"],
  ["平塚市", "hiratsuka", "https://mirai-gikai-hiratsuka.vercel.app/"],
  ["鎌倉市", "kamakura", "https://mirai-gikai-kamakura.vercel.app/"],
  [
    "藤沢市",
    "fujisawa",
    "https://muse.ai/s/mirai-gikai-fujisawa-shi-gi79a7xcxt5zxq/vygiBF2KykjxdzqFR5dO57LheD0TS_VJToC_16RgbLM",
  ],
  ["小田原市", "odawara", "https://mirai-gikai-odawara.vercel.app/"],
  ["茅ヶ崎市", "chigasaki", "https://mirai-gikai-chigasaki.vercel.app/"],
  ["逗子市", "zushi", "https://zushi-mirai-gikai.vercel.app/"],
  ["三浦市", "miura", "https://mirai-gikai-miura.vercel.app/"],
  ["秦野市", "hadano", "https://mirai-gikai-hadano.vercel.app/"],
  ["厚木市", "atsugi", "https://mirai-gikai-atsugi.vercel.app/"],
  ["大和市", "yamato", "https://mirai-gikai-yamato.vercel.app/"],
  ["伊勢原市", "isehara", "https://mirai-gikai-isehara.vercel.app/"],
  ["海老名市", "ebina", "https://mirai-gikai-ebina.vercel.app/"],
  ["座間市", "zama", "https://mirai-gikai-zama.vercel.app/"],
  [
    "南足柄市",
    "minamiashigara",
    "https://mirai-gikai-minamiashigara.vercel.app/",
  ],
  ["綾瀬市", "ayase", "https://mirai-gikai-ayase.vercel.app/"],
  ["葉山町", "hayama", "https://hayama-gikai-web.vercel.app/"],
  ["中井町", "nakai", "https://mirai-gikai-nakai.vercel.app/"],
  ["大井町", "oi", "https://mirai-gikai-oi.vercel.app/"],
  ["松田町", "matsuda", "https://mirai-gikai-matsuda.vercel.app/"],
  ["山北町", "yamakita", "https://mirai-gikai-yamakita.vercel.app/"],
  ["開成町", "kaisei", "https://mirai-gikai-kaisei.vercel.app/"],
  ["箱根町", "hakone", "https://mirai-gikai-hakone.vercel.app/"],
  ["真鶴町", "manazuru", "https://mirai-gikai-manazuru.vercel.app/"],
  ["湯河原町", "yugawara", "https://mirai-gikai-yugawara.vercel.app/"],
  ["愛川町", "aikawa", "https://mirai-gikai-aikawa.vercel.app/"],
  ["清川村", "kiyokawa", "https://mirai-gikai-kiyokawa.vercel.app/"],
] as const;

describe("神奈川県の市町村への公開リンク", () => {
  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(
      KANAGAWA_MUNICIPALITIES.find((item) => item.id === id)
    ).toMatchObject({ name, status: "live", href, external: true });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      KANAGAWA_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it.each([
    ["sagamihara", "https://mirai-gikai-sagamihara.vercel.app/"],
    [
      "atsugi",
      "https://muse.ai/s/mirai-gikai-atsugi-shi-txc6xwfxjxlxvnkxd/fNV0-IcPCXnGVxqI8soFoUs5tTOPRJ1OgYTUQSI9ogE",
    ],
    [
      "isehara",
      "https://muse.ai/s/mirai-gikai-isehara-shi-rxg6xwexkxfr1xz7/9JcrzM6FDJG0wv5RJxVRS5LRODMPXPK0n6chIhqkTOY",
    ],
    [
      "ebina",
      "https://muse.ai/s/mirai-gikai-ebina-shi-xdv6xwg7jsxtxyd/a9eiyZf4WUDVuFOLqsBBgE1YNvFAEORwLUri4YcP4fg",
    ],
    [
      "yamato",
      "https://muse.ai/s/mirai-gikai-yamato-shi-xly6xwioxvgxh1f/DtojTVLBzgN2qpq4XtI_004aIGJjcKDQW9uXPstMbAo",
    ],
    [
      "zama",
      "https://muse.ai/s/mirai-gikai-zama-shi-qxg6xwvxlxq1oxhxk/XYlaQU4MVaJBVmya2Mu5_nvmW4Jp9bCJrLV9k92TR-0",
    ],
    [
      "ayase",
      "https://muse.ai/s/mirai-gikai-ayase-shi-hv6xwvxxnm2hxf/Y2aSZFEaF0T04ltbnb8yaYapB7Kcby4TTVLTvYJ4TzI",
    ],
    [
      "hadano",
      "https://muse.ai/s/mirai-gikai-hadano-shi-xuxd6xwgxsxavejs/Bu37K82oRH7KD8vHJWT0mpsdgLHLAKIu07s2Yht6X_g",
    ],
  ])("%sは別の方が作成した版も併記する", (id, href) => {
    expect(
      KANAGAWA_MUNICIPALITIES.find((item) => item.id === id)?.additionalSites
    ).toEqual([{ label: "別サイト", href }]);
  });
});
