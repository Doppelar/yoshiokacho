import { describe, expect, it } from "vitest";
import { MUNICIPALITY_MAP_SHAPES } from "../municipality-map-shapes";
import {
  hasLocalEditionArea,
  isLocalEdition,
  localEditionAreaIds,
} from "./local-edition-areas";

const GUNMA_MAP = "/img/gunma-municipality-map.svg";

describe("isLocalEdition", () => {
  it("専用サイトとサイト内ページはみらい議会地方版として扱う", () => {
    expect(
      isLocalEdition({
        id: "a",
        status: "live",
        href: "https://mirai-gikai-natori.vercel.app/",
      })
    ).toBe(true);
    expect(isLocalEdition({ id: "b", status: "live", href: "/takasaki" })).toBe(
      true
    );
  });

  it("MUSE版・準備中・リンクなしは含めない", () => {
    expect(
      isLocalEdition({
        id: "a",
        status: "live",
        href: "https://muse.ai/s/example/abc",
      })
    ).toBe(false);
    expect(
      isLocalEdition({
        id: "b",
        status: "upcoming",
        href: "https://example.com/",
      })
    ).toBe(false);
    expect(isLocalEdition({ id: "c", status: "live", href: "  " })).toBe(false);
    expect(isLocalEdition({ id: "d", status: "live" })).toBe(false);
  });
});

describe("hasLocalEditionArea", () => {
  it("形を取り出せていない地図や市町村には色を付けない", () => {
    const live = { id: "takasaki", status: "live", href: "/takasaki" };
    expect(hasLocalEditionArea(GUNMA_MAP, live)).toBe(true);
    expect(hasLocalEditionArea("/img/unknown-map.svg", live)).toBe(false);
    expect(
      hasLocalEditionArea(GUNMA_MAP, { ...live, id: "not-a-municipality" })
    ).toBe(false);
  });
});

describe("localEditionAreaIds", () => {
  it("みらい議会地方版のある市町村だけを、並び順のまま返す", () => {
    expect(
      localEditionAreaIds(GUNMA_MAP, [
        { id: "yoshioka", status: "live", href: "/" },
        {
          id: "kiryu",
          status: "live",
          href: "https://muse.ai/s/example/abc",
        },
        { id: "takasaki", status: "live", href: "/takasaki" },
        { id: "maebashi", status: "upcoming" },
      ])
    ).toEqual(["yoshioka", "takasaki"]);
  });
});

describe("MUNICIPALITY_MAP_SHAPES", () => {
  it("形のファイルは地図と同じ名前の -shapes.svg を指す", () => {
    for (const [image, shapes] of Object.entries(MUNICIPALITY_MAP_SHAPES)) {
      expect(shapes.src).toBe(image.replace(/-map\.svg$/, "-shapes.svg"));
      expect(shapes.width).toBeGreaterThan(0);
      expect(shapes.height).toBeGreaterThan(0);
      expect(new Set(shapes.ids).size).toBe(shapes.ids.length);
    }
  });
});
