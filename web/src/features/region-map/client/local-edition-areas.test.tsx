// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  LocalEditionAreaLegend,
  LocalEditionAreas,
} from "./local-edition-areas";

afterEach(cleanup);

const GUNMA_MAP = "/img/gunma-municipality-map.svg";
const MUNICIPALITIES = [
  { id: "takasaki", status: "live", href: "/takasaki" },
  { id: "kiryu", status: "live", href: "https://muse.ai/s/example/abc" },
  { id: "maebashi", status: "upcoming" },
];

describe("LocalEditionAreas", () => {
  it("みらい議会地方版の市町村の形だけを、形のファイルから重ねる", () => {
    render(
      <LocalEditionAreas imageSrc={GUNMA_MAP} municipalities={MUNICIPALITIES} />
    );
    const uses = screen
      .getByTestId("local-edition-areas")
      .querySelectorAll("use");
    expect([...uses].map((use) => use.getAttribute("href"))).toEqual([
      "/img/gunma-municipality-shapes.svg#m-takasaki",
    ]);
  });

  it("色を付ける市町村がなければ、重ねる層も凡例も出さない", () => {
    const onlyMuse = MUNICIPALITIES.slice(1);
    render(
      <>
        <LocalEditionAreas imageSrc={GUNMA_MAP} municipalities={onlyMuse} />
        <LocalEditionAreaLegend
          imageSrc={GUNMA_MAP}
          municipalities={onlyMuse}
        />
      </>
    );
    expect(screen.queryByTestId("local-edition-areas")).toBeNull();
    expect(screen.queryByText(/色の付いた市町村/)).toBeNull();
  });

  it("色を付ける市町村があれば、色の意味を凡例で示す", () => {
    render(
      <LocalEditionAreaLegend
        imageSrc={GUNMA_MAP}
        municipalities={MUNICIPALITIES}
      />
    );
    expect(
      screen.getByText(/色の付いた市町村は、みらい議会地方版/)
    ).toBeTruthy();
  });
});
