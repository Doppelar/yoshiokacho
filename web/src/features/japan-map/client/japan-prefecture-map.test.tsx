// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { JapanPrefectureMap } from "./japan-prefecture-map";

afterEach(cleanup);

describe("JapanPrefectureMap", () => {
  it("全市町村の掲載を達成した都道府県の形に色を付け、凡例を出す", () => {
    render(<JapanPrefectureMap completedPrefectureIds={["gunma", "nara"]} />);
    const uses = screen
      .getByTestId("completed-prefecture-areas")
      .querySelectorAll("use");
    expect([...uses].map((use) => use.getAttribute("href"))).toEqual([
      "/img/japan-prefecture-shapes.svg#p-gunma",
      "/img/japan-prefecture-shapes.svg#p-nara",
    ]);
    expect(screen.getByText(/全市町村の掲載を達成しています/)).toBeTruthy();
  });

  it("達成した都道府県がなければ、色も凡例も出さない", () => {
    render(<JapanPrefectureMap />);
    expect(screen.queryByTestId("completed-prefecture-areas")).toBeNull();
    expect(screen.queryByText(/全市町村の掲載を達成しています/)).toBeNull();
  });

  it("都道府県の形のファイルには、47都道府県すべての形がある", async () => {
    const { readFileSync } = await import("node:fs");
    const svg = readFileSync("public/img/japan-prefecture-shapes.svg", "utf8");
    expect(svg.match(/<path id="p-[a-z]+"/g)).toHaveLength(47);
  });
});
