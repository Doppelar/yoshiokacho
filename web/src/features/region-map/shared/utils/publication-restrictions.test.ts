import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import {
  countQuotationProhibited,
  getPublicationRestriction,
  NEEDS_CONFIRMATION_MUNICIPALITIES,
  QUOTATION_PROHIBITED_MUNICIPALITIES,
} from "./publication-restrictions";

describe("getPublicationRestriction", () => {
  it("無断引用禁止・事前相談型のどちらの市町村にも二次利用の確認中のラベルを返す", () => {
    expect(getPublicationRestriction("fukushima", "郡山市")?.label).toBe(
      "二次利用の確認中"
    );
    expect(getPublicationRestriction("shizuoka", "長泉町")?.label).toBe(
      "二次利用の確認中"
    );
    expect(getPublicationRestriction("gunma", "吉岡町")).toBeUndefined();
  });

  it("同じ名前でも都道府県が違えば対象にしない", () => {
    expect(getPublicationRestriction("gifu", "池田町")).toBeDefined();
    expect(getPublicationRestriction("fukui", "池田町")).toBeUndefined();
    expect(getPublicationRestriction("tottori", "南部町")).toBeDefined();
    expect(getPublicationRestriction("aomori", "南部町")).toBeUndefined();
  });

  it("都道府県がわからなければ対象にしない", () => {
    expect(getPublicationRestriction(undefined, "郡山市")).toBeUndefined();
  });
});

describe("countQuotationProhibited", () => {
  it("全国では16市町村、県ごとにはその県の数を返し、事前相談型は数えない", () => {
    expect(countQuotationProhibited()).toBe(16);
    expect(countQuotationProhibited("tochigi")).toBe(3);
    expect(countQuotationProhibited("shizuoka")).toBe(0);
  });
});

describe("掲載を控えている市町村の地図データ", () => {
  it("地図データのある県では、その市町村が存在し、リンクを外している", () => {
    for (const list of [
      QUOTATION_PROHIBITED_MUNICIPALITIES,
      NEEDS_CONFIRMATION_MUNICIPALITIES,
    ]) {
      for (const [prefectureId, names] of Object.entries(list)) {
        const region = MUNICIPALITY_COVERAGE_REGIONS.find(
          (item) => item.prefectureId === prefectureId
        );
        if (!region) continue;
        for (const name of names) {
          const municipality = region.municipalities.find(
            (item) => item.name === name
          );
          expect(municipality, `${prefectureId}:${name}`).toBeDefined();
          expect(municipality?.href).toBeUndefined();
          expect(municipality?.status).toBe("upcoming");
          expect(municipality?.additionalSites).toBeUndefined();
        }
      }
    }
  });
});
