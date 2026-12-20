import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import { PREFECTURE_MUNICIPALITY_TOTALS } from "@/features/japan-map/shared/prefecture-municipality-totals";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { KOCHI_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "高知市",
    "39201",
    "https://muse.ai/s/mirai-gikai-kochi-shi-xkb7e8qxlxr0oxa/WCH10RGJyEsxlJnGVjoS6ObitfcCpAm1mdVty2HigXU",
  ],
  [
    "室戸市",
    "39202",
    "https://muse.ai/s/mirai-gikai-muroto-shi-xuxc7eiwxguxed8/oGS5G3gm8gnf6uMMBuamtULfMVOGUpqeVuZSGwy7bBA",
  ],
  [
    "安芸市",
    "39203",
    "https://muse.ai/s/mirai-gikai-aki-shi-vxc7eiwodxkxsxr/7DSqoSnLsK_vMSUQe6xh0FA1Xyj9_mwI2vJXWgjGgig",
  ],
  [
    "南国市",
    "39204",
    "https://muse.ai/s/mirai-gikai-nankoku-shi-xdxc7e9x06xgxwxnxt/2j0GLLQnK5ZKbZ26ukqaHZ1N5Ub9sZHL-8OUh06e-8o",
  ],
  [
    "土佐市",
    "39205",
    "https://muse.ai/s/mirai-gikai-tosa-shi-vxr7eiw1xf7xfj/FrpFxY7MnC6S7mQL4PmzFl0xb7baFipAN9kkeaVbhE8",
  ],
  [
    "須崎市",
    "39206",
    "https://muse.ai/s/mirai-gikai-susaki-shi-fxr7eiwcusxyd/mk0B-tBEmrL5HzgqLmHOTkYrhj7HxbhlJbOsOxTBylk",
  ],
  [
    "宿毛市",
    "39208",
    "https://muse.ai/s/mirai-gikai-sukumo-shi-xoxc7eiwbmxzd2/pUwBLg9H_BtRWDLGtRmN9lhozFfzA9FqddtM6zAYg4s",
  ],
  [
    "土佐清水市",
    "39209",
    "https://muse.ai/s/mirai-gikai-tosashimizu-shi-xfj7eiwxe0xnxzl/FQwoHqg9NJY970Twg5AbBuWCOkeGaVMWABp7fDo4ct0",
  ],
  [
    "四万十市",
    "39210",
    "https://muse.ai/s/mirai-gikai-shimanto-shi-xck7eivxamxmfxc/29P7DDSgOasiysbYkgDyEgMhP8rKRMNhB7IXU35s8z4",
  ],
  [
    "香南市",
    "39211",
    "https://muse.ai/s/mirai-gikai-konan-shi-xmk7eivtxbbxgy/9vyP6lPbJ7Gc-BkOPpHcBz6YXgO2A_lDHrr38hf0YAU",
  ],
  [
    "香美市",
    "39212",
    "https://muse.ai/s/mirai-gikai-kami-shi-bxs7eivxixigxsxj/3FDHKd-nGtchUmoZlcPBF2tpv9NdfDutXbDqpB6ln2c",
  ],
  [
    "東洋町",
    "39301",
    "https://muse.ai/s/mirai-gikai-toyo-machi-xpw7empxbxfc9xh/TIkwrOgpX9H2zRBJioE0-saJ--4wGq4q4li0VmOzVwA",
  ],
  [
    "奈半利町",
    "39302",
    "https://muse.ai/s/mirai-gikai-nahari-machi-pxp7empwxhuxo7/lIAj30RZcEyV84uYZgB2NQYWvZquCmljMpEHs-BizCE",
  ],
  [
    "田野町",
    "39303",
    "https://muse.ai/s/mirai-gikai-tano-machi-xvw7empxzxbrpxr/y2k08p0nkwpWgxX2oEgvIoU2ivjkfWkFIdVDdVWtKkU",
  ],
  [
    "安田町",
    "39304",
    "https://muse.ai/s/mirai-gikai-yasuda-machi-yh7empxaxzgow/krOF32fndReAe7ukTrySRFw21JPpwLHAzr8HPgbihzM",
  ],
  [
    "北川村",
    "39305",
    "https://muse.ai/s/mirai-gikai-kitagawa-mura-xuxo7empxicxnzk/e6r_mIlgrju14ZHZRHUvUTi3DJAdnm1eAU11dZJEel4",
  ],
  [
    "馬路村",
    "39306",
    "https://muse.ai/s/mirai-gikai-umaji-mura-x0xc7emxdk7xdxtt/MEtXIPjA966bAFjnmR6jWgw3wCq-2xCXmA_eN-TSkV8",
  ],
  [
    "芸西村",
    "39307",
    "https://muse.ai/s/mirai-gikai-geisei-mura-gxw7eixl6xirto/bWxTBkIaR6ak8HPS5ZDcoar035y6bSSWh_mAdnLzJME",
  ],
  [
    "本山町",
    "39341",
    "https://muse.ai/s/mirai-gikai-motoyama-machi-gw7empq9xtou/U_ghFMIhcGIjNEJyE-EcDIgQTxxJKgxKTuW8kxyEZMc",
  ],
  [
    "大豊町",
    "39344",
    "https://muse.ai/s/mirai-gikai-otoyo-machi-xhh7empurxdhxl/xX1wURRJBAzv8-GHjEcmcRI6QUY1bkhLQOLkSgSP7v8",
  ],
  [
    "土佐町",
    "39363",
    "https://muse.ai/s/mirai-gikai-tosa-machi-xrh7empnxg2xixh/X7egeZuoNhz3kfWkjTpFbEGMY3H9ifb56A3FBFaIh6k",
  ],
  [
    "大川村",
    "39364",
    "https://muse.ai/s/mirai-gikai-okawa-mura-xzxe7ewxpqxi0xjd/GTtaw67mJN39ao7OeRAWwQBrgddPCD34Mvs8dNmm99U",
  ],
  [
    "いの町",
    "39386",
    "https://muse.ai/s/mirai-gikai-ino-machi-xvxc7eiw6xcxp0xt/U5boPLy5oIQ9fGOIpJKENUYxg6HLYEAjeFHBVKY72o0",
  ],
  [
    "仁淀川町",
    "39387",
    "https://muse.ai/s/mirai-gikai-niyodogawa-machi-xvj7eixz2njxyn/We6oTwe0CrbGpNIO9Sizb4d9HqsFsFYFe1OZ2PEZBwE",
  ],
  [
    "中土佐町",
    "39401",
    "https://muse.ai/s/mirai-gikai-nakatosa-machi-gxr7eiwxl0nfxq/2nPhGCghA1M0qQYMj_jUb1YQkkC10z7i3JA5yPGRldk",
  ],
  [
    "佐川町",
    "39402",
    "https://muse.ai/s/mirai-gikai-sakawa-machi-axc7eiwxcqxtti/DUNperPSV_tPoRvlpr1hmxvlITzMSznoZCIQqivVlWI",
  ],
  [
    "越知町",
    "39403",
    "https://muse.ai/s/mirai-gikai-ochi-machi-xoxq7eiwxutxnxe8/o7PWVbAXJe6NDPEVpDvQJILv3Eho7NMZrtzFo_nipVk",
  ],
  [
    "檮原町",
    "39405",
    "https://muse.ai/s/mirai-gikai-yusuhara-machi-cw7empsxrxjdxi/PbWSJxrzw-gIdetqyTawF0tTDDG3YOYQcn0dtB6AkIw",
  ],
  [
    "日高村",
    "39410",
    "https://muse.ai/s/mirai-gikai-hidaka-mura-aj7eiwxyx0wxgxq/71FRrmKfvj0PwKy76f5Ipdyzqydl2C2sbCawb5yo1LI",
  ],
  [
    "津野町",
    "39411",
    "https://muse.ai/s/mirai-gikai-tsuno-machi-xixc7eiwxoxc9xgxo/myK7p2ZTJJuLRKm4eGN10_eJkwTbQPNCB_-xzn39w_s",
  ],
  [
    "四万十町",
    "39412",
    "https://muse.ai/s/mirai-gikai-shimanto-machi-mxc7eiwujnx0xc/FoQ2ix3vubbFoLdvV82IHR2VWtvq1gr7uQs7VFBe0DA",
  ],
  [
    "大月町",
    "39424",
    "https://muse.ai/s/mirai-gikai-otsuki-machi-jg7eixa9xvxay1/FcjELWdu3HVva2m72pqKMhysp_C_NoDz73R-EupCNEw",
  ],
  [
    "三原村",
    "39427",
    "https://muse.ai/s/mirai-gikai-mihara-mura-qh7empxfxwxw2xy/OneX8tducoxb7vHnDYCGeUn5HnrdLDSqMojiaWKUPQQ",
  ],
  [
    "黒潮町",
    "39428",
    "https://muse.ai/s/mirai-gikai-kuroshio-machi-kxr7eiwxiixzqxc/SUNuPBgJ2Dd_nyXg5b0Wlr53DfyqxK_U0rDq6EJs2ko",
  ],
] as const;

describe("高知県の市町村への公開リンク", () => {
  it("全国地図の高知県は外部サイトではなく県内地図を開く", () => {
    const kochi = PREFECTURES.find((prefecture) => prefecture.id === "kochi");
    expect(kochi?.status).toBe("live");
    expect(kochi?.href).toBe(routes.kochiMap());
    expect(kochi?.external).not.toBe(true);
  });

  it("34市町村を全国の掲載率集計に登録する", () => {
    expect(KOCHI_MUNICIPALITIES).toHaveLength(34);
    expect(PREFECTURE_MUNICIPALITY_TOTALS.kochi).toBe(34);
    expect(
      MUNICIPALITY_COVERAGE_REGIONS.find(
        (region) => region.prefectureId === "kochi"
      )?.municipalities
    ).toBe(KOCHI_MUNICIPALITIES);
  });

  it("自治体コードは高知県（39）のものに揃える", () => {
    for (const item of KOCHI_MUNICIPALITIES) {
      expect(item.id).toMatch(/^39\d{3}$/);
    }
  });

  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(KOCHI_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      KOCHI_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });

  it("地図SVGのラベルと市町村データの名前が一致する", () => {
    const svg = readFileSync(
      new URL(
        "../../../../public/img/kochi-municipality-map.svg",
        import.meta.url
      ),
      "utf8"
    );
    const labels = [...svg.matchAll(/>([^<>]+)<\/text>/g)].map(
      (match) => match[1]
    );
    expect(labels.toSorted()).toEqual(
      KOCHI_MUNICIPALITIES.map((item) => item.name).toSorted()
    );
  });
});
