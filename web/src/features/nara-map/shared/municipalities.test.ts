import { describe, expect, it } from "vitest";
import { NARA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  ["奈良市", "nara", "https://mirai-gikai-nara.vercel.app/"],
  [
    "大和高田市",
    "yamatotakada",
    "https://mirai-gikai-yamatotakada.vercel.app/",
  ],
  [
    "大和郡山市",
    "yamatokoriyama",
    "https://mirai-gikai-yamatokoriyama.vercel.app/",
  ],
  ["天理市", "tenri", "https://mirai-gikai-tenri.vercel.app/"],
  ["橿原市", "kashihara", "https://mirai-gikai-kashihara.vercel.app/"],
  ["桜井市", "sakurai", "https://mirai-gikai-sakurai.vercel.app/"],
  ["五條市", "gojo", "https://mirai-gikai-gojo.vercel.app/"],
  ["御所市", "gose", "https://mirai-gikai-gose.vercel.app/"],
  ["生駒市", "ikoma", "https://mirai-gikai-ikoma.vercel.app/"],
  ["香芝市", "kashiba", "https://mirai-gikai-kashiba.vercel.app/"],
  ["葛城市", "katsuragi", "https://mirai-gikai-katsuragi.vercel.app/"],
  ["宇陀市", "uda", "https://mirai-gikai-uda.vercel.app/"],
  ["平群町", "heguri", "https://mirai-gikai-heguri.vercel.app/"],
  ["三郷町", "sango", "https://mirai-gikai-sango.vercel.app/"],
  ["斑鳩町", "ikaruga", "https://mirai-gikai-ikaruga.vercel.app/"],
  ["安堵町", "ando", "https://mirai-gikai-ando.vercel.app/"],
  ["川西町", "kawanishi", "https://mirai-gikai-kawanishi.vercel.app/"],
  ["三宅町", "miyake", "https://mirai-gikai-miyake.vercel.app/"],
  ["田原本町", "tawaramoto", "https://mirai-gikai-tawaramoto.vercel.app/"],
  ["高取町", "takatori", "https://mirai-gikai-takatori.vercel.app/"],
  ["上牧町", "kammaki", "https://mirai-gikai-kanmaki.vercel.app/"],
  [
    "王寺町",
    "oji",
    "https://muse.ai/s/mirai-gikai-oji-cho-xjd7bifzxtq3xr/te0FU0E_5nEBmhZwW8b1ll8qj9afXKM7EzLh-kduqHY",
  ],
  ["広陵町", "koryo", "https://mirai-gikai-koryo.vercel.app/"],
  ["河合町", "kawai", "https://mirai-gikai-kawai.vercel.app/"],
  ["吉野町", "yoshino", "https://mirai-gikai-yoshino.vercel.app/"],
  ["大淀町", "oyodo", "https://mirai-gikai-oyodo.vercel.app/"],
  ["下市町", "shimoichi", "https://mirai-gikai-shimoichi.vercel.app/"],
  ["山添村", "yamazoe", "https://mirai-gikai-yamazoe.vercel.app/"],
  ["曽爾村", "soni", "https://mirai-gikai-soni.vercel.app/"],
  ["御杖村", "mitsue", "https://mirai-gikai-mitsue.vercel.app/"],
  ["明日香村", "asuka", "https://mirai-gikai-asuka.vercel.app/"],
  ["黒滝村", "kurotaki", "https://mirai-gikai-kurotaki.vercel.app/"],
  ["天川村", "tenkawa", "https://mirai-gikai-tenkawa.vercel.app/"],
  ["野迫川村", "nosegawa", "https://mirai-gikai-nosegawa.vercel.app/"],
  ["十津川村", "totsukawa", "https://mirai-gikai-totsukawa.vercel.app/"],
  [
    "下北山村",
    "shimokitayama",
    "https://mirai-gikai-shimokitayama.vercel.app/",
  ],
  ["上北山村", "kamikitayama", "https://mirai-gikai-kamikitayama.vercel.app/"],
  ["川上村", "kawakami", "https://mirai-gikai-kawakami.vercel.app/"],
  [
    "東吉野村",
    "higashiyoshino",
    "https://mirai-gikai-higashiyoshino.vercel.app/",
  ],
] as const;

describe("奈良県の市町村への公開リンク", () => {
  it.each([
    [
      "sango",
      "https://mirai-gikai-sango.vercel.app/",
      "https://muse.ai/s/mirai-gikai-sango-cho-xmy7bj2xpckxt8/t6IKsBBKAxGmZeCncBPGf5vLbdNd72YHF_cktKBzXnk",
    ],
    [
      "ikaruga",
      "https://mirai-gikai-ikaruga.vercel.app/",
      "https://muse.ai/s/mirai-gikai-ikaruga-cho-zj7bgxymxt6x0n/ahSYi7K20tqRSqzamGVAGJ4JglVLhFGx2J9Q2mgnC1I",
    ],
    [
      "ando",
      "https://mirai-gikai-ando.vercel.app/",
      "https://muse.ai/s/mirai-gikai-ando-cho-mr7bmr36fxqw/a7fR_RvW4CS_8a0_N_Y76sXNCu5txgoYJ-6m1g-cHE8",
    ],
    [
      "kawanishi",
      "https://mirai-gikai-kawanishi.vercel.app/",
      "https://muse.ai/s/mirai-gikai-kawanishi-cho-xnxy7bmr7nx0xjxn/vTdbtSsnuWVhN_-Mxf6ZUeztS-eotdMUCVTKvzxWT4o",
    ],
    [
      "miyake",
      "https://mirai-gikai-miyake.vercel.app/",
      "https://muse.ai/s/mirai-gikai-miyake-cho-yr7bmqxuxyxkmxq/KJaReiSQ8m4ZWnsCUh_j33am7PhjJRNlz4NA_l8CpmA",
    ],
    [
      "tawaramoto",
      "https://mirai-gikai-tawaramoto.vercel.app/",
      "https://muse.ai/s/mirai-gikai-tawaramoto-cho-gn7bgxdxdh2xgy/M5zmY0-3JACRBuzJB-xVGQFMTlTJ_4_L6Qf4IniKduY",
    ],
    [
      "takatori",
      "https://mirai-gikai-takatori.vercel.app/",
      "https://muse.ai/s/mirai-gikai-takatori-cho-gj7bmzxqzbxpw/n46XT8SNgTFXXgP8-m9CGODDw78BBSAkEt9d3uyGiek",
    ],
    [
      "kammaki",
      "https://mirai-gikai-kanmaki.vercel.app/",
      "https://muse.ai/s/mirai-gikai-kanmaki-cho-xwr7bmrdxvxb9q/L4YaO4uXk1RXrqBMzTI-byp02VcLyRv0HOjIVkMK3Cg",
    ],
    [
      "koryo",
      "https://mirai-gikai-koryo.vercel.app/",
      "https://muse.ai/s/mirai-gikai-koryo-cho-ih7bgpxmxh5t6/U1nb8LeRC_5ECtfZK6TgH5lU8MGvsw6z_Z_PFv5MQUQ",
    ],
    [
      "kawai",
      "https://mirai-gikai-kawai.vercel.app/",
      "https://muse.ai/s/mirai-gikai-kawai-cho-ar7bmrbdxlkc/DJ-ALpojgcSUm3aZR3vRC7ESF6MvTfrd7R9cbtMHF0g",
    ],
    [
      "yoshino",
      "https://mirai-gikai-yoshino.vercel.app/",
      "https://muse.ai/s/mirai-gikai-yoshino-cho-zxp7bmxr6wkxe1/o3rgXKTFyKQ0VwKHgAcuJnL7aYazuvJ1AwWVYjCG928",
    ],
    [
      "oyodo",
      "https://mirai-gikai-oyodo.vercel.app/",
      "https://muse.ai/s/mirai-gikai-oyodo-cho-uxg7bmrajxoxis/wdvsS0P6bchEL3quhYx9wH3bnr8VJqkzUTCb3RTgipw",
    ],
    [
      "shimoichi",
      "https://mirai-gikai-shimoichi.vercel.app/",
      "https://muse.ai/s/mirai-gikai-shimoichi-cho-xqo7bnxexlxzxgxoxw/kh314otAkWcCfhr_qjeecg2XasxlpKRER8PocQJw0xU",
    ],
    [
      "yamazoe",
      "https://mirai-gikai-yamazoe.vercel.app/",
      "https://muse.ai/s/mirai-gikai-yamazoe-mura-xgi7bqnxzzo5i/8pouaEmKuD81N3WTskGV3PonP2LBNW3wNphkrhDLkFo",
    ],
    [
      "soni",
      "https://mirai-gikai-soni.vercel.app/",
      "https://muse.ai/s/mirai-gikai-soni-mura-xxi7bqnm45k5/jdgDu-2uof2yd7hapUGYnjNvEDRVxt61GuWk64g8YSg",
    ],
    [
      "mitsue",
      "https://mirai-gikai-mitsue.vercel.app/",
      "https://muse.ai/s/mirai-gikai-mitsue-mura-xri7bqnq7xq3xv/tDv5Yp6S0oqasWva67FxsmIpvG1JZMbSoSoi4WGSsM8",
    ],
    [
      "asuka",
      "https://mirai-gikai-asuka.vercel.app/",
      "https://muse.ai/s/mirai-gikai-asuka-mura-xle7bnfxv14y1/Mb6qUbeXpDCo52jsaaMzfaG2otqDMlUes8kKznxEM4k",
    ],
    [
      "kurotaki",
      "https://mirai-gikai-kurotaki.vercel.app/",
      "https://muse.ai/s/mirai-gikai-kurotaki-mura-bxq7brxsiqxmxk5/HP7o1ICVLe5kvSQlciLUukG_2a5bSOZfYyNZZPClnNs",
    ],
    [
      "tenkawa",
      "https://mirai-gikai-tenkawa.vercel.app/",
      "https://muse.ai/s/mirai-gikai-tenkawa-mura-xtxh7bqvxvxzxrxs5/YnSars2vpLPpmJSQwmGitho5AcyJNKALhIvb8k5nABs",
    ],
    [
      "nosegawa",
      "https://mirai-gikai-nosegawa.vercel.app/",
      "https://muse.ai/s/mirai-gikai-nosegawa-mura-zxe7bskzxgvwxf/3l8TtsuChbClV2H4c1DXqVR18ZCQVdkRgTPkxI8Znnk",
    ],
    [
      "totsukawa",
      "https://mirai-gikai-totsukawa.vercel.app/",
      "https://muse.ai/s/mirai-gikai-totsukawa-mura-xli7bqnubxaxnxl/OZiPUx9q66Q3oz_Ia4ItpmZzjZgAKwOsEzpApoYWsRI",
    ],
    [
      "shimokitayama",
      "https://mirai-gikai-shimokitayama.vercel.app/",
      "https://muse.ai/s/mirai-gikai-shimokitayama-mura-xnxd7brv7rxtk3/Rh_ynQpDJODTz7YT91gi7UbbIg0_lOixV4dzkM3wVYE",
    ],
    [
      "kamikitayama",
      "https://mirai-gikai-kamikitayama.vercel.app/",
      "https://muse.ai/s/mirai-gikai-kamikitayama-mura-gxn7bsaxxsxeixg/bxESx-D8vSBkz7krz2dGSa_xg9fMh-3yW9sBdrwNnkg",
    ],
    [
      "kawakami",
      "https://mirai-gikai-kawakami.vercel.app/",
      "https://muse.ai/s/mirai-gikai-kawakami-mura-kxn7brkwjxj0u/RvEhLst819oBnHhPY4SLvJgAL5UC1lAkRWnrRa_xylc",
    ],
    [
      "higashiyoshino",
      "https://mirai-gikai-higashiyoshino.vercel.app/",
      "https://muse.ai/s/mirai-gikai-higashiyoshino-mura-xqi7bqnqxnxnwe/MKPln-wPUcNKDO2OWp_IDWY9qhnZPKZYef0J0H7ChOw",
    ],
  ])("%sは新しいサイトを開き、MUSE版を別サイトとして併記する（町村）", (id, href, museHref) => {
    expect(NARA_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      href,
      additionalSites: [{ label: "別サイト", href: museHref }],
    });
  });

  it.each([
    [
      "yamatotakada",
      "https://muse.ai/s/mirai-gikai-yamatotakada-shi-bxj7bexkwxn9xbv/-gpCMDrSBEiOuabIJH-eN3ff15AHCYFWr9OmFmB_yFw",
    ],
    [
      "yamatokoriyama",
      "https://muse.ai/s/mirai-gikai-yamatokoriyama-shi-xam7axtbxgfoxrs/G5P28JJWqNOGeh6Me9wMK43u3AU2VlI0ofSpfjyiHIQ",
    ],
    [
      "tenri",
      "https://muse.ai/s/mirai-gikai-tenri-shi-xhg7axusm5xiyxv/9TPbqlqxqptmB3eSwBcYG8nwyf8iwXZqgMwfG27vNeM",
    ],
    [
      "kashihara",
      "https://muse.ai/s/mirai-gikai-kashihara-shi-uw7axtxaxedz9xk/3VuKmXpD4iL1zdiPpDB9WebQMlYCFCGzw40gvA0OtII",
    ],
    [
      "sakurai",
      "https://muse.ai/s/mirai-gikai-sakurai-shi-pg7bfgxb6xcxxxr/CiO_QCnSXWWJVpxM8ZNIadF5Cn7GZl4UvHn89su6rS4",
    ],
    [
      "gojo",
      "https://muse.ai/s/mirai-gikai-gojo-shi-exc7bhyxcoxsd6/SUhpPVHUK-D_zpTevlHL45L_YfuAX8TM8T3eY_ZVfD0",
    ],
    [
      "gose",
      "https://muse.ai/s/mirai-gikai-gose-shi-xnxo7bjxw7qwxeb/kH-40kt1TjzqJo1yAKh14W8TDjH1trvMBhTl2LrA5TU",
    ],
    [
      "kashiba",
      "https://muse.ai/s/mirai-gikai-kashiba-shi-xin7axu0kp3ho/IQRvUktUqIwdV9MbCfoepS5KdNxSXw1xppsgdsvrttM",
    ],
    [
      "katsuragi",
      "https://muse.ai/s/mirai-gikai-katsuragi-shi-ff7bfxbxbxdxfxgl/jThibt3uoR00gtydOEmNk_FbbeJODBUj1nQibxiUOyc",
    ],
    [
      "uda",
      "https://muse.ai/s/mirai-gikai-uda-shi-xaa7bi2xwqxuwq/_J_tAlXo5Qjdq3VQP3aLA_pAEeyyQOVhMCBYKTAHJuE",
    ],
    [
      "heguri",
      "https://muse.ai/s/mirai-gikai-heguri-cho-xmk7bixihx0vxxg/f2X3VpdJpcaRXLfonnHpqiXfkW_9_tLn1SVAaJQOMyQ",
    ],
  ])("%sは新しいサイトを開き、MUSE版を別サイトとして併記する", (id, museHref) => {
    expect(NARA_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      href: `https://mirai-gikai-${id}.vercel.app/`,
      additionalSites: [{ label: "別サイト", href: museHref }],
    });
  });

  it("生駒市は新しいサイトを開き、MUSE版を別サイトとして併記する", () => {
    expect(
      NARA_MUNICIPALITIES.find((item) => item.id === "ikoma")
    ).toMatchObject({
      href: "https://mirai-gikai-ikoma.vercel.app/",
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-ikoma-shi-pxq7axsk6xwxjexp/xI30iSEIh0VTKMsA3iG6IMydA_vXiqgx-IL8r7k_nUY",
        },
      ],
    });
  });

  it("奈良市は新しいサイトを開き、MUSE版を別サイトとして併記する", () => {
    expect(
      NARA_MUNICIPALITIES.find((item) => item.id === "nara")
    ).toMatchObject({
      href: "https://mirai-gikai-nara.vercel.app/",
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-nara-shi-xpxk7axsxkxkxgxbxzr/r96HIZXIrW475u6rFMPga2wYJlGUlxNSVY0Z7jbSU4g",
        },
      ],
    });
  });

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(NARA_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      NARA_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });
});
