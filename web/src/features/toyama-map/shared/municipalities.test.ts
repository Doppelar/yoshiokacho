import { describe, expect, it } from "vitest";
import { TOYAMA_MUNICIPALITIES } from "./municipalities";

/** 公開済みの全市町村と、その案内先。データの並び順に合わせる。 */
const LIVE_SITES = [
  [
    "富山市",
    "16201",
    "https://muse.ai/s/mirai-gikai-toyama-shi-xcc6txa49xosxgxy/M3dErzGuBMOxa0j-mypgnx4dqGh-qjnKHntncQHe8WA",
  ],
  [
    "高岡市",
    "16202",
    "https://muse.ai/s/mirai-gikai-takaoka-shi-ry6xzcprxtsxxj/B700699tSOTbgTSuV9gKzx8KcuTGncI6FiS9DxpGHx4",
  ],
  [
    "氷見市",
    "16205",
    "https://muse.ai/s/mirai-gikai-himi-shi-xay6xzcplxnxpxqy/vdq-POAO2xIq5gW6PVf6y9o4WfthZS_P4zFgybnwO4c",
  ],
  [
    "砺波市",
    "16208",
    "https://muse.ai/s/mirai-gikai-tonami-shi-xyxk6rxbxxvxr3xwy/igfNTaddrfMJ8trvK0lAkjoZFKWyEr_00rvbtNKLzPU",
  ],
  [
    "小矢部市",
    "16209",
    "https://muse.ai/s/mirai-gikai-oyabe-shi-xvf6xzcpu9ktxf/8sfDc-5MKBHddcGJPCNpi0JIRbLDDpG8FYNjHpnfkLs",
  ],
  [
    "南砺市",
    "16210",
    "https://muse.ai/s/mirai-gikai-nanto-shi-xcy6xzcpkrxuxvxw/Xml9NDXtbfM51p6YTvFFMCnvrAsDky1NcdPkFhvjn8g",
  ],
  [
    "射水市",
    "16211",
    "https://muse.ai/s/mirai-gikai-imizu-shi-xdy6xzcpjxlxxtxd/tjMOWt8jrqNVUoVTtsIS4zuKphWOVPr7jKkkEcDV1-o",
  ],
  [
    "舟橋村",
    "16321",
    "https://muse.ai/s/mirai-gikai-funahashi-mura-xjx06txbxsvxgd1h/Yd8Iv2iRvvVz3H2OtKLNzzG6ODz7mc8zO5CBqkqBU0o",
  ],
] as const;

describe("富山県の市町村への公開リンク", () => {
  it.each(LIVE_SITES)("%sを指定されたサイトへ案内する", (name, id, href) => {
    expect(TOYAMA_MUNICIPALITIES.find((item) => item.id === id)).toMatchObject({
      name,
      status: "live",
      href,
      external: true,
    });
  });

  it("公開済みはここに挙げた市町村だけにする", () => {
    expect(
      TOYAMA_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(LIVE_SITES.map(([name]) => name));
  });
});
