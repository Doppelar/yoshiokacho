import { describe, expect, it } from "vitest";
import { NARA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "奈良市",
    "nara",
    "https://muse.ai/s/mirai-gikai-nara-shi-xpxk7axsxkxkxgxbxzr/r96HIZXIrW475u6rFMPga2wYJlGUlxNSVY0Z7jbSU4g",
  ],
  [
    "大和高田市",
    "yamatotakada",
    "https://muse.ai/s/mirai-gikai-yamatotakada-shi-bxj7bexkwxn9xbv/-gpCMDrSBEiOuabIJH-eN3ff15AHCYFWr9OmFmB_yFw",
  ],
  [
    "大和郡山市",
    "yamatokoriyama",
    "https://muse.ai/s/mirai-gikai-yamatokoriyama-shi-xam7axtbxgfoxrs/G5P28JJWqNOGeh6Me9wMK43u3AU2VlI0ofSpfjyiHIQ",
  ],
  [
    "天理市",
    "tenri",
    "https://muse.ai/s/mirai-gikai-tenri-shi-xhg7axusm5xiyxv/9TPbqlqxqptmB3eSwBcYG8nwyf8iwXZqgMwfG27vNeM",
  ],
  [
    "橿原市",
    "kashihara",
    "https://muse.ai/s/mirai-gikai-kashihara-shi-uw7axtxaxedz9xk/3VuKmXpD4iL1zdiPpDB9WebQMlYCFCGzw40gvA0OtII",
  ],
  [
    "桜井市",
    "sakurai",
    "https://muse.ai/s/mirai-gikai-sakurai-shi-pg7bfgxb6xcxxxr/CiO_QCnSXWWJVpxM8ZNIadF5Cn7GZl4UvHn89su6rS4",
  ],
  [
    "五條市",
    "gojo",
    "https://muse.ai/s/mirai-gikai-gojo-shi-exc7bhyxcoxsd6/SUhpPVHUK-D_zpTevlHL45L_YfuAX8TM8T3eY_ZVfD0",
  ],
  [
    "御所市",
    "gose",
    "https://muse.ai/s/mirai-gikai-gose-shi-xnxo7bjxw7qwxeb/kH-40kt1TjzqJo1yAKh14W8TDjH1trvMBhTl2LrA5TU",
  ],
  [
    "生駒市",
    "ikoma",
    "https://muse.ai/s/mirai-gikai-ikoma-shi-pxq7axsk6xwxjexp/xI30iSEIh0VTKMsA3iG6IMydA_vXiqgx-IL8r7k_nUY",
  ],
  [
    "香芝市",
    "kashiba",
    "https://muse.ai/s/mirai-gikai-kashiba-shi-xin7axu0kp3ho/IQRvUktUqIwdV9MbCfoepS5KdNxSXw1xppsgdsvrttM",
  ],
  [
    "葛城市",
    "katsuragi",
    "https://muse.ai/s/mirai-gikai-katsuragi-shi-ff7bfxbxbxdxfxgl/jThibt3uoR00gtydOEmNk_FbbeJODBUj1nQibxiUOyc",
  ],
  [
    "宇陀市",
    "uda",
    "https://muse.ai/s/mirai-gikai-uda-shi-xaa7bi2xwqxuwq/_J_tAlXo5Qjdq3VQP3aLA_pAEeyyQOVhMCBYKTAHJuE",
  ],
  [
    "平群町",
    "heguri",
    "https://muse.ai/s/mirai-gikai-heguri-cho-xmk7bixihx0vxxg/f2X3VpdJpcaRXLfonnHpqiXfkW_9_tLn1SVAaJQOMyQ",
  ],
  [
    "三郷町",
    "sango",
    "https://muse.ai/s/mirai-gikai-sango-cho-xmy7bj2xpckxt8/t6IKsBBKAxGmZeCncBPGf5vLbdNd72YHF_cktKBzXnk",
  ],
  [
    "斑鳩町",
    "ikaruga",
    "https://muse.ai/s/mirai-gikai-ikaruga-cho-zj7bgxymxt6x0n/ahSYi7K20tqRSqzamGVAGJ4JglVLhFGx2J9Q2mgnC1I",
  ],
  [
    "安堵町",
    "ando",
    "https://muse.ai/s/mirai-gikai-ando-cho-mr7bmr36fxqw/a7fR_RvW4CS_8a0_N_Y76sXNCu5txgoYJ-6m1g-cHE8",
  ],
  [
    "川西町",
    "kawanishi",
    "https://muse.ai/s/mirai-gikai-kawanishi-cho-xnxy7bmr7nx0xjxn/vTdbtSsnuWVhN_-Mxf6ZUeztS-eotdMUCVTKvzxWT4o",
  ],
  [
    "三宅町",
    "miyake",
    "https://muse.ai/s/mirai-gikai-miyake-cho-yr7bmqxuxyxkmxq/KJaReiSQ8m4ZWnsCUh_j33am7PhjJRNlz4NA_l8CpmA",
  ],
  [
    "田原本町",
    "tawaramoto",
    "https://muse.ai/s/mirai-gikai-tawaramoto-cho-gn7bgxdxdh2xgy/M5zmY0-3JACRBuzJB-xVGQFMTlTJ_4_L6Qf4IniKduY",
  ],
  [
    "上牧町",
    "kammaki",
    "https://muse.ai/s/mirai-gikai-kanmaki-cho-xwr7bmrdxvxb9q/L4YaO4uXk1RXrqBMzTI-byp02VcLyRv0HOjIVkMK3Cg",
  ],
  [
    "王寺町",
    "oji",
    "https://muse.ai/s/mirai-gikai-oji-cho-xjd7bifzxtq3xr/te0FU0E_5nEBmhZwW8b1ll8qj9afXKM7EzLh-kduqHY",
  ],
  [
    "広陵町",
    "koryo",
    "https://muse.ai/s/mirai-gikai-koryo-cho-ih7bgpxmxh5t6/U1nb8LeRC_5ECtfZK6TgH5lU8MGvsw6z_Z_PFv5MQUQ",
  ],
  [
    "河合町",
    "kawai",
    "https://muse.ai/s/mirai-gikai-kawai-cho-ar7bmrbdxlkc/DJ-ALpojgcSUm3aZR3vRC7ESF6MvTfrd7R9cbtMHF0g",
  ],
  [
    "大淀町",
    "oyodo",
    "https://muse.ai/s/mirai-gikai-oyodo-cho-uxg7bmrajxoxis/wdvsS0P6bchEL3quhYx9wH3bnr8VJqkzUTCb3RTgipw",
  ],
] as const;

describe("奈良県の市町村への公開リンク", () => {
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
