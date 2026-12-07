import { describe, expect, it } from "vitest";
import { OSAKA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。 */
const LIVE_SITES = [
  [
    "大阪市",
    "27100",
    "https://muse.ai/s/mirai-gikai-osaka-shi-xmxr7axyux0zxkxqe/EhVuDCikArDldf4RLULm2GmokKgiMwkub89ZohlouQU",
  ],
  [
    "豊中市",
    "27203",
    "https://muse.ai/s/mirai-gikai-toyonaka-shi-axj6x0y4xzoxbxog/mpWUUkN5IYr199Ek1YFJacxdnqg_zA55G-lGZkcEE8g",
  ],
  [
    "吹田市",
    "27205",
    "https://muse.ai/s/mirai-gikai-suita-shi-xae6x0xz6xwxkzjxu/eSWcqAHz_u-_i0ubyIMw3jte3wSTMZuYxj7CQ-z3mRE",
  ],
  [
    "高槻市",
    "27207",
    "https://muse.ai/s/mirai-gikai-takatsuki-shi-xbo70wyqvtxnd/bxg_5hcMOZqUaRvBBO__zieVGv2Cy7xESItxCk_up0U",
  ],
  [
    "枚方市",
    "27210",
    "https://mirai-gikai-hirakata-city-web-three.vercel.app/",
  ],
  [
    "茨木市",
    "27211",
    "https://muse.ai/s/mirai-gikai-ibaraki-shi-xnxf70wfxjxtxiaz/e93JnY7vj-UsYhvbWaEevuK37bxi52mF-XHN4k-zKlc",
  ],
  [
    "島本町",
    "27301",
    "https://muse.ai/s/mirai-gikai-shimamoto-machi-xmxt70yxgnxpy5xu/4OdFhc4_hPjNcB96R2sT2mVzmtiMmO6j2Nlwv6Tg5zw",
  ],
] as const;

describe("大阪府の市町村への公開リンク", () => {
  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(OSAKA_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      OSAKA_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });
});
