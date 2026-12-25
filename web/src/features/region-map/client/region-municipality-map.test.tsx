// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { RegionMapConfig } from "../shared/types";
import { RegionMunicipalityMap } from "./region-municipality-map";

afterEach(cleanup);
const config: RegionMapConfig = {
  prefectureName: "鳥取県",
  prefectureCode: "31",
  imageSrc: "/img/tottori-municipality-map.svg",
  municipalities: [
    {
      id: "31201",
      name: "鳥取市",
      type: "市",
      mapX: 20,
      mapY: 20,
      status: "live",
      href: "https://example.com/tottori",
      external: true,
    },
    {
      id: "31302",
      name: "岩美町",
      type: "町",
      mapX: 50,
      mapY: 50,
      status: "upcoming",
    },
  ],
};

describe("RegionMunicipalityMap", () => {
  it("県の地図と公開自治体への安全な外部リンクを表示する", () => {
    render(<RegionMunicipalityMap {...config} />);
    expect(
      screen.getByRole("img", { name: "鳥取県の2市町村の地図" })
    ).toBeTruthy();
    const link = screen.getByRole("link", { name: "鳥取市のみらい議会" });
    expect(link.getAttribute("href")).toBe("https://example.com/tottori");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });
  it("準備中の自治体は移動せず案内し、空の村グループを作らない", () => {
    render(<RegionMunicipalityMap {...config} />);
    fireEvent.click(screen.getByRole("button", { name: "岩美町（準備中）" }));
    expect(
      screen.getByText(
        "岩美町のみらい議会は準備中です。公開済みの市町村は、地図または一覧から開けます。"
      )
    ).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "村", level: 3 })).toBeNull();
  });
  it("専用サイトへのリンクには暫定公開の表示を出さない", () => {
    render(<RegionMunicipalityMap {...config} />);
    expect(screen.queryByText(/暫定公開（運営者募集中）/)).toBeNull();
  });
  it("muse.ai 上のページは暫定公開（運営者募集中）と示し、凡例を出す", () => {
    render(
      <RegionMunicipalityMap
        {...config}
        municipalities={[
          ...config.municipalities,
          {
            id: "31202",
            name: "米子市",
            type: "市",
            mapX: 60,
            mapY: 20,
            status: "live",
            href: "https://muse.ai/s/mirai-gikai-yonago-x/abc",
            external: true,
          },
        ]}
      />
    );
    expect(
      screen.getByRole("link", {
        name: "米子市のみらい議会（暫定公開（運営者募集中））（MUSEで作成）",
      })
    ).toBeTruthy();
    expect(document.querySelector(".lucide-megaphone")).toBeNull();
    expect(screen.getAllByText("MUSE").length).toBeGreaterThan(0);
    const chip = screen.getByRole("link", {
      name: "米子市（暫定公開（運営者募集中））（MUSEで作成）",
    });
    expect(chip.getAttribute("href")).toBe(
      "https://muse.ai/s/mirai-gikai-yonago-x/abc"
    );
    expect(
      screen.getByText(/の表示は、MUSEで作成されたサイトへのリンクです/)
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "鳥取市のみらい議会" })
    ).toBeTruthy();
  });
  it("工事中のサイトはリンクを残したまま工事中と示し、凡例を出す", () => {
    render(
      <RegionMunicipalityMap
        {...config}
        municipalities={[
          {
            ...config.municipalities[0],
            underConstruction: true,
          },
          config.municipalities[1],
        ]}
      />
    );
    const chip = screen.getByRole("link", { name: "鳥取市（工事中）" });
    expect(chip.getAttribute("href")).toBe("https://example.com/tottori");
    expect(
      screen.getByRole("link", { name: "鳥取市のみらい議会（工事中）" })
    ).toBeTruthy();
    expect(
      screen.getByText(/の表示は、作成者の方のサイトが今は表示できない/)
    ).toBeTruthy();
  });
  it("工事中の自治体がなければ凡例を出さない", () => {
    render(<RegionMunicipalityMap {...config} />);
    expect(screen.queryByText(/今は表示できない/)).toBeNull();
  });

  it("一覧は上に地方版（無ければ MUSE 版）、下に地方版と重複する MUSE 版を並べる", () => {
    const MUSE = "https://muse.ai/s/mirai-gikai-x/abc";
    render(
      <RegionMunicipalityMap
        {...config}
        prefectureCode="99"
        municipalities={[
          {
            id: "a",
            name: "両方市",
            type: "市",
            mapX: 10,
            mapY: 10,
            status: "live",
            href: "https://example.com/both",
            external: true,
            additionalSites: [{ label: "別サイト", href: MUSE }],
          },
          {
            id: "b",
            name: "MUSE町",
            type: "町",
            mapX: 20,
            mapY: 20,
            status: "live",
            href: MUSE,
            external: true,
          },
          {
            id: "c",
            name: "準備村",
            type: "村",
            mapX: 30,
            mapY: 30,
            status: "upcoming",
          },
        ]}
      />
    );
    const local = screen
      .getByRole("heading", { name: "みらい議会地方版" })
      .closest("section");
    const muse = screen
      .getByRole("heading", { name: "MUSE版" })
      .closest("section");
    if (!local || !muse) throw new Error("一覧がありません");
    expect(
      within(local)
        .getAllByRole("link")
        .map((link) => link.getAttribute("href"))
    ).toEqual([
      "https://example.com/both",
      "https://muse.ai/s/mirai-gikai-x/abc",
    ]);
    expect(
      within(muse)
        .getAllByRole("link")
        .map((link) => link.textContent)
    ).toEqual([expect.stringMatching(/^両方市/)]);
    expect(within(muse).queryByText(/準備村/)).toBeNull();
  });
});
