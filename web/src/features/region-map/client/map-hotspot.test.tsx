// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { routes } from "@/lib/routes";
import { MapChoiceChip, MapHotspot } from "./map-hotspot";

afterEach(cleanup);

const href = "https://muse.ai/s/mirai-gikai-example/id";

describe("自治体リンクのMUSEマーク", () => {
  it("MUSEのリンクに作成方法を表示し、リンク先を保持する", () => {
    render(
      <MapChoiceChip
        name="下野市"
        href={href}
        selected={false}
        external
        onSelect={() => undefined}
      />
    );
    const link = screen.getByRole("link", { name: /下野市.*MUSEで作成/ });
    expect(link.getAttribute("href")).toBe(href);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(screen.getByText("MUSE")).toBeTruthy();
  });
  it("MUSE以外のサイトに作成方法を推測して付けない", () => {
    render(
      <MapChoiceChip
        name="八潮市"
        href="https://example.vercel.app/"
        selected={false}
        external
        onSelect={() => undefined}
      />
    );
    expect(screen.getByRole("link", { name: "八潮市" })).toBeTruthy();
    expect(screen.queryByText("MUSE")).toBeNull();
    expect(screen.queryByText(/バイブコーディング/)).toBeNull();
  });
  it("このサイト内のページにもマークを付けない", () => {
    render(
      <MapChoiceChip
        name="吉岡町"
        href={routes.home()}
        selected={false}
        onSelect={() => undefined}
      />
    );
    expect(
      screen.getByRole("link", { name: "吉岡町" }).getAttribute("href")
    ).toBe(routes.home());
    expect(screen.queryByText("MUSE")).toBeNull();
  });
  it("地図のラベルが非表示でも、読み上げでMUSEのサイトと分かる", () => {
    render(
      <MapHotspot
        name="下野市"
        mapX={50}
        mapY={50}
        selected={false}
        href={href}
        external
        showLabel={false}
        onSelect={() => undefined}
      />
    );
    expect(
      screen
        .getByRole("link", { name: "下野市のみらい議会（MUSEで作成）" })
        .getAttribute("href")
    ).toBe(href);
  });
});

describe("みらい議会地方版の地図上の示し方", () => {
  it("形に色を付けているときは黒い点を出さず、リンクは残す", () => {
    render(
      <MapHotspot
        name="名取市"
        mapX={40}
        mapY={60}
        selected={false}
        href="https://mirai-gikai-natori.vercel.app/"
        external
        areaFilled
        onSelect={() => undefined}
      />
    );
    const link = screen.getByRole("link", { name: "名取市のみらい議会" });
    const dot = link.querySelector("span");
    expect(dot?.className).toContain("bg-transparent");
    expect(dot?.className).not.toContain("bg-black");
  });

  it("形に色を付けていないときは、これまでどおり黒い点で示す", () => {
    render(
      <MapHotspot
        name="石巻市"
        mapX={40}
        mapY={60}
        selected={false}
        href="https://muse.ai/s/mirai-gikai-example/id"
        external
        onSelect={() => undefined}
      />
    );
    const link = screen.getByRole("link", { name: /石巻市のみらい議会/ });
    expect(link.querySelector("span")?.className).toContain("bg-black");
  });
});

describe("全国地図のラベル表示（labelOnly）", () => {
  it("公開済みは短い名前のラベルを目印にし、リンク先は変えない", () => {
    render(
      <MapHotspot
        name="群馬県"
        label="群馬"
        labelOnly
        mapX={50}
        mapY={50}
        selected={false}
        href={routes.gunmaMap()}
        onSelect={() => undefined}
      />
    );
    const link = screen.getByRole("link", { name: "群馬県のみらい議会" });
    expect(link.getAttribute("href")).toBe(routes.gunmaMap());
    expect(screen.getByText("群馬")).toBeTruthy();
    // 広い画面では点を消してラベルを目印にする
    expect(link.querySelector("span")?.className).toContain("sm:opacity-0");
  });

  it("選んでいるものは一番手前に出す", () => {
    render(
      <MapHotspot
        name="群馬県"
        label="群馬"
        labelOnly
        mapX={50}
        mapY={50}
        selected
        href={routes.gunmaMap()}
        onSelect={() => undefined}
      />
    );
    expect(
      screen.getByRole("link", { name: "群馬県のみらい議会" }).className
    ).toContain("z-30");
  });
});
