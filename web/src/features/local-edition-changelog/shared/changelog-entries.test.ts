import { describe, expect, it } from "vitest";
import { LOCAL_EDITION_CHANGELOG } from "./changelog-entries";

describe("みらい議会地方版の更新履歴", () => {
  it("日付は YYYY-MM-DD で、新しい順に並べる", () => {
    const dates = LOCAL_EDITION_CHANGELOG.map((entry) => entry.date);
    for (const date of dates) {
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    expect(dates).toEqual(dates.toSorted().toReversed());
  });

  it("リンクはサイト内のパスか https の外部URLにする", () => {
    for (const entry of LOCAL_EDITION_CHANGELOG) {
      if (!entry.href) continue;
      expect(entry.href).toMatch(/^(\/|https:\/\/)/);
    }
  });
});
