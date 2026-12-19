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

  it("MUSE 版を持つ市町村は、一覧にも MUSE 版を別に並べる（選択しなくても開ける）", () => {
    render(<GunmaMunicipalityMap />);
    const oizumi = screen.getByRole("link", { name: /^大泉町（MUSE版）/ });
    expect(oizumi.getAttribute("href")).toBe(
      "https://muse.ai/s/mirai-gikai-oizumi-machi-sr6xgkxrgvnue/5nLAxgMwM_5JJhioxST4zhyP_KOIT_nsSRRcmIkRLBg"
    );
    expect(oizumi.getAttribute("target")).toBe("_blank");
    expect(
      screen.getAllByRole("link", { name: /^(高崎市|吉岡町|大泉町)（MUSE版）/ })
    ).toHaveLength(3);
  });

  it("選択中カードの MUSE 版の併記は選択中の市町村の分だけ出す", () => {
    render(<GunmaMunicipalityMap />);
    expect(
      screen.getAllByRole("link", { name: /（MUSE版）を見る/ })
    ).toHaveLength(1);
  });
});
