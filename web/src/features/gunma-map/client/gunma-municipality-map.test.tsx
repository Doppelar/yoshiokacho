// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { GunmaMunicipalityMap } from "./gunma-municipality-map";

afterEach(cleanup);

const YOSHIOKA_MUSE_HREF =
  "https://muse.ai/s/mirai-gikai-yoshioka-machi-pxt73xzx0pxmygf/gl9Y6yu6HEuDEAIuoJ5Gyx115ak1GHG5Nu8iH_2d1UQ";

describe("GunmaMunicipalityMap", () => {
  it("吉岡町のサイト内ページと MUSE 版の両方を選択中カードに並べる", () => {
    render(<GunmaMunicipalityMap />);
    const siteLink = screen.getByRole("link", {
      name: "みらい議会＠吉岡町を見る",
    });
    expect(siteLink.getAttribute("href")).toBe("/");
    const museLink = screen.getByRole("link", {
      name: "みらい議会＠吉岡町（MUSE版）を見る（MUSEで作成）",
    });
    expect(museLink.getAttribute("href")).toBe(YOSHIOKA_MUSE_HREF);
    expect(museLink.getAttribute("target")).toBe("_blank");
    expect(museLink.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("MUSE 版の併記は選択中の市町村の分だけ出す", () => {
    render(<GunmaMunicipalityMap />);
    expect(
      screen.getAllByRole("link", { name: /（MUSE版）を見る/ })
    ).toHaveLength(1);
  });
});
