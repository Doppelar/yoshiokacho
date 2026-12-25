// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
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

  it("一覧は地方版と MUSE 版を分け、MUSE 版の一覧には MUSE 版がある市町村だけを並べる", () => {
    render(<GunmaMunicipalityMap />);
    const local = screen
      .getByRole("heading", { name: "みらい議会地方版" })
      .closest("section");
    const muse = screen
      .getByRole("heading", { name: "MUSE版" })
      .closest("section");
    if (!local || !muse) throw new Error("一覧がありません");
    for (const link of within(local).queryAllByRole("link")) {
      expect(link.getAttribute("href")).not.toMatch(/^https:\/\/muse\.ai\//);
    }
    const yoshioka = within(muse).getByRole("link", { name: /^吉岡町/ });
    expect(yoshioka.getAttribute("href")).toBe(YOSHIOKA_MUSE_HREF);
    expect(yoshioka.getAttribute("target")).toBe("_blank");
    expect(within(muse).getByRole("link", { name: /^高崎市/ })).toBeTruthy();
    expect(within(muse).queryByRole("link", { name: /^大泉町/ })).toBeNull();
    for (const link of within(muse).getAllByRole("link")) {
      expect(link.getAttribute("href")).toMatch(/^https:\/\/muse\.ai\//);
    }
  });

  it("選択中カードの MUSE 版の併記は選択中の市町村の分だけ出す", () => {
    render(<GunmaMunicipalityMap />);
    expect(
      screen.getAllByRole("link", { name: /（MUSE版）を見る/ })
    ).toHaveLength(1);
  });
});
