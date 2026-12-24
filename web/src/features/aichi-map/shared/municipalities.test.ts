import { describe, expect, it } from "vitest";
import { AICHI_MUNICIPALITIES } from "./municipalities";

describe("愛知県の市町村への公開リンク", () => {
  it.each([
    ["豊橋市", "https://mirai-gikai-toyohashi.vercel.app/"],
    ["岡崎市", "https://mirai-gikai-okazaki.vercel.app/"],
    ["一宮市", "https://mirai-gikai-ichinomiya.vercel.app/"],
    ["瀬戸市", "https://mirai-gikai-seto.vercel.app/"],
    ["半田市", "https://mirai-gikai-handa.vercel.app/"],
    ["春日井市", "https://mirai-gikai-kasugai.vercel.app/"],
    ["豊川市", "https://mirai-gikai-toyokawa.vercel.app/"],
    ["津島市", "https://mirai-gikai-tsushima.vercel.app/"],
    ["碧南市", "https://mirai-gikai-hekinan.vercel.app/"],
    ["刈谷市", "https://mirai-gikai-kariya.vercel.app/"],
    ["安城市", "https://mirai-gikai-anjo-aichi.vercel.app/"],
    ["西尾市", "https://mirai-gikai-nishio.vercel.app/"],
    ["蒲郡市", "https://mirai-gikai-gamagori.vercel.app/"],
    ["犬山市", "https://mirai-gikai-inuyama.vercel.app/"],
    ["常滑市", "https://mirai-gikai-tokoname.vercel.app/"],
    ["江南市", "https://mirai-gikai-konan.vercel.app/"],
    ["小牧市", "https://mirai-gikai-komaki.vercel.app/"],
    ["稲沢市", "https://mirai-gikai-inazawa.vercel.app/"],
    ["新城市", "https://mirai-gikai-shinshiro.vercel.app/"],
    ["東海市", "https://mirai-gikai-tokai.vercel.app/"],
    ["大府市", "https://mirai-gikai-obu.vercel.app/"],
    ["知多市", "https://mirai-gikai-chita.vercel.app/"],
    ["知立市", "https://mirai-gikai-chiryu.vercel.app/"],
    ["尾張旭市", "https://mirai-gikai-owariasahi.vercel.app/"],
    ["高浜市", "https://mirai-gikai-takahama.vercel.app/"],
    ["岩倉市", "https://mirai-gikai-iwakura.vercel.app/"],
    ["豊明市", "https://mirai-gikai-toyoake.vercel.app/"],
    ["日進市", "https://mirai-gikai-nisshin.vercel.app/"],
    ["田原市", "https://mirai-gikai-tahara.vercel.app/"],
    ["愛西市", "https://mirai-gikai-aisai.vercel.app/"],
    ["清須市", "https://mirai-gikai-kiyosu.vercel.app/"],
    ["北名古屋市", "https://mirai-gikai-kitanagoya.vercel.app/"],
    ["弥富市", "https://mirai-gikai-yatomi.vercel.app/"],
    ["みよし市", "https://mirai-gikai-miyoshi.vercel.app/"],
    ["豊田市", "https://mirai-gikai-toyota.vercel.app/"],
    ["あま市", "https://mirai-gikai-ama.vercel.app/"],
    ["長久手市", "https://mirai-gikai-nagakute.vercel.app/"],
    ["東郷町", "https://mirai-gikai-togo.vercel.app/"],
    ["豊山町", "https://mirai-gikai-toyoyama.vercel.app/"],
    ["大口町", "https://mirai-gikai-oguchi.vercel.app/"],
    ["扶桑町", "https://mirai-gikai-fuso.vercel.app/"],
    ["大治町", "https://mirai-gikai-oharu.vercel.app/"],
    ["蟹江町", "https://mirai-gikai-kanie.vercel.app/"],
    ["阿久比町", "https://mirai-gikai-agui.vercel.app/"],
    ["東浦町", "https://mirai-gikai-higashiura.vercel.app/"],
    ["南知多町", "https://mirai-gikai-minamichita.vercel.app/"],
    ["美浜町", "https://mirai-gikai-mihama.vercel.app/"],
    ["武豊町", "https://mirai-gikai-taketoyo.vercel.app/"],
    ["幸田町", "https://mirai-gikai-kota.vercel.app/"],
    ["設楽町", "https://mirai-gikai-shitara.vercel.app/"],
    ["東栄町", "https://mirai-gikai-toei.vercel.app/"],
    ["飛島村", "https://mirai-gikai-tobishima.vercel.app/"],
    ["豊根村", "https://mirai-gikai-toyone.vercel.app/"],
  ])("%sを指定されたサイトへ案内する", (name, href) => {
    expect(
      AICHI_MUNICIPALITIES.find((item) => item.name === name)
    ).toMatchObject({ status: "live", href, external: true });
  });

  it("一宮市は MUSE 版を別サイトとして併記する", () => {
    expect(
      AICHI_MUNICIPALITIES.find((item) => item.name === "一宮市")
        ?.additionalSites
    ).toEqual([
      {
        label: "別サイト",
        href: "https://muse.ai/s/mirai-gikai-ichinomiya-shi-xnb6xgmoxuxvxtxuxx/y3cxODPsQx6alhFfQppcGXqFVlrnCPkBp7Yxb65vyJo",
      },
    ]);
  });
});
