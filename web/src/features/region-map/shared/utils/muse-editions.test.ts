import { describe, expect, it } from "vitest";
import {
  type EditionLinkFields,
  listDuplicateMuseEditions,
  listMuseEditions,
  toLocalEditionItem,
} from "./muse-editions";

const MUSE = "https://muse.ai/s/mirai-gikai-a/abc";
const MUSE2 = "https://muse.ai/s/mirai-gikai-a2/def";
const LOCAL = "https://mirai-gikai-a.vercel.app/";

describe("toLocalEditionItem", () => {
  it("地方版が代表なら、別サイトの MUSE 版だけを外す", () => {
    expect(
      toLocalEditionItem({
        id: "a",
        name: "A市",
        href: LOCAL,
        external: true,
        additionalSites: [{ label: "別サイト", href: MUSE }],
      })
    ).toEqual({
      id: "a",
      name: "A市",
      href: LOCAL,
      external: true,
      additionalSites: undefined,
      museHref: undefined,
    });
  });

  it("地方版が無く MUSE 版だけなら MUSE 版へ案内する", () => {
    const item = toLocalEditionItem({
      id: "a",
      name: "A市",
      href: MUSE,
      external: true,
    });
    expect(item.href).toBe(MUSE);
    expect(item.external).toBe(true);
  });

  it("地方版も MUSE 版も無ければリンクの無い項目にする", () => {
    const bare: EditionLinkFields = { id: "a", name: "A市" };
    const item = toLocalEditionItem(bare);
    expect(item.href).toBeUndefined();
    expect(item.external).toBeUndefined();
  });

  it("代表が MUSE 版で別サイトに地方版があれば、地方版を代表にする", () => {
    const item = toLocalEditionItem({
      id: "a",
      name: "A市",
      href: MUSE,
      external: true,
      additionalSites: [{ label: "別サイト", href: LOCAL }],
    });
    expect(item.href).toBe(LOCAL);
    expect(item.external).toBe(true);
    expect(item.additionalSites).toBeUndefined();
  });

  it("群馬県の museHref も外し、地方版の内部リンクはそのまま残す", () => {
    const item = toLocalEditionItem({
      id: "yoshioka",
      name: "吉岡町",
      href: "/",
      museHref: MUSE,
    });
    expect(item.href).toBe("/");
    expect(item.museHref).toBeUndefined();
  });
});

describe("listMuseEditions", () => {
  it("MUSE 版がある市町村だけを、代表・museHref・別サイトのどこにあっても拾う", () => {
    expect(
      listMuseEditions([
        { id: "a", name: "A市", href: MUSE },
        { id: "b", name: "B市", href: LOCAL },
        { id: "c", name: "C町" },
        {
          id: "d",
          name: "D町",
          href: LOCAL,
          additionalSites: [{ label: "別サイト", href: MUSE }],
        },
        { id: "e", name: "E村", href: "/", museHref: MUSE },
      ])
    ).toEqual([
      { id: "a", name: "A市", href: MUSE },
      { id: "d", name: "D町", href: MUSE },
      { id: "e", name: "E村", href: MUSE },
    ]);
  });

  it("同じ市町村に MUSE 版が2つあれば番号を付けて両方出し、重複は1つにする", () => {
    expect(
      listMuseEditions([
        {
          id: "a",
          name: "A市",
          href: MUSE,
          additionalSites: [
            { label: "別サイト", href: MUSE2 },
            { label: "別サイト", href: MUSE },
          ],
        },
      ])
    ).toEqual([
      { id: "a", name: "A市", href: MUSE },
      { id: "a-2", name: "A市（2）", href: MUSE2 },
    ]);
  });
});

describe("listDuplicateMuseEditions", () => {
  it("上の一覧で案内する MUSE 版は除き、地方版と重複する MUSE 版だけを返す", () => {
    expect(
      listDuplicateMuseEditions([
        { id: "a", name: "A市", href: MUSE },
        {
          id: "b",
          name: "B市",
          href: LOCAL,
          additionalSites: [{ label: "別サイト", href: MUSE }],
        },
        {
          id: "c",
          name: "C町",
          href: MUSE,
          additionalSites: [{ label: "別サイト", href: MUSE2 }],
        },
        { id: "d", name: "D町" },
      ])
    ).toEqual([
      { id: "b", name: "B市", href: MUSE },
      { id: "c-2", name: "C町（2）", href: MUSE2 },
    ]);
  });
});
