import { describe, expect, it } from "vitest";
import { FUKUSHIMA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  ["福島市", "07201", "https://mirai-gikai-fukushima.vercel.app/"],
  [
    "会津若松市",
    "07202",
    "https://muse.ai/s/mirai-gikai-aizuwakamatsu-shi-yxb6lxq8xelxygxm/WYg5gDVoP7Xxy08NL-Iz8qUIImSzP_uq3ppDnLmsW3o",
  ],
  ["郡山市", "07203", "https://mirai-gikai-koriyama.vercel.app/"],
  ["いわき市", "07204", "https://mirai-gikai-iwaki.vercel.app/"],
  [
    "喜多方市",
    "07208",
    "https://muse.ai/s/mierumirai-kitakata-oo6y4xq9gp3xy/1I2A2S5j9gqoVJxy-q8znCpGAc3YG0FT8tRHHHPIX58",
  ],
  [
    "桑折町",
    "07301",
    "https://muse.ai/s/mirai-gikai-koori-machi-if6xyxuxibxo7xvxs/WlBIVRH1KUfZ1YpC-6L63xQGia5DhLjybAStvEhc328",
  ],
  [
    "国見町",
    "07303",
    "https://muse.ai/s/mirai-gikai-kunimi-machi-xnxv6xyxyxf5jxk3x0/VSrlZsS9uacbgYflnCUMu893vNFJlw9sZJkkW2BXXPM",
  ],
  [
    "川俣町",
    "07308",
    "https://muse.ai/s/mirai-gikai-kawamata-machi-qxi6xyxv7cxw6mg/wcetxnS6m1Ygp5o7j4lJKzjAz96xb0Hz3d-cJB3OF3Y",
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
    "檜枝岐村",
    "07364",
    "https://muse.ai/s/mirai-gikai-hinoemata-mura-xei6xyga7xcxh7k/wW_WjLre20OhLpsoHuoZN0PR39M1BfhU4SLdpY56slE",
  ],
  [
    "北塩原村",
    "07402",
    "https://muse.ai/s/mirai-gikai-kitashiobara-mura-xuxp6xygajlx01xy/eKrPFi_R9FExBB1mKocVFs_xImjiRtfaTd0lKgdArYk",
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
  [
    "湯川村",
    "07422",
    "https://muse.ai/s/mirai-gikai-yugawa-mura-sxd6xyhxtqxbpmxc/OGH-RNPhM0a949n5mfKDWwzUA4BfT7XrA4tYDOsb8CA",
  ],
  [
    "昭和村",
    "07446",
    "https://muse.ai/s/mirai-gikai-showa-mura-xpxc6xyhxtxhwnxmh/JSuAFmKrNrmGnPx3uZH1g7KAb1BdxAdhhx-v9-6X168",
  ],
  [
    "西郷村",
    "07461",
    "https://muse.ai/s/mirai-gikai-nishigo-mura-oo6xyi9hfxqhxa/B1PxuzDTpGKtMKTG6V6AT7PmUtQeiJO54m1MP2zuTI8",
  ],
  [
    "泉崎村",
    "07464",
    "https://muse.ai/s/mirai-gikai-izumizaki-mura-yxv6xyia6exkxg0/l2O7KEoVpYIiuxeXtf_UAeneE9AGPgsGrwJCFeDzyDw",
  ],
  [
    "中島村",
    "07465",
    "https://muse.ai/s/mirai-gikai-nakajima-mura-xaxj6xynkgru3xy/HC0Y5KriHfUsT54OATRvehgCLnVV_vUWGNkh08LYGy4",
  ],
  [
    "鮫川村",
    "07484",
    "https://muse.ai/s/mirai-gikai-samegawa-mura-xqxj6xynk5xc8xl4/0Z2K0TlT0CYQ7SW75vG6vjs9GV-cQ-bN93ySKQnYKBI",
  ],
  [
    "玉川村",
    "07502",
    "https://muse.ai/s/mirai-gikai-tamakawa-mura-xdxl6xyxtzdixsfxt/p6qecv0hEOrRSkRW_l0VG_l1lx4Vqq1VlpDQlQdrUWI",
  ],
  [
    "平田村",
    "07503",
    "https://muse.ai/s/mirai-gikai-hirata-mura-xme6xyxtyxkxexbxvxa/jijh_2PwojDO6PWKtSLn6Tsp3CZoR5FDTI6auCG-QAM",
  ],
  [
    "川内村",
    "07544",
    "https://muse.ai/s/mirai-gikai-kawauchi-mura-xyxs6xyxu1xjdxhxvxm/7f6XtQ-6P4xmOeDohOqaRxUoMHPeH5rdBnzgRiLKUww",
  ],
  [
    "葛尾村",
    "07548",
    "https://muse.ai/s/mirai-gikai-katsurao-mura-txl6xyxtxtxhlxt3xf/0Aq0VpHZIlsj8B3P_qiA8PjseY-u6Zovr8tYxx0NlDk",
  ],
  [
    "飯舘村",
    "07564",
    "https://muse.ai/s/mirai-gikai-iitate-mura-rxa6xyxulxjxivxnv/xZ1r6L6Exlw90oJb2gg5p3-nlzT-SxpLYOpcxz0gzeg",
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
