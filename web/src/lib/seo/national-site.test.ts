import { describe, expect, it } from "vitest";
import { NATIONAL_OG_IMAGE, nationalPageMetadata } from "./national-site";

describe("nationalPageMetadata", () => {
  it("canonical と、ページ自身のタイトル・説明の共有カードを付ける", () => {
    const metadata = nationalPageMetadata("/gunma", {
      title: "群馬県の市町村 | みらい議会",
      description: "群馬県の地図から市町村を選べます。",
      keywords: ["群馬県"],
    });
    expect(metadata.alternates?.canonical).toBe("/gunma");
    expect(metadata.keywords).toEqual(["群馬県"]);
    expect(metadata.openGraph).toMatchObject({
      siteName: "みらい議会 全国版",
      title: "群馬県の市町村 | みらい議会",
      description: "群馬県の地図から市町村を選べます。",
      url: "/gunma",
      images: [NATIONAL_OG_IMAGE],
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      title: "群馬県の市町村 | みらい議会",
    });
  });
});
