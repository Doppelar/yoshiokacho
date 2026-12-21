import { describe, expect, it } from "vitest";
import { AOMORI_MUNICIPALITIES } from "@/features/aomori-map/shared/municipalities";
import { CHIBA_MUNICIPALITIES } from "@/features/chiba-map/shared/municipalities";
import { FUKUI_MUNICIPALITIES } from "@/features/fukui-map/shared/municipalities";
import { FUKUSHIMA_MUNICIPALITIES } from "@/features/fukushima-map/shared/municipalities";
import { GIFU_MUNICIPALITIES } from "@/features/gifu-map/shared/municipalities";
import { HOKKAIDO_MUNICIPALITIES } from "@/features/hokkaido-map/shared/municipalities";
import { HYOGO_MUNICIPALITIES } from "@/features/hyogo-map/shared/municipalities";
import { IBARAKI_MUNICIPALITIES } from "@/features/ibaraki-map/shared/municipalities";
import { IWATE_MUNICIPALITIES } from "@/features/iwate-map/shared/municipalities";
import { KANAGAWA_MUNICIPALITIES } from "@/features/kanagawa-map/shared/municipalities";
import { KOCHI_MUNICIPALITIES } from "@/features/kochi-map/shared/municipalities";
import { KUMAMOTO_MUNICIPALITIES } from "@/features/kumamoto-map/shared/municipalities";
import { KYOTO_MUNICIPALITIES } from "@/features/kyoto-map/shared/municipalities";
import { MIYAGI_MUNICIPALITIES } from "@/features/miyagi-map/shared/municipalities";
import { NAGASAKI_MUNICIPALITIES } from "@/features/nagasaki-map/shared/municipalities";
import { NARA_MUNICIPALITIES } from "@/features/nara-map/shared/municipalities";
import { OSAKA_MUNICIPALITIES } from "@/features/osaka-map/shared/municipalities";
import { SAITAMA_MUNICIPALITIES } from "@/features/saitama-map/shared/municipalities";
import { SHIGA_MUNICIPALITIES } from "@/features/shiga-map/shared/municipalities";
import { SHIMANE_MUNICIPALITIES } from "@/features/shimane-map/shared/municipalities";
import { TOCHIGI_MUNICIPALITIES } from "@/features/tochigi-map/shared/municipalities";
import { TOTTORI_MUNICIPALITIES } from "@/features/tottori-map/shared/municipalities";
import { TOYAMA_MUNICIPALITIES } from "@/features/toyama-map/shared/municipalities";
import { WAKAYAMA_MUNICIPALITIES } from "@/features/wakayama-map/shared/municipalities";
import { YAMAGATA_MUNICIPALITIES } from "@/features/yamagata-map/shared/municipalities";
import { YAMAGUCHI_MUNICIPALITIES } from "@/features/yamaguchi-map/shared/municipalities";
import { YAMANASHI_MUNICIPALITIES } from "@/features/yamanashi-map/shared/municipalities";

describe("県別市町村地図データ", () => {
  for (const [name, data, expectedCount] of [
    ["青森県", AOMORI_MUNICIPALITIES, 40],
    ["高知県", KOCHI_MUNICIPALITIES, 34],
    ["長崎県", NAGASAKI_MUNICIPALITIES, 21],
    ["山口県", YAMAGUCHI_MUNICIPALITIES, 19],
    ["鳥取県", TOTTORI_MUNICIPALITIES, 19],
    ["島根県", SHIMANE_MUNICIPALITIES, 19],
    ["栃木県", TOCHIGI_MUNICIPALITIES, 25],
    ["京都府", KYOTO_MUNICIPALITIES, 26],
    ["福島県", FUKUSHIMA_MUNICIPALITIES, 59],
    ["宮城県", MIYAGI_MUNICIPALITIES, 35],
    ["北海道", HOKKAIDO_MUNICIPALITIES, 179],
    ["富山県", TOYAMA_MUNICIPALITIES, 15],
    ["岩手県", IWATE_MUNICIPALITIES, 33],
    ["岐阜県", GIFU_MUNICIPALITIES, 42],
    ["千葉県", CHIBA_MUNICIPALITIES, 54],
    ["神奈川県", KANAGAWA_MUNICIPALITIES, 33],
    ["奈良県", NARA_MUNICIPALITIES, 39],
    ["大阪府", OSAKA_MUNICIPALITIES, 43],
    ["埼玉県", SAITAMA_MUNICIPALITIES, 63],
    ["滋賀県", SHIGA_MUNICIPALITIES, 19],
    ["和歌山県", WAKAYAMA_MUNICIPALITIES, 30],
    ["山形県", YAMAGATA_MUNICIPALITIES, 35],
    ["福井県", FUKUI_MUNICIPALITIES, 17],
    ["兵庫県", HYOGO_MUNICIPALITIES, 41],
    ["茨城県", IBARAKI_MUNICIPALITIES, 44],
    ["熊本県", KUMAMOTO_MUNICIPALITIES, 45],
    ["山梨県", YAMANASHI_MUNICIPALITIES, 27],
  ] as const) {
    it(name + "の全自治体を重複せず保持し、地図上に配置する", () => {
      expect(data).toHaveLength(expectedCount);
      expect(new Set(data.map((item) => item.id)).size).toBe(expectedCount);
      expect(new Set(data.map((item) => item.name)).size).toBe(expectedCount);
      for (const item of data) {
        expect(item.mapX).toBeGreaterThanOrEqual(0);
        expect(item.mapX).toBeLessThanOrEqual(100);
        expect(item.mapY).toBeGreaterThanOrEqual(0);
        expect(item.mapY).toBeLessThanOrEqual(100);
        expect(["市", "町", "村"]).toContain(item.type);
        if (item.href) {
          expect(item.status).toBe("live");
          expect(item.external).toBe(true);
          expect(item.href.startsWith("https://")).toBe(true);
        } else {
          expect(item.status).toBe("upcoming");
          expect(item.additionalSites).toBeUndefined();
          // 案内先がなければ「準備中」で足りるため、工事中の表示は付けない。
          expect(item.underConstruction).toBeUndefined();
        }
        for (const site of item.additionalSites ?? []) {
          expect(site.label).not.toBe("");
          expect(site.href.startsWith("https://")).toBe(true);
          expect(site.href).not.toBe(item.href);
        }
      }
    });
  }
});
