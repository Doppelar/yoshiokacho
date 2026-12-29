import { describe, expect, it } from "vitest";
import { MUNICIPALITY_COVERAGE_REGIONS } from "@/features/japan-map/shared/municipality-coverage-regions";
import {
  countQuotationProhibited,
  getPublicationRestriction,
  listRestrictedMunicipalities,
  NEEDS_CONFIRMATION_MUNICIPALITIES,
  QUOTATION_PROHIBITED_MUNICIPALITIES,
} from "./publication-restrictions";

describe("getPublicationRestriction", () => {
  it("無断引用禁止・事前相談型のどちらの市町村にも要確認のラベルを返す", () => {
    expect(getPublicationRestriction("fukushima", "郡山市")?.label).toBe(
      "要確認"
    );
    expect(getPublicationRestriction("shizuoka", "長泉町")?.label).toBe(
      "要確認"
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

describe("listRestrictedMunicipalities", () => {
  it("全国の要確認25市町村を、渡した都道府県の順に並べる", () => {
    const list = listRestrictedMunicipalities(["tochigi", "fukushima"]);
    expect(list).toHaveLength(25);
    expect(list.slice(0, 6)).toEqual([
      { prefectureId: "tochigi", name: "宇都宮市", reason: "無断引用禁止" },
      { prefectureId: "tochigi", name: "栃木市", reason: "無断引用禁止" },
      { prefectureId: "tochigi", name: "益子町", reason: "無断引用禁止" },
      {
        prefectureId: "tochigi",
        name: "佐野市",
        reason: "事前相談・許可が必要",
      },
      { prefectureId: "fukushima", name: "郡山市", reason: "無断引用禁止" },
      { prefectureId: "fukushima", name: "棚倉町", reason: "無断引用禁止" },
    ]);
    expect(list.filter((item) => item.reason === "無断引用禁止")).toHaveLength(
      16
    );
  });
});
