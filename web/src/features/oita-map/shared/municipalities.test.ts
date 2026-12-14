import { describe, expect, it } from "vitest";
import { OITA_MUNICIPALITIES } from "./municipalities";

describe("大分県の市町村への公開リンク", () => {
  it("公開済みは大分市と別府市", () => {
    expect(
      OITA_MUNICIPALITIES.filter((item) => item.status === "live").map(
        (item) => item.name
      )
    ).toEqual(["大分市", "別府市"]);
  });

  it("別府市はみらい議会地方版へ案内し、MUSE版を別サイトとして併記する", () => {
    expect(
      OITA_MUNICIPALITIES.find((item) => item.id === "beppu")
    ).toMatchObject({
      name: "別府市",
      status: "live",
      href: "https://mirai-gikai-beppu.vercel.app/",
      external: true,
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-beppu-shi-oo7fw7exrh22/fiiOAO40rQPSoeNpERC7BLDS20UR6qNDsMciueMTrmY",
        },
      ],
    });
  });

  it("大分市はみらい議会地方版へ案内し、MUSE版を別サイトとして併記する", () => {
    expect(
      OITA_MUNICIPALITIES.find((item) => item.id === "oita")
    ).toMatchObject({
      name: "大分市",
      status: "live",
      href: "https://mirai-gikai-oitacity-web.vercel.app/",
      external: true,
      additionalSites: [
        {
          label: "別サイト",
          href: "https://muse.ai/s/mirai-gikai-oita-shi-xmk7fvxrxzeicu/BNRp92SQ6N4YP1VIPtiSVcyXF5O6ohlUjgyTvfsLJTw",
        },
      ],
    });
  });
});
